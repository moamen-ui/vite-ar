# الـ Environment API للـ plugins {#environment-api-for-plugins}

:::info Release candidate
الـ Environment API في مرحلة الـ release candidate عمومًا. سنحافظ على استقرار الـ APIs بين إصدارات major لإتاحة الفرصة للمنظومة كي تجرّب عليها وتبني فوقها. لكن لاحظ أن [بعض الـ APIs المحددة](/changes/#considering) لا تزال تُعدّ تجريبية.

نخطط لجعل هذه الـ APIs الجديدة مستقرة، مع احتمال حدوث تغييرات كاسرة (breaking change)، في إصدار major مستقبلي، بعد أن يتاح للمشاريع downstream وقت لتجربة الميزات الجديدة والتحقق منها.

الموارد:

- [نقاش الملاحظات](https://github.com/vitejs/vite/discussions/16358) الذي نجمع فيه الملاحظات حول الـ APIs الجديدة.
- [الـ PR الخاص بالـ Environment API](https://github.com/vitejs/vite/pull/16471) حيث نُفّذت الـ APIs الجديدة وروجعت.

نرجو أن تشاركنا ملاحظاتك.
:::

## الـ hooks لكل بيئة والـ hooks العامة {#per-environment-hooks-and-global-hooks}

تعمل الـ plugins ضمن خط معالجة الـ plugins (pipeline) المشترك، لكن الـ hooks فيها تنقسم إلى فئتين بحسب ما إذا كانت تعمل مرة واحدة للخادم (server) كله أو مرة لكل بيئة (environment).

الـ hooks العامة تُستدعى مرة واحدة بصرف النظر عن البيئات المضبوطة. وهي تتولى شؤون التطبيق ككل، مثل عمل resolve للإعدادات أو تهيئة الـ dev server والـ preview server، ولذلك لا علاقة لها بـ `this.environment`. والـ hooks المتعلقة بـ resolve الإعدادات والـ hooks المتعلقة بالخادم كلها hooks عامة.

أما الـ hooks لكل بيئة فتُستدعى مرة لكل بيئة، وتتيح البيئة الحالية عبر `this.environment` في سياقها. وجميع [الـ hooks الخاصة بـ Rolldown](/guide/api-plugin#rolldown-hooks) هي hooks لكل بيئة، وكذلك بقية الـ hooks الخاصة بـ Vite التي تعالج الـ modules. لكن لاحظ أن `buildStart` و`buildEnd` لا تُستدعيان إلا لبيئة العميل (client) ما لم تستخدم [الخيار `perEnvironmentStartEndDuringDev: true`](#per-environment-state-in-plugins).

## الوصول إلى البيئة الحالية داخل الـ hooks {#accessing-the-current-environment-in-hooks}

كانت هناك بيئتان (environment) فقط حتى Vite 6 (`client` و`ssr`)، ولذلك كانت القيمة المنطقية (boolean) `ssr` كافية لتحديد البيئة الحالية في الـ APIs الخاصة بـ Vite. فكانت الـ plugin hooks تستقبل القيمة `ssr` في آخر معامل (parameter) للخيارات، وكانت عدة APIs تتوقع معاملًا أخيرًا اختياريًا هو `ssr` لربط الـ modules بالبيئة الصحيحة (مثل `server.moduleGraph.getModuleByUrl(url, { ssr })`).

ومع ظهور البيئات القابلة للضبط، صار لدينا طريقة موحدة للوصول إلى خياراتها ونسختها (instance) داخل الـ plugins. فالـ plugin hooks تتيح الآن `this.environment` في سياقها، وصارت الـ APIs التي كانت تتوقع القيمة المنطقية `ssr` مرتبطة بالبيئة المناسبة (مثل `environment.moduleGraph.getModuleByUrl(url)`).

لدى خادم Vite خط معالجة الـ plugins (pipeline) المشترك، لكن أي module يُعالَج دائمًا في سياق بيئة معيّنة. ونسخة `environment` متاحة في سياق الـ plugin.

ويمكن للـ plugin استخدام نسخة `environment` لتغيير طريقة معالجة الـ module بحسب إعدادات البيئة، وهي متاحة عبر `environment.config`.

```ts
  transform(code, id) {
    console.log(this.environment.config.resolve.conditions)
  }
```

## تسجيل الـ modules الآمنة {#registering-safe-modules}

أثناء التطوير، يمكن للـ plugins استدعاء `this.environment.addSafeModule(id)` للسماح بتحميل معرّف module بعد أن عمل Vite resolve له من خارج [`server.fs.allow`](/config/server-options#server-fs-allow).

وبالنسبة إلى الـ modules التي تأتي من نظام الملفات، مرّر مسارًا مطلقًا بعد تطبيعه، ويمكن أن يحمل query اختياريًا. استخدم الأداة `normalizePath` من Vite لتطبيع مسارات نظام الملفات. وتسجّل هذه الدالة (function) المعرّف الكامل، كما تسجّل المسار بعد إزالة الـ query والـ hash منه. أما صيغ الـ query الأخرى فيجب تسجيلها بشكل منفصل.

وعندما يضيف الـ plugin إشارة لا يستطيع Vite اكتشافها عبر تحليل الـ imports، سجّل المعرّف المشار إليه في الـ hook المسمّى `transform` نفسه. فهذا يتيح للـ module المشار إليه اجتياز فحص الوصول عند طلبه لاحقًا.

```ts
import type { Plugin } from 'vite'

// runtimeId is a normalized absolute path, optionally with a query.
// runtimeUrl is the URL to insert into the transformed code.
function runtimePlugin(runtimeId: string, runtimeUrl: string): Plugin {
  return {
    name: 'plugin-runtime',
    transform: {
      filter: { code: '__RUNTIME_URL__' },
      handler(code) {
        if (this.environment.mode === 'dev') {
          this.environment.addSafeModule(runtimeId)
        }
        return code.replaceAll('__RUNTIME_URL__', JSON.stringify(runtimeUrl))
      },
    },
  }
}
```

## تسجيل بيئات جديدة باستخدام الـ hooks {#registering-new-environments-using-hooks}

يمكن للـ plugins إضافة بيئات (environment) جديدة في الـ hook المسمّى `config`. فمثلًا يستخدم [دعم RSC](/plugins/#vitejs-plugin-rsc) بيئة إضافية ليحصل على module graph منفصل بالشرط `react-server`:

```ts
  config(config: UserConfig) {
    return {
      environments: {
        rsc: {
          resolve: {
            conditions: ['react-server', ...defaultServerConditions],
          },
        },
      },
    }
  }
```

يكفي كائن (object) فارغ لتسجيل البيئة، وستُستخدم القيم الافتراضية من إعدادات البيئات على المستوى الجذري.

## ضبط البيئة باستخدام الـ hook المسمّى `configEnvironment` {#configuring-environment-using-the-configenvironment-hook}

- **النوع:** `(name: string, config: EnvironmentOptions, env: { mode: string, command: 'build' | 'serve', isSsrBuild?: boolean, isPreview?: boolean, isSsrTargetWebworker?: boolean }) => EnvironmentOptions | null | void`
- **الطريقة:** `async`, `sequential`
- **النطاق:** [لكل بيئة](#per-environment-hooks-and-global-hooks)

أثناء تشغيل الـ hook المسمّى `config`، لا تكون القائمة الكاملة للبيئات (environment) معروفة بعد، ويمكن أن تتأثر البيئات بالقيم الافتراضية من إعدادات البيئات على المستوى الجذري، أو بشكل صريح عبر السجل `config.environments`.
وينبغي للـ plugins ضبط القيم الافتراضية باستخدام الـ hook المسمّى `config`. ولضبط كل بيئة يمكنها استخدام الـ hook الجديد `configEnvironment`. ويُستدعى هذا الـ hook لكل بيئة مع إعداداتها بعد أن عمل Vite resolve لها جزئيًا، بما في ذلك القيم الافتراضية النهائية.

```ts
  configEnvironment(name: string, options: EnvironmentOptions) {
    // add "workerd" condition to the rsc environment
    if (name === 'rsc') {
      return {
        resolve: {
          conditions: ['workerd'],
        },
      }
    }
  }
```

## الـ hook المسمّى `hotUpdate` {#the-hotupdate-hook}

- **النوع:** `(this: { environment: DevEnvironment }, options: HotUpdateOptions) => Array<EnvironmentModuleNode> | void | Promise<Array<EnvironmentModuleNode> | void>`
- **الطريقة:** `async`, `sequential`
- **النطاق:** [لكل بيئة](#per-environment-hooks-and-global-hooks)
- **انظر أيضًا:** [الـ HMR API](./api-hmr)

يتيح الـ hook المسمّى `hotUpdate` للـ plugins تنفيذ معالجة مخصصة لتحديثات الـ HMR في بيئة (environment) معيّنة. وعندما يتغير ملف، تُشغَّل خوارزمية الـ HMR لكل بيئة على التوالي بحسب الترتيب في `server.environments`، ولذلك سيُستدعى الـ hook المسمّى `hotUpdate` عدة مرات. ويستقبل الـ hook كائنًا (object) للسياق له التوقيع التالي:

```ts
interface HotUpdateOptions {
  type: 'create' | 'update' | 'delete'
  file: string
  timestamp: number
  modules: Array<EnvironmentModuleNode>
  read: () => string | Promise<string>
  server: ViteDevServer
}
```

- الخاصية `this.environment` هي بيئة تنفيذ الـ modules التي تجري فيها حاليًا معالجة تحديث الملف.

- الخاصية `modules` هي مصفوفة (array) بالـ modules في هذه البيئة المتأثرة بالملف الذي تغيّر. وهي مصفوفة لأن ملفًا واحدًا قد يقابل عدة modules مقدَّمة (مثل Vue SFCs).

- الدالة `read` غير متزامنة (asynchronous) وتُرجع محتوى الملف. وهي موجودة لأن callback تغيّر الملف قد يُستدعى في بعض الأنظمة بسرعة كبيرة قبل أن ينتهي المحرر من تحديث الملف، فيُرجع `fs.readFile` المباشر محتوى فارغًا. أما دالة القراءة الممرَّرة فتوحّد هذا السلوك.

ويمكن للـ hook أن يختار أحد الأمور التالية:

- تصفية قائمة الـ modules المتأثرة وتضييقها لتصبح الـ HMR أدق.

- إرجاع مصفوفة فارغة وتنفيذ إعادة تحميل الصفحة كاملة:

  ```js
  hotUpdate({ modules, timestamp }) {
    if (this.environment.name !== 'client')
      return

    // Invalidate modules manually
    const invalidatedModules = new Set()
    for (const mod of modules) {
      this.environment.moduleGraph.invalidateModule(
        mod,
        invalidatedModules,
        timestamp,
        true
      )
    }
    this.environment.hot.send({ type: 'full-reload' })
    return []
  }
  ```

- إرجاع مصفوفة فارغة وتنفيذ معالجة HMR مخصصة بالكامل بإرسال أحداث (event) مخصصة إلى العميل (client):

  ```js
  hotUpdate() {
    if (this.environment.name !== 'client')
      return

    this.environment.hot.send({
      type: 'custom',
      event: 'special-update',
      data: {}
    })
    return []
  }
  ```

  ينبغي أن تسجّل شيفرة العميل المعالج (handler) المقابل باستخدام [الـ HMR API](./api-hmr) (ويمكن أن يحقنه الـ hook المسمّى `transform` في الـ plugin نفسه):

  ```js
  if (import.meta.hot) {
    import.meta.hot.on('special-update', (data) => {
      // perform custom update
    })
  }
  ```

## الحالة لكل بيئة في الـ plugins {#per-environment-state-in-plugins}

بما أن نسخة (instance) الـ plugin نفسها تُستخدم لبيئات (environment) مختلفة، فلا بد من ربط حالة (state) الـ plugin بـ `this.environment`. وهذا هو النمط نفسه الذي تتبعه المنظومة أصلًا للاحتفاظ بحالة الـ modules باستخدام القيمة المنطقية `ssr` مفتاحًا (key)، لتجنب خلط حالة modules العميل بحالة modules الـ ssr. ويمكن استخدام `Map<Environment, State>` للاحتفاظ بحالة كل بيئة على حدة. ولاحظ أنه حفاظًا على التوافق مع الإصدارات السابقة، لا يُستدعى `buildStart` و`buildEnd` إلا لبيئة العميل ما لم يُستخدم الخيار `perEnvironmentStartEndDuringDev: true`. والأمر نفسه ينطبق على `watchChange` والخيار `perEnvironmentWatchChangeDuringDev: true`.

```js
function PerEnvironmentCountTransformedModulesPlugin() {
  const state = new Map<Environment, { count: number }>()
  return {
    name: 'count-transformed-modules',
    perEnvironmentStartEndDuringDev: true,
    buildStart() {
      state.set(this.environment, { count: 0 })
    },
    transform(id) {
      state.get(this.environment).count++
    },
    buildEnd() {
      console.log(this.environment.name, state.get(this.environment).count)
    }
  }
}
```

## الـ plugins لكل بيئة باستخدام الـ hook المسمّى `applyToEnvironment` {#per-environment-plugins-using-the-applytoenvironment-hook}

- **النوع:** `(environment: PartialEnvironment) => boolean | PluginOption | Promise<boolean>`
- **الطريقة:** `async`, `sequential`
- **النطاق:** [لكل بيئة](#per-environment-hooks-and-global-hooks)

يمكن للـ plugin أن يحدد البيئات (environment) التي ينبغي أن يُطبَّق عليها بواسطة الـ hook المسمّى `applyToEnvironment`.

```js
const UnoCssPlugin = () => {
  // shared global state
  return {
    buildStart() {
      // init per-environment state with WeakMap<Environment,Data>
      // using this.environment
    },
    configureServer() {
      // use global hooks normally
    },
    applyToEnvironment(environment) {
      // return true if this plugin should be active in this environment,
      // or return a new plugin to replace it.
      // if the hook is not used, the plugin is active in all environments
    },
    resolveId(id, importer) {
      // only called for environments this plugin apply to
    },
  }
}
```

وإذا كان الـ plugin لا يدرك البيئات وله حالة غير مرتبطة بالبيئة الحالية، فإن الـ hook المسمّى `applyToEnvironment` يتيح جعله لكل بيئة بسهولة.

```js
import { nonShareablePlugin } from 'non-shareable-plugin'

export default defineConfig({
  plugins: [
    {
      name: 'per-environment-plugin',
      applyToEnvironment(environment) {
        return nonShareablePlugin({ outputName: environment.name })
      },
    },
  ],
})
```

ويصدّر Vite الـ helper المسمّى `perEnvironmentPlugin` لتبسيط هذه الحالات التي لا تتطلب hooks أخرى:

```js
import { nonShareablePlugin } from 'non-shareable-plugin'

export default defineConfig({
  plugins: [
    perEnvironmentPlugin('per-environment-plugin', (environment) =>
      nonShareablePlugin({ outputName: environment.name }),
    ),
  ],
})
```

لاحظ أن الـ plugin المُرجَع من `applyToEnvironment` أو `perEnvironmentPlugin` ينبغي ألا يستخدم hooks خاصة بـ Vite.

يُستدعى الـ hook المسمّى `applyToEnvironment` وقت الإعدادات، وهو حاليًا بعد `configResolved` لأن مشاريع في المنظومة تعدّل الـ plugins داخله. وقد ينتقل resolve الـ plugins الخاصة بالبيئات إلى ما قبل `configResolved` مستقبلًا.

## التواصل بين التطبيق والـ plugin {#application-plugin-communication}

يتيح `environment.hot` للـ plugins التواصل مع الشيفرة في جانب التطبيق لبيئة (environment) معيّنة. وهو مكافئ [ميزة التواصل بين العميل والخادم](/guide/api-plugin#client-server-communication)، لكنه يدعم بيئات غير بيئة العميل.

:::warning ملاحظة

لاحظ أن هذه الميزة متاحة فقط للبيئات التي تدعم الـ HMR.

:::

### إدارة نسخ التطبيق {#managing-the-application-instances}

انتبه إلى أنه قد تعمل عدة نسخ (instance) من التطبيق في البيئة (environment) نفسها. فمثلًا إذا فتحت عدة تبويبات في المتصفح، فكل تبويب نسخة تطبيق منفصلة لها اتصال منفصل بالخادم.

وعند إنشاء اتصال جديد يُصدر الحدث `vite:client:connect` على نسخة `hot` الخاصة بالبيئة. وعند إغلاق الاتصال يُصدر الحدث `vite:client:disconnect`.

ويستقبل كل معالج (handler) للحدث (event) الكائن (object) `NormalizedHotChannelClient` وسيطًا (argument) ثانيًا. والعميل كائن فيه الدالة `send` التي يمكن استخدامها لإرسال الرسائل إلى نسخة التطبيق تلك تحديدًا. والإشارة إلى العميل هي نفسها دائمًا للاتصال نفسه، لذا يمكنك الاحتفاظ بها لتتبع الاتصال.

### مثال على الاستخدام {#example-usage}

جانب الـ plugin:

```js
configureServer(server) {
  server.environments.ssr.hot.on('my:greetings', (data, client) => {
    // do something with the data,
    // and optionally send a response to that application instance
    client.send('my:foo:reply', `Hello from server! You said: ${data}`)
  })

  // broadcast a message to all application instances
  server.environments.ssr.hot.send('my:foo', 'Hello from server!')
}
```

أما جانب التطبيق فهو كما في ميزة التواصل بين العميل والخادم. يمكنك استخدام الكائن `import.meta.hot` لإرسال الرسائل إلى الـ plugin.

## البيئة في الـ hooks الخاصة بالبناء {#environment-in-build-hooks}

كما في التطوير، تستقبل الـ plugin hooks نسخة البيئة (environment) أثناء البناء أيضًا، بدلًا من القيمة المنطقية `ssr`.
وينطبق هذا كذلك على `renderChunk` و`generateBundle` وغيرهما من الـ hooks الخاصة بالبناء وحده.

## مشاركة الـ plugins أثناء البناء {#shared-plugins-during-build}

قبل Vite 6 كان خط معالجة الـ plugins (pipeline) يعمل بطريقة مختلفة في التطوير وفي البناء:

- **أثناء التطوير:** الـ plugins مشتركة
- **أثناء البناء:** الـ plugins معزولة لكل بيئة (environment) (في عمليات مختلفة: `vite build` ثم `vite build --ssr`).

وكان هذا يجبر أطر العمل (framework) على مشاركة الحالة (state) بين بناء `client` وبناء `ssr` عبر ملفات manifest تُكتب في نظام الملفات. أما في Vite 6 فنبني الآن كل البيئات في عملية واحدة، فيمكن مواءمة خط معالجة الـ plugins والتواصل بين البيئات مع ما هو عليه في التطوير.

وفي إصدار major قادم قد نصل إلى مواءمة كاملة:

- **أثناء التطوير والبناء معًا:** الـ plugins مشتركة، مع [تصفية لكل بيئة](#per-environment-plugins-using-the-applytoenvironment-hook)

وستكون هناك أيضًا نسخة `ResolvedConfig` واحدة مشتركة أثناء البناء، مما يتيح الـ caching على مستوى عملية بناء التطبيق كله، بالطريقة نفسها التي نعتمدها أثناء التطوير مع `WeakMap<ResolvedConfig, CachedData>`.

وفي Vite 6 نحتاج إلى خطوة أصغر حفاظًا على التوافق مع الإصدارات السابقة. فالـ plugins في المنظومة تستخدم حاليًا `config.build` بدلًا من `environment.config.build` للوصول إلى الإعدادات، ولذلك نحتاج إلى إنشاء نسخة جديدة من `ResolvedConfig` لكل بيئة افتراضيًا. ويمكن للمشروع أن يفعّل صراحةً (opt in) مشاركة الإعدادات الكاملة وخط معالجة الـ plugins بضبط `builder.sharedConfigBuild` على `true`.

لن يعمل هذا الخيار في البداية إلا مع مجموعة صغيرة من المشاريع، ولذلك يمكن لمطوري الـ plugins أن يفعّلوا صراحةً مشاركة plugin معيّن بضبط الخيار `sharedDuringBuild` على `true`. وهذا يتيح مشاركة الحالة بسهولة، سواء في الـ plugins العادية:

```js
function myPlugin() {
  // Share state among all environments in dev and build
  const sharedState = ...
  return {
    name: 'shared-plugin',
    transform(code, id) { ... },

    // Opt-in into a single instance for all environments
    sharedDuringBuild: true,
  }
}
```
