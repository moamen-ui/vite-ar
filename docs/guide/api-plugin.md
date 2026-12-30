# الـ Plugin API {#plugin-api}

توسّع الـ plugins الخاصة بـ Vite واجهة (interface) الـ plugins في Rolldown ببعض الخيارات الإضافية الخاصة بـ Vite. وبذلك يمكنك كتابة plugin لـ Vite مرة واحدة ليعمل في التطوير وفي البناء معًا.

**يوصى بقراءة [توثيق الـ plugins في Rolldown](https://rolldown.rs/apis/plugin-api) أولًا قبل قراءة الأقسام التالية.**

## كتابة plugin {#authoring-a-plugin}

يحرص Vite على توفير الأنماط الراسخة دون إعداد، لذا تحقق من [دليل الميزات](/guide/features) قبل إنشاء plugin جديد لتعرف هل حاجتك مغطاة أصلًا. وراجع أيضًا الـ plugins المتاحة من المجتمع، سواء على شكل [plugin لـ Rollup متوافق](https://github.com/rollup/awesome) أو [plugins خاصة بـ Vite](https://github.com/vitejs/awesome-vite#plugins).

عند إنشاء plugin، يمكنك تضمينه مباشرةً في ملف `vite.config.js`، ولا حاجة إلى إنشاء package جديد له. وإذا وجدت أن الـ plugin مفيد في مشاريعك، ففكّر في مشاركته لمساعدة الآخرين [في المنظومة](https://chat.vite.dev).

::: tip
عند التعلّم أو تصحيح الأخطاء أو كتابة الـ plugins، نقترح أن تضيف [vite-plugin-inspect](https://github.com/antfu/vite-plugin-inspect) إلى مشروعك. فهو يتيح لك فحص الحالة (state) الوسيطة للـ plugins الخاصة بـ Vite. وبعد تثبيته، يمكنك زيارة `localhost:5173/__inspect/` لفحص الـ modules وسلسلة التحويلات (transformation stack) في مشروعك. اطّلع على تعليمات التثبيت في [توثيق vite-plugin-inspect](https://github.com/antfu/vite-plugin-inspect).
![vite-plugin-inspect](../images/vite-plugin-inspect.webp)
:::

## الأعراف {#conventions}

إذا كان الـ plugin لا يستخدم hooks خاصة بـ Vite، وأمكن تنفيذه على شكل [plugin متوافق مع Rolldown](#rolldown-plugin-compatibility)، فيوصى باتباع [أعراف التسمية الخاصة بـ plugins في Rolldown](https://rolldown.rs/apis/plugin-api#conventions).

- ينبغي أن يكون للـ plugins الخاصة بـ Rolldown اسم واضح يبدأ بالبادئة (prefix) `rolldown-plugin-`.
- أضف الكلمتين المفتاحيتين `rolldown-plugin` و`vite-plugin` إلى الحقل `keywords` في ملف package.json.

وهذا يتيح استخدام الـ plugin أيضًا في المشاريع القائمة على Rolldown أو Rollup الخالصين.

أما بالنسبة إلى الـ plugins الخاصة بـ Vite فقط:

- ينبغي أن يكون للـ plugins الخاصة بـ Vite اسم واضح يبدأ بالبادئة `vite-plugin-`.
- أضف الكلمة المفتاحية `vite-plugin` إلى الحقل `keywords` في ملف package.json.
- أضف في توثيق الـ plugin قسمًا يشرح سبب كونه خاصًا بـ Vite فقط (مثلًا لأنه يستخدم hooks خاصة بـ Vite).

وإذا كان الـ plugin سيعمل مع إطار عمل (framework) معيّن فقط، فينبغي أن يكون اسم هذا الإطار جزءًا من البادئة.

- البادئة `vite-plugin-vue-` للـ plugins الخاصة بـ Vue
- البادئة `vite-plugin-react-` للـ plugins الخاصة بـ React
- البادئة `vite-plugin-svelte-` للـ plugins الخاصة بـ Svelte

انظر أيضًا [عرف الـ Virtual Modules](https://rolldown.rs/apis/plugin-api#virtual-modules).

## إعدادات الـ plugins {#plugins-config}

يضيف المستخدمون الـ plugins إلى `devDependencies` في مشروعهم، ويضبطونها عبر الخيار `plugins` الذي يأخذ مصفوفة (array).

```js [vite.config.js]
import rollupPlugin from 'rollup-plugin-feature'
import vitePlugin from 'vite-plugin-feature'

export default defineConfig({
  plugins: [vitePlugin(), rollupPlugin()],
})
```

تُتجاهل الـ plugins ذات القيم falsy، ويمكن الاستفادة من ذلك لتفعيل الـ plugins أو تعطيلها بسهولة.

ويقبل الخيار `plugins` أيضًا الـ presets التي تضم عدة plugins في عنصر واحد. وهذا مفيد للميزات المعقدة، مثل التكامل مع أطر العمل (framework)، التي تُنفَّذ باستخدام عدة plugins. وتُسوّى المصفوفة داخليًا إلى مصفوفة مسطحة.

```js
import frameworkDevTools from 'vite-plugin-framework-devtools'
import frameworkRefresh from 'vite-plugin-framework-refresh'

export default function framework(config) {
  return [frameworkRefresh(config), frameworkDevTools(config)]
}
```

```js [vite.config.js]
import { defineConfig } from 'vite'
import framework from 'vite-plugin-framework'

export default defineConfig({
  plugins: [framework()],
})
```

## أمثلة بسيطة {#simple-examples}

:::tip
من العرف الشائع كتابة plugin لـ Vite أو Rolldown أو Rollup على شكل دالة مصنعية (factory function) تُرجع كائن (object) الـ plugin الفعلي. ويمكن لهذه الدالة أن تقبل خيارات تتيح للمستخدمين تخصيص سلوك الـ plugin.
:::

### تحويل أنواع ملفات مخصصة {#transforming-custom-file-types}

```js
const fileRegex = /\.(my-file-ext)$/

export default function myPlugin() {
  return {
    name: 'transform-file',

    transform: {
      filter: {
        id: fileRegex,
      },
      handler(src, id) {
        return {
          code: compileFileToJS(src),
          map: null, // provide source map if available
        }
      },
    },
  }
}
```

### استيراد ملف افتراضي {#importing-a-virtual-file}

تتيح الـ virtual modules تمرير معلومات وقت البناء (build time) إلى الملفات المصدرية باستخدام صياغة (syntax) ESM import المعتادة. انظر [عرف الـ Virtual Modules](https://rolldown.rs/apis/plugin-api#virtual-modules) للاطلاع على العرف كاملًا.

```js
import { exactRegex } from '@rolldown/pluginutils'

export default function myPlugin() {
  const virtualModuleId = 'virtual:my-module'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  return {
    name: 'my-plugin', // required, will show up in warnings and errors
    resolveId: {
      filter: { id: exactRegex(virtualModuleId) },
      handler() {
        return resolvedVirtualModuleId
      },
    },
    load: {
      filter: { id: exactRegex(resolvedVirtualModuleId) },
      handler() {
        return `export const msg = "from virtual module"`
      },
    },
  }
}
```

وهذا يتيح استيراد الـ module في JavaScript:

```js
import { msg } from 'virtual:my-module'

console.log(msg)
```

بما أن المحرف `\0` غير مسموح به في الـ URLs الخاصة بالـ imports في Vite، فإن المعرّف الافتراضي (virtual id) على الصورة `\0{id}` يُرمَّز أثناء التطوير في المتصفح إلى `/@id/__x00__{id}`. ويُفكّ ترميز المعرّف قبل دخوله إلى خط معالجة الـ plugins (pipeline)، فلا تراه شيفرة الـ hooks في الـ plugins.

## الـ hooks الخاصة بـ Rolldown {#rolldown-hooks}

أثناء التطوير، ينشئ الـ dev server في Vite حاوية plugins (plugin container) تستدعي [الـ hooks الخاصة بمرحلة البناء في Rolldown](https://rolldown.rs/apis/plugin-api#build-hooks) بالطريقة نفسها التي يستدعيها بها Rolldown.

جميع الـ hooks الخاصة بـ Rolldown هي [hooks لكل بيئة (environment)](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks).

تُستدعى الـ hooks التالية مرة واحدة عند بدء الخادم (server):

- [`options`](https://rolldown.rs/reference/Interface.Plugin#options)
- [`buildStart`](https://rolldown.rs/reference/Interface.Plugin#buildstart)

وتُستدعى الـ hooks التالية عند كل طلب (request) وارد على module:

- [`resolveId`](https://rolldown.rs/reference/Interface.Plugin#resolveid)
- [`load`](https://rolldown.rs/reference/Interface.Plugin#load)
- [`transform`](https://rolldown.rs/reference/Interface.Plugin#transform)

ولهذه الـ hooks أيضًا معامل (parameter) موسّع اسمه `options` يتضمن خصائص (property) إضافية خاصة بـ Vite. ويمكنك قراءة المزيد في [توثيق الـ SSR](/guide/ssr#ssr-specific-plugin-logic).

قد تكون قيمة `importer` في بعض استدعاءات `resolveId` مسارًا مطلقًا (absolute) لملف `index.html` عام في الجذر، لأنه ليس من الممكن دائمًا استنتاج الـ importer الفعلي بسبب نمط الـ dev server الذي يعمل دون bundling في Vite. أما بالنسبة إلى الـ imports التي يعالجها خط الـ resolve (pipeline) في Vite، فيمكن تتبّع الـ importer أثناء مرحلة تحليل الـ imports، فتُعطى قيمة `importer` الصحيحة.

وتُستدعى الـ hooks التالية عند إغلاق الخادم:

- [`buildEnd`](https://rolldown.rs/reference/Interface.Plugin#buildend)
- [`closeBundle`](https://rolldown.rs/reference/Interface.Plugin#closebundle)

لاحظ أن الـ hook المسمّى [`moduleParsed`](https://rolldown.rs/reference/Interface.Plugin#moduleparsed) **لا** يُستدعى أثناء التطوير، لأن Vite يتجنب تحليل الـ AST الكامل لتحسين الأداء.

كذلك **لا** تُستدعى [الـ hooks الخاصة بتوليد الناتج](https://rolldown.rs/apis/plugin-api#output-generation-hooks) (باستثناء `closeBundle`) أثناء التطوير.

## الـ hooks الخاصة بـ Vite {#vite-specific-hooks}

يمكن للـ plugins الخاصة بـ Vite أن توفّر أيضًا hooks تخدم أغراضًا خاصة بـ Vite. ويتجاهل Rollup هذه الـ hooks.

### `config` {#config}

- **النوع:** `(config: UserConfig, env: { mode: 'build' | 'serve', command: string, isSsrBuild?: boolean, isPreview?: boolean }) => UserConfig | null | void`
- **الطريقة:** `async`، `sequential`
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  يعدّل إعدادات Vite قبل أن يعمل resolve لها. يستقبل الـ hook إعدادات المستخدم الخام (خيارات CLI مدمجة مع ملف الإعدادات) وبيئة الإعدادات الحالية (config env) التي تكشف عن `mode` و`command` المستخدمين. ويمكنه أن يُرجع كائن (object) إعدادات جزئيًا يُدمج دمجًا عميقًا في الإعدادات الحالية، أو أن يعدّل الإعدادات مباشرةً (إذا تعذّر الوصول إلى النتيجة المطلوبة بالدمج الافتراضي).

  **مثال:**

  ```js
  // return partial config (recommended)
  const partialConfigPlugin = () => ({
    name: 'return-partial',
    config: () => ({
      resolve: {
        alias: {
          foo: 'bar',
        },
      },
    }),
  })

  // mutate the config directly (use only when merging doesn't work)
  const mutateConfigPlugin = () => ({
    name: 'mutate-config',
    config(config, { command }) {
      if (command === 'build') {
        config.root = 'foo'
      }
    },
  })
  ```

  ::: warning ملاحظة
  يعمل Vite resolve للـ plugins التي أضافها المستخدم قبل تشغيل هذا الـ hook، لذا فإن حقن plugins أخرى داخل الـ hook المسمّى `config` لن يكون له أي أثر.
  :::

### `configResolved` {#configresolved}

- **النوع:** `(config: ResolvedConfig) => void | Promise<void>`
- **الطريقة:** `async`، `parallel`
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  يُستدعى بعد أن يعمل Vite resolve لإعداداته. استخدم هذا الـ hook لقراءة الإعدادات النهائية بعد الـ resolve وتخزينها. وهو مفيد أيضًا عندما يحتاج الـ plugin إلى سلوك مختلف بحسب الأمر المنفَّذ.

  **مثال:**

  ```js
  const examplePlugin = () => {
    let config

    return {
      name: 'read-config',

      configResolved(resolvedConfig) {
        // store the resolved config
        config = resolvedConfig
      },

      // use stored config in other hooks
      transform(code, id) {
        if (config.command === 'serve') {
          // dev: plugin invoked by dev server
        } else {
          // build: plugin invoked by Rollup
        }
      },
    }
  }
  ```

  لاحظ أن قيمة `command` هي `serve` أثناء التطوير (في الـ CLI، الأوامر `vite` و`vite dev` و`vite serve` أسماء بديلة للأمر نفسه).

### `configureServer` {#configureserver}

- **النوع:** `(server: ViteDevServer) => (() => void) | void | Promise<(() => void) | void>`
- **الطريقة:** `async`، `sequential`
- **انظر أيضًا:** [ViteDevServer](./api-javascript#vitedevserver)
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  يُستخدم هذا الـ hook لضبط الـ dev server. وأكثر استخداماته شيوعًا إضافة middlewares مخصصة إلى تطبيق [connect](https://github.com/senchalabs/connect) الداخلي:

  ```js
  const myPlugin = () => ({
    name: 'configure-server',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        // custom handle request...
      })
    },
  })
  ```

  **حقن middleware لاحق**

  يُستدعى الـ hook المسمّى `configureServer` قبل تثبيت الـ middlewares الداخلية، لذا تعمل الـ middlewares المخصصة افتراضيًا قبل الداخلية. وإذا أردت حقن middleware **بعد** الـ middlewares الداخلية، فيمكنك أن تُرجع دالة (function) من `configureServer`، وستُستدعى هذه الدالة بعد تثبيت الـ middlewares الداخلية:

  ```js
  const myPlugin = () => ({
    name: 'configure-server',
    configureServer(server) {
      // return a post hook that is called after internal middlewares are
      // installed
      return () => {
        server.middlewares.use((req, res, next) => {
          // custom handle request...
        })
      }
    },
  })
  ```

  **تخزين مرجع إلى الخادم**

  في بعض الحالات، قد تحتاج hooks أخرى في الـ plugin إلى الوصول إلى نسخة (instance) الـ dev server (مثل الوصول إلى خادم الـ WebSocket أو الـ watcher الخاص بنظام الملفات أو الـ module graph). ويمكن استخدام هذا الـ hook أيضًا لتخزين نسخة الخادم للوصول إليها في hooks أخرى:

  ```js
  const myPlugin = () => {
    let server
    return {
      name: 'configure-server',
      configureServer(_server) {
        server = _server
      },
      transform(code, id) {
        if (server) {
          // use server...
        }
      },
    }
  }
  ```

  لاحظ أن `configureServer` لا يُستدعى عند تشغيل البناء للإنتاج، لذا يجب أن تتحقق hooks الأخرى من غيابه.

### `configurePreviewServer` {#configurepreviewserver}

- **النوع:** `(server: PreviewServer) => (() => void) | void | Promise<(() => void) | void>`
- **الطريقة:** `async`، `sequential`
- **انظر أيضًا:** [PreviewServer](./api-javascript#previewserver)
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  مثل [`configureServer`](/guide/api-plugin.html#configureserver) لكن للـ preview server. وكما في `configureServer`، يُستدعى الـ hook المسمّى `configurePreviewServer` قبل تثبيت الـ middlewares الأخرى. وإذا أردت حقن middleware **بعد** الـ middlewares الأخرى، فيمكنك أن تُرجع دالة (function) من `configurePreviewServer`، وستُستدعى هذه الدالة بعد تثبيت الـ middlewares الداخلية:

  ```js
  const myPlugin = () => ({
    name: 'configure-preview-server',
    configurePreviewServer(server) {
      // return a post hook that is called after other middlewares are
      // installed
      return () => {
        server.middlewares.use((req, res, next) => {
          // custom handle request...
        })
      }
    },
  })
  ```

### `closeServer` {#closeserver}

- **النوع:** `(context: { reason: 'restart' | 'close' }) => void | Promise<void>`
- **الطريقة:** `async`، `parallel`
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  يُستدعى عند إعادة تشغيل الـ dev server أو إغلاقه، بعد تفكيك الخادم. ويُستخدم عادةً للتخلص من الموارد التي أُنشئت في [`configureServer`](/guide/api-plugin.html#configureserver).

  ويميّز `context.reason` بين الحالتين:
  - `'restart'`: يُعاد تشغيل الخادم (مثلًا عند تغيّر ملف الإعدادات أو عند استدعاء `server.restart()`).
  - `'close'`: يُغلق الخادم (مثلًا عند استخدام الاختصار `q` أو عند استدعاء `server.close()`).

  ```js
  const myPlugin = () => {
    let resource
    return {
      name: 'close-server',
      configureServer(server) {
        resource = createResource()
      },
      async closeServer({ reason }) {
        if (reason === 'close') {
          await resource.dispose()
        }
      },
    }
  }
  ```

### `closePreviewServer` {#closepreviewserver}

- **النوع:** `() => void | Promise<void>`
- **الطريقة:** `async`، `parallel`
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  مثل [`closeServer`](/guide/api-plugin.html#closeserver) لكن للـ preview server. لا يعيد الـ preview server تشغيل نفسه أبدًا، فلا يوجد `reason`.

  ```js
  const myPlugin = () => {
    let resource
    return {
      name: 'close-preview-server',
      configurePreviewServer(server) {
        resource = createResource()
      },
      async closePreviewServer() {
        await resource.dispose()
      },
    }
  }
  ```

### `transformIndexHtml` {#transformindexhtml}

- **النوع:** `IndexHtmlTransformHook | { order?: 'pre' | 'post', handler: IndexHtmlTransformHook }`
- **الطريقة:** `async`، `sequential`
- **النطاق:** [لكل بيئة](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  يُستخدم هذا الـ hook المخصص لتحويل ملفات HTML التي تمثّل الـ entry points مثل `index.html`. يستقبل الـ hook سلسلة نصية (string) تمثّل ملف HTML الحالي وسياق تحويل (transform context). ويكشف السياق عن نسخة [`ViteDevServer`](./api-javascript#vitedevserver) أثناء التطوير، وعن الـ output bundle الخاص بـ Rollup أثناء البناء.

  يمكن أن يكون الـ hook غير متزامن (asynchronous)، ويمكنه أن يُرجع أحد ما يلي:
  - سلسلة HTML محوَّلة
  - مصفوفة (array) من كائنات (object) وصف الوسوم (tag descriptor) على الصورة (`{ tag, attrs, children }`) لحقنها في ملف HTML الحالي. ويمكن لكل وسم أن يحدد أيضًا موضع حقنه (والافتراضي إضافته في بداية `<head>`)
  - كائنًا يضم الاثنين معًا على الصورة `{ html, tags }`

  افتراضيًا تكون قيمة `order` هي `undefined`، فيُطبَّق هذا الـ hook بعد تحويل ملف HTML. ولحقن script ينبغي أن يمرّ عبر خط معالجة الـ plugins (pipeline) في Vite، يطبّق `order: 'pre'` الـ hook قبل معالجة ملف HTML. أما `order: 'post'` فيطبّق الـ hook بعد تطبيق جميع الـ hooks التي قيمة `order` فيها `undefined`.

  **مثال أساسي:**

  ```js
  const htmlPlugin = () => {
    return {
      name: 'html-transform',
      transformIndexHtml(html) {
        return html.replace(
          /<title>(.*?)<\/title>/,
          `<title>Title replaced!</title>`,
        )
      },
    }
  }
  ```

  **التوقيع الكامل للـ hook:**

  ```ts
  type IndexHtmlTransformHook = (
    html: string,
    ctx: {
      path: string
      filename: string
      server?: ViteDevServer
      bundle?: import('rolldown').OutputBundle
      chunk?: import('rolldown').OutputChunk
      originalUrl?: string
    },
  ) =>
    | IndexHtmlTransformResult
    | void
    | Promise<IndexHtmlTransformResult | void>

  type IndexHtmlTransformResult =
    | string
    | HtmlTagDescriptor[]
    | {
        html: string
        tags: HtmlTagDescriptor[]
      }

  interface HtmlTagDescriptor {
    tag: string
    /**
     * attribute values will be escaped automatically if needed
     */
    attrs?: Record<string, string | boolean>
    children?: string | HtmlTagDescriptor[]
    /**
     * default: 'head-prepend'
     */
    injectTo?: 'head' | 'body' | 'head-prepend' | 'body-prepend'
  }
  ```

  ::: warning ملاحظة
  لن يُستدعى هذا الـ hook إذا كنت تستخدم إطار عمل (framework) له معالجة مخصصة لملفات الـ entry (مثل [SvelteKit](https://github.com/sveltejs/kit/discussions/8269#discussioncomment-4509145)).
  :::

### `handleHotUpdate` {#handlehotupdate}

- **النوع:** `(ctx: HmrContext) => Array<ModuleNode> | void | Promise<Array<ModuleNode> | void>`
- **الطريقة:** `async`، `sequential`
- **انظر أيضًا:** [الـ HMR API](./api-hmr)
- **النطاق:** [لكل بيئة](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

  يتولّى معالجة مخصصة لتحديث الـ HMR. يستقبل الـ hook كائن (object) سياق (context) له التوقيع التالي:

  ```ts
  interface HmrContext {
    file: string
    timestamp: number
    modules: Array<ModuleNode>
    read: () => string | Promise<string>
    server: ViteDevServer
  }
  ```

  - الخاصية `modules` هي مصفوفة (array) من الـ modules المتأثرة بالملف الذي تغيّر. وهي مصفوفة لأن الملف الواحد قد يقابل عدة modules يقدّمها الخادم (مثل Vue SFCs).

  - الدالة `read` غير متزامنة (asynchronous) وتُرجع محتوى الملف. وهي موفَّرة لأن الـ callback الخاص بتغيّر الملف قد يُطلَق في بعض الأنظمة بسرعة كبيرة قبل أن ينتهي المحرر من تحديث الملف، فيُرجع `fs.readFile` المباشر محتوى فارغًا. وتوحّد دالة `read` الممرَّرة هذا السلوك.

  ويمكن للـ hook أن يختار أحد ما يلي:
  - تصفية قائمة الـ modules المتأثرة وتضييقها ليكون الـ HMR أدق.

  - إرجاع مصفوفة فارغة وإجراء إعادة تحميل الصفحة كاملة:

    ```js
    handleHotUpdate({ server, modules, timestamp }) {
      // Invalidate modules manually
      const invalidatedModules = new Set()
      for (const mod of modules) {
        server.moduleGraph.invalidateModule(
          mod,
          invalidatedModules,
          timestamp,
          true
        )
      }
      server.ws.send({ type: 'full-reload' })
      return []
    }
    ```

  - إرجاع مصفوفة فارغة وتنفيذ معالجة HMR مخصصة بالكامل عبر إرسال أحداث (event) مخصصة إلى العميل (client):

    ```js
    handleHotUpdate({ server }) {
      server.ws.send({
        type: 'custom',
        event: 'special-update',
        data: {}
      })
      return []
    }
    ```

    وينبغي أن تسجّل شيفرة العميل معالجًا (handler) مقابلًا باستخدام [الـ HMR API](./api-hmr) (ويمكن حقنه عبر الـ hook المسمّى `transform` في الـ plugin نفسه):

    ```js
    if (import.meta.hot) {
      import.meta.hot.on('special-update', (data) => {
        // perform custom update
      })
    }
    ```

## بيانات Plugin Context الوصفية {#plugin-context-meta}

بالنسبة إلى الـ hooks التي يمكنها الوصول إلى سياق الـ plugin، يكشف Vite عن خصائص (property) إضافية في `this.meta`:

- `this.meta.viteVersion`: سلسلة نصية (string) بإصدار Vite الحالي (مثل `"8.0.0"`).

::: tip اكتشاف Vite المعتمد على Rolldown

الخاصية [`this.meta.rolldownVersion`](https://rolldown.rs/reference/Interface.PluginContextMeta#rolldownversion) متاحة فقط في Vite المعتمد على Rolldown (أي Vite 8 وما بعده). ويمكنك استخدامها لمعرفة هل نسخة Vite الحالية تعتمد على Rolldown:

```ts
function versionCheckPlugin(): Plugin {
  return {
    name: 'version-check',
    buildStart() {
      if (this.meta.rolldownVersion) {
        // only do something if running on a Rolldown powered Vite
      } else {
        // do something else if running on a Rollup powered Vite
      }
    },
  }
}
```

:::

## البيانات الوصفية للـ output bundle {#output-bundle-metadata}

أثناء البناء، يضيف Vite إلى كائنات (object) ناتج البناء في Rolldown حقلًا خاصًا بـ Vite اسمه `viteMetadata`.

وهو متاح عبر:

- `RenderedChunk` (مثلًا في `renderChunk` و`augmentChunkHash`)
- `OutputChunk` و`OutputAsset` (مثلًا في `generateBundle` و`writeBundle`)

ويوفّر `viteMetadata` ما يلي:

- `viteMetadata.importedCss: Set<string>`
- `viteMetadata.importedAssets: Set<string>`

وهذا مفيد عند كتابة plugins تحتاج إلى فحص ملفات CSS والـ assets الثابتة (static) المُصدَرة دون الاعتماد على [`build.manifest`](/config/build-options#build-manifest).

مثال:

```ts [vite.config.ts]
function outputMetadataPlugin(): Plugin {
  return {
    name: 'output-metadata-plugin',
    enforce: 'post',
    generateBundle(_, bundle) {
      for (const output of Object.values(bundle)) {
        const css = output.viteMetadata?.importedCss
        const assets = output.viteMetadata?.importedAssets
        if (!css?.size && !assets?.size) continue

        console.log(output.fileName, {
          css: css ? [...css] : [],
          assets: assets ? [...assets] : [],
        })
      }
    },
  }
}
```

## الإشارة إلى الـ assets المُصدَرة {#referencing-emitted-assets}

لإصدار asset من plugin، استدعِ [`this.emitFile({ type: 'asset', ... })`](https://rolldown.rs/reference/Interface.PluginContext#in-depth-type-asset). وهو يُرجع `referenceId` يمكنك استخدامه لتوليد الـ URL الخاص بالـ asset، لأن اسم ملفه النهائي لا يُعرف إلا بعد توليد الـ bundle.

### في JavaScript {#in-javascript}

استخدم `import.meta.ROLLDOWN_FILE_URL_<referenceId>`:

```js
const referenceId = this.emitFile({
  type: 'asset',
  name: 'icon.png',
  source: fileContent,
})

// it's a JavaScript expression, so append any query or hash with string concatenation
return `export default import.meta.ROLLDOWN_FILE_URL_${referenceId} + '#frag'`
```

### في CSS أو HTML {#in-css-or-html}

لا يعمل `import.meta.ROLLDOWN_FILE_URL_<referenceId>` إلا في موضع التعبير (expression) داخل JavaScript. أما في CSS أو HTML، فاستخدم الرمز `__VITE_ASSET__<referenceId>__`، مع إلحاق أي query أو hash مباشرةً بعده:

```css
background: url(__VITE_ASSET__<referenceId>__#frag);
```

## ترتيب الـ plugins {#plugin-ordering}

يمكن للـ plugin الخاص بـ Vite أن يحدد خاصية (property) إضافية اسمها `enforce` (على غرار الـ loaders في webpack) لضبط ترتيب تطبيقه. وقيمة `enforce` إما `"pre"` أو `"post"`. وبعد الـ resolve، تكون الـ plugins بالترتيب التالي:

- الـ plugin الخاص بالـ alias
- الـ plugins التي أضافها المستخدم وفيها `enforce: 'pre'`
- الـ plugins الأساسية (core) في Vite
- الـ plugins التي أضافها المستخدم وليس فيها قيمة `enforce`
- الـ plugins الخاصة بالبناء في Vite
- الـ plugins التي أضافها المستخدم وفيها `enforce: 'post'`
- الـ plugins الخاصة بما بعد البناء في Vite (minify وmanifest والتقارير)

لاحظ أن هذا منفصل عن ترتيب الـ hooks، فهذه ما زالت تخضع بصورة مستقلة إلى [السمة `order`](https://rolldown.rs/reference/TypeAlias.ObjectHook#order) كالمعتاد في الـ hooks الخاصة بـ Rolldown.

## التطبيق المشروط {#conditional-application}

تُستدعى الـ plugins افتراضيًا في كل من التطوير (serve) والبناء (build). وإذا احتاج plugin إلى أن يُطبَّق بشرط في أحدهما فقط، فاستخدم الخاصية `apply` لاستدعائه أثناء `'build'` أو `'serve'` فقط:

```js
function myPlugin() {
  return {
    name: 'build-only',
    apply: 'build', // or 'serve'
  }
}
```

ويمكن أيضًا استخدام دالة (function) للتحكم بدقة أكبر:

```js
apply(config, { command }) {
  // apply only on build but not for SSR
  return command === 'build' && !config.build.ssr
}
```

## التوافق مع الـ plugins الخاصة بـ Rolldown {#rolldown-plugin-compatibility}

يعمل عدد غير قليل من الـ plugins الخاصة بـ Rolldown / Rollup مباشرةً بوصفها plugins لـ Vite (مثل `@rollup/plugin-alias` أو `@rollup/plugin-json`)، لكن ليست كلها كذلك، لأن بعض الـ hooks لا معنى لها في سياق الـ dev server الذي يعمل دون bundling.

وبصورة عامة، يعمل plugin الخاص بـ Rolldown / Rollup كما هو بوصفه plugin لـ Vite ما دام يستوفي المعايير التالية:

- لا يستخدم الـ hook المسمّى [`moduleParsed`](https://rolldown.rs/reference/Interface.Plugin#moduleparsed).
- لا يعتمد على خيارات خاصة بـ Rolldown مثل [`transform.inject`](https://rolldown.rs/reference/InputOptions.transform#inject).
- لا يوجد ترابط قوي بين hooks مرحلة الـ bundle وhooks مرحلة الإخراج (output).

وإذا كان plugin الخاص بـ Rolldown / Rollup منطقيًا في مرحلة البناء فقط، فيمكن تحديده بدلًا من ذلك ضمن `build.rolldownOptions.plugins`. وسيعمل بالطريقة نفسها التي يعمل بها plugin لـ Vite فيه `enforce: 'post'` و`apply: 'build'`.

ويمكنك أيضًا إضافة خصائص (property) خاصة بـ Vite إلى plugin قائم لـ Rolldown / Rollup:

```js [vite.config.js]
import example from 'rolldown-plugin-example'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      ...example(),
      enforce: 'post',
      apply: 'build',
    },
  ],
})
```

## توحيد صيغة المسارات {#path-normalization}

يوحّد Vite صيغة المسارات أثناء الـ resolve للمعرّفات (id) لتستخدم الفواصل POSIX ( / ) مع الإبقاء على اسم القرص (volume) في Windows. في المقابل، يترك Rollup المسارات بعد الـ resolve كما هي افتراضيًا، فتحمل المعرّفات بعد الـ resolve فواصل win32 ( \\ ) في Windows. غير أن الـ plugins الخاصة بـ Rollup تستخدم داخليًا [دالة `normalizePath` المساعدة](https://github.com/rollup/plugins/tree/master/packages/pluginutils#normalizepath) من `@rollup/pluginutils`، وهي تحوّل الفواصل إلى POSIX قبل إجراء المقارنات. ويعني هذا أنه عند استخدام هذه الـ plugins في Vite، تعمل بصورة صحيحة أنماط `include` و`exclude` في الإعدادات وغيرها من مقارنات المسارات بالمعرّفات بعد الـ resolve.

لذلك، عند مقارنة المسارات بالمعرّفات بعد الـ resolve في الـ plugins الخاصة بـ Vite، من المهم أن توحّد صيغة المسارات أولًا لتستخدم فواصل POSIX. وتُصدَّر دالة (function) `normalizePath` المكافئة من الـ module المسمّى `vite`.

```js
import { normalizePath } from 'vite'

normalizePath('foo\\bar') // 'foo/bar'
normalizePath('foo/bar') // 'foo/bar'
```

## التصفية ونمط include/exclude {#filtering-include-exclude-pattern}

يكشف Vite الدالة (function) [`createFilter` من `@rollup/pluginutils`](https://github.com/rollup/plugins/tree/master/packages/pluginutils#createfilter) لتشجيع الـ plugins وعمليات التكامل الخاصة بـ Vite على استخدام نمط (pattern) التصفية القياسي include/exclude، وهو النمط المستخدم أيضًا في الشيفرة الأساسية لـ Vite نفسه.

### فلاتر الـ hooks {#hook-filters}

قدّم Rolldown [ميزة فلاتر الـ hooks](https://rolldown.rs/apis/plugin-api/hook-filters) لتقليل العبء الإضافي (overhead) في التواصل بين بيئتي التشغيل (runtime) Rust وJavaScript. وتتيح هذه الميزة للـ plugins تحديد أنماط (pattern) تقرر متى تُستدعى الـ hooks، فيتحسن الأداء بتجنّب الاستدعاءات غير الضرورية.

وهذه الميزة مدعومة أيضًا في Rollup 4.38.0 وما بعده وفي Vite 6.3.0 وما بعده. ولجعل الـ plugin متوافقًا مع الإصدارات الأقدم، احرص على تشغيل الفلتر أيضًا داخل معالجات (handler) الـ hooks.

```js
export default function myPlugin() {
  const jsFileRegex = /\.js$/

  return {
    name: 'my-plugin',
    // Example: only call transform for .js files
    transform: {
      filter: {
        id: jsFileRegex,
      },
      handler(code, id) {
        // Additional check for backward compatibility
        if (!jsFileRegex.test(id)) return null

        return {
          code: transformCode(code),
          map: null,
        }
      },
    },
  }
}
```

::: tip
تصدّر الـ package [`@rolldown/pluginutils`](https://www.npmjs.com/package/@rolldown/pluginutils) بعض الأدوات المساعدة الخاصة بفلاتر الـ hooks مثل `exactRegex` و`prefixRegex`. ويُعاد تصديرها أيضًا من `rolldown/filter` للتسهيل.
:::

## معلومات الـ import map للـ chunks {#chunk-import-map-information}

:::info تجريبي

هذه الميزة تجريبية وقد تتغير مستقبلًا.

:::

عند تفعيل الخيار [`build.chunkImportMap`](/config/build-options#build-chunkimportmap)، تستخدم عبارات الـ import في الـ chunks المولَّدة معرّفًا فريدًا لكل chunk بدلًا من مسار الملف.

وللحصول على التعيين من معرّف الـ chunk إلى مسار الملف، يمكنك الوصول إلى الـ import map المُصدَر ضمن الـ bundle في الـ hook المسمّى `generateBundle` أو `writeBundle`. ويحمل الـ import map الاسم المحدد في [`build.rolldownOptions.experimental.chunkImportMap.fileName`](https://rolldown.rs/reference/InputOptions.experimental#chunkimportmap) (والافتراضي `importmap.json`).

```ts
function accessImportMap() {
  let config: ResolvedConfig
  return {
    name: 'access-import-map',
    configResolved(resolvedConfig) {
      config = resolvedConfig
    },
    generateBundle(options, bundle) {
      const chunkImportMap =
        config.build.rolldownOptions.experimental?.chunkImportMap
      if (chunkImportMap) {
        const importMapFilename =
          typeof chunkImportMap === 'object' && chunkImportMap.fileName
            ? chunkImportMap.fileName
            : 'importmap.json'
        const importMap = bundle[importMapFilename]! as OutputAsset
        const mapping = JSON.parse(importMap.source).imports
        console.log(mapping)
        // { "./entry.hash1.js": "./entry.hash2.js" }
      }
    },
  }
}
```

## التواصل بين العميل والخادم {#client-server-communication}

منذ Vite 2.9، نوفّر بعض الأدوات المساعدة للـ plugins لتسهيل التواصل مع العملاء (client).

### من الخادم إلى العميل {#server-to-client}

في جهة الـ plugin، يمكننا استخدام `server.ws.send` لبث أحداث (event) إلى العميل:

```js [vite.config.js]
export default defineConfig({
  plugins: [
    {
      // ...
      configureServer(server) {
        server.ws.on('connection', () => {
          server.ws.send('my:greetings', { msg: 'hello' })
        })
      },
    },
  ],
})
```

::: tip ملاحظة
نوصي بأن **تبدأ دائمًا** أسماء أحداثك ببادئة (prefix) لتجنّب التعارض مع الـ plugins الأخرى.
:::

وفي جهة العميل، استخدم [`hot.on`](/guide/api-hmr.html#hot-on-event-cb) للاستماع إلى الأحداث:

```ts twoslash
import 'vite/client'
// ---cut---
// client side
if (import.meta.hot) {
  import.meta.hot.on('my:greetings', (data) => {
    console.log(data.msg) // hello
  })
}
```

### من العميل إلى الخادم {#client-to-server}

لإرسال أحداث (event) من العميل إلى الخادم، يمكننا استخدام [`hot.send`](/guide/api-hmr.html#hot-send-event-data):

```ts
// client side
if (import.meta.hot) {
  import.meta.hot.send('my:from-client', { msg: 'Hey!' })
}
```

ثم استخدم `server.ws.on` للاستماع إلى الأحداث في جهة الخادم:

```js [vite.config.js]
export default defineConfig({
  plugins: [
    {
      // ...
      configureServer(server) {
        server.ws.on('my:from-client', (data, client) => {
          console.log('Message from client:', data.msg) // Hey!
          // reply only to the client (if needed)
          client.send('my:ack', { msg: 'Hi! I got your message!' })
        })
      },
    },
  ],
})
```

### تحديد أنواع الأحداث المخصصة {#typescript-for-custom-events}

يستنتج Vite داخليًا نوع الحمولة (payload) من الواجهة (interface) `CustomEventMap`، ويمكن تحديد أنواع الأحداث (event) المخصصة بتوسيع هذه الواجهة:

:::tip ملاحظة
احرص على تضمين اللاحقة (suffix) `.d.ts` عند تحديد ملفات تعريفات TypeScript. وإلا فقد لا يعرف TypeScript أي ملف يحاول الـ module توسيعه.
:::

```ts [events.d.ts]
import 'vite/types/customEvent.d.ts'

declare module 'vite/types/customEvent.d.ts' {
  interface CustomEventMap {
    'custom:foo': { msg: string }
    // 'event-key': payload
  }
}
```

تستخدم `InferCustomEventPayload<T>` هذا التوسيع للواجهة لاستنتاج نوع الحمولة للحدث `T`. ولمزيد من المعلومات عن كيفية استخدام هذه الواجهة، راجع [توثيق الـ HMR API](./api-hmr#hmr-api).

```ts twoslash
import 'vite/client'
import type { InferCustomEventPayload } from 'vite/types/customEvent.d.ts'
declare module 'vite/types/customEvent.d.ts' {
  interface CustomEventMap {
    'custom:foo': { msg: string }
  }
}
// ---cut---
type CustomFooPayload = InferCustomEventPayload<'custom:foo'>
import.meta.hot?.on('custom:foo', (payload) => {
  // The type of payload will be { msg: string }
})
import.meta.hot?.on('unknown:event', (payload) => {
  // The type of payload will be any
})
```

