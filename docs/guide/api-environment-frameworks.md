# الـ Environment API لأطر العمل {#environment-api-for-frameworks}

:::info Release candidate
الـ Environment API في مرحلة الـ release candidate عمومًا. سنحافظ على استقرار الـ APIs بين إصدارات major لإتاحة الفرصة للمنظومة كي تجرّب عليها وتبني فوقها. لكن لاحظ أن [بعض الـ APIs المحددة](/changes/#considering) لا تزال تُعدّ تجريبية.

نخطط لجعل هذه الـ APIs الجديدة مستقرة، مع احتمال حدوث تغييرات كاسرة (breaking change)، في إصدار major مستقبلي، بعد أن يتاح للمشاريع downstream وقت لتجربة الميزات الجديدة والتحقق منها.

الموارد:

- [نقاش الملاحظات](https://github.com/vitejs/vite/discussions/16358) الذي نجمع فيه الملاحظات حول الـ APIs الجديدة.
- [الـ PR الخاص بالـ Environment API](https://github.com/vitejs/vite/pull/16471) حيث نُفّذت الـ APIs الجديدة وروجعت.

نرجو أن تشاركنا ملاحظاتك.
:::

## مستويات التواصل مع `DevEnvironment` {#devenvironment-communication-levels}

بما أن البيئات (environment) قد تعمل في بيئات تشغيل (runtime) مختلفة، فقد تفرض بيئة التشغيل قيودًا على التواصل مع البيئة. ولتمكين أطر العمل (framework) من كتابة شيفرة لا تعتمد على بيئة تشغيل بعينها بسهولة، يوفّر الـ Environment API ثلاثة مستويات للتواصل.

### `RunnableDevEnvironment` {#runnabledevenvironment}

تُعدّ `RunnableDevEnvironment` بيئة (environment) تستطيع تمرير أي قيم JavaScript مع شيفرة تطبيقك. فاستيراد الـ module يُرجع الـ exports الفعلية الحية له، من دوال (function) ونسخ (instance) من أصناف (class) وأي قيم أخرى، وبذلك تستطيع أطر العمل (framework) تشغيل الـ entries الخاصة بالخادم مباشرةً. وتستخدم البيئة الضمنية `ssr` وسائر البيئات غير بيئة العميل `RunnableDevEnvironment` افتراضيًا أثناء التطوير. ويمكنك حماية الوصول إلى الـ runner باستخدام الدالة `isRunnableDevEnvironment`.

والـ `runner` فيها هو `ModuleRunner`. وتستورد الـ modules عبره باستخدام `runner.import(url)`، الذي يجلب module من الـ module graph في Vite ويحوّله وينفّذه (ويقبل `url` مسار ملف أو مسار خادم أو معرّفًا نسبيًا إلى الجذر)، ثم يُرجع الـ module بعد إنشائه مع دعم كامل للـ HMR. وهو البديل الحديث لـ `server.ssrLoadModule`، ولذلك يمكن لأطر العمل الانتقال إليه لتفعيل الـ HMR في تجربة التطوير للـ SSR لديها.

:::info لماذا يستطيع تمرير أي قيم
تنفّذ `RunnableDevEnvironment` الـ modules في بيئة التشغيل (runtime) نفسها التي يعمل فيها خادم Vite، فتعبر القيم الحدّ بين الطرفين داخل العملية نفسها دون تحويلها إلى صيغة تسلسلية. وهذا ما يميّزها عن [`FetchableDevEnvironment`](#fetchabledevenvironment) التي لا تتواصل إلا عبر كائنات (object) `Request` و`Response` المحوَّلة إلى صيغة تسلسلية عبر Fetch API. ولذلك يتطلب استخدام `RunnableDevEnvironment` أن تكون بيئة تشغيل الـ runner هي نفسها التي يعمل فيها خادم Vite.
:::

```ts
export class RunnableDevEnvironment extends DevEnvironment {
  public readonly runner: ModuleRunner
}

class ModuleRunner {
  /**
   * URL to execute.
   * Accepts file path, server path, or id relative to the root.
   * Returns an instantiated module (same as in ssrLoadModule)
   */
  public async import(url: string): Promise<Record<string, any>>
  /**
   * Other ModuleRunner methods...
   */
}

if (isRunnableDevEnvironment(server.environments.ssr)) {
  await server.environments.ssr.runner.import('/entry-point.js')
}
```

:::warning
يُنشأ `runner` بأسلوب lazy، أي عند الوصول إليه أول مرة فقط. وانتبه إلى أن Vite يفعّل دعم الـ source map عند إنشاء `runner` باستدعاء `process.setSourceMapsEnabled`، أو بتجاوز `Error.prepareStackTrace` إن لم يكن متاحًا.
:::

بافتراض أن خادم Vite مضبوط في middleware mode كما يصفه [دليل إعداد الـ SSR](/guide/ssr#setting-up-the-dev-server)، لننفّذ الـ middleware الخاص بالـ SSR باستخدام الـ Environment API. تذكّر أنه لا يشترط أن تُسمّى البيئة `ssr`، ولذلك سنسمّيها `server` في هذا المثال. وقد حذفنا معالجة الأخطاء.

```js
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const viteServer = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  environments: {
    server: {
      // by default, modules are run in the same process as the vite server
    },
  },
})

// You might need to cast this to RunnableDevEnvironment in TypeScript or
// use isRunnableDevEnvironment to guard the access to the runner
const serverEnvironment = viteServer.environments.server

app.use('*', async (req, res, next) => {
  const url = req.originalUrl

  // 1. Read index.html
  const indexHtmlPath = path.resolve(import.meta.dirname, 'index.html')
  let template = fs.readFileSync(indexHtmlPath, 'utf-8')

  // 2. Apply Vite HTML transforms. This injects the Vite HMR client,
  //    and also applies HTML transforms from Vite plugins, e.g. global
  //    preambles from @vitejs/plugin-react
  template = await viteServer.transformIndexHtml(url, template)

  // 3. Load the server entry. import(url) automatically transforms
  //    ESM source code to be usable in Node.js! There is no bundling
  //    required, and provides full HMR support.
  const { render } = await serverEnvironment.runner.import(
    '/src/entry-server.js',
  )

  // 4. render the app HTML. This assumes entry-server.js's exported
  //     `render` function calls appropriate framework SSR APIs,
  //    e.g. ReactDOMServer.renderToString()
  const appHtml = await render(url)

  // 5. Inject the app-rendered HTML into the template.
  const html = template.replace(`<!--ssr-outlet-->`, appHtml)

  // 6. Send the rendered HTML back.
  res.status(200).set({ 'Content-Type': 'text/html' }).end(html)
})
```

وعند استخدام بيئات تدعم الـ HMR (مثل `RunnableDevEnvironment`)، ينبغي أن تضيف `import.meta.hot.accept()` في ملف الـ entry الخاص بالخادم للحصول على أفضل سلوك. ودون ذلك ستُبطل تغييرات ملفات الخادم الـ module graph الخاص بالخادم كله:

```js
// src/entry-server.js
export function render(...) { ... }

if (import.meta.hot) {
  import.meta.hot.accept()
}
```

### `FetchableDevEnvironment` {#fetchabledevenvironment}

:::info

نتطلع إلى ملاحظاتكم حول [مقترح `FetchableDevEnvironment`](https://github.com/vitejs/vite/discussions/18191).

:::

تُعدّ `FetchableDevEnvironment` بيئة (environment) تستطيع التواصل مع بيئة التشغيل (runtime) الخاصة بها عبر واجهة (interface) [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch). ولأن `RunnableDevEnvironment` لا يمكن تنفيذها إلا في مجموعة محدودة من بيئات التشغيل، نوصي باستخدام `FetchableDevEnvironment` بدلًا منها.

ومن الأسباب الشائعة للجوء إليها أن يريد إطار عمل (framework) دعم بيئة تشغيل لا تستطيع تشغيل Vite مباشرةً (مثل Cloudflare Workers). فلا يمكن استخدام `RunnableDevEnvironment` هناك، لأنها تتطلب أن يشترك الـ runner مع خادم Vite في بيئة التشغيل نفسها كي تعبر القيم الحدّ بينهما داخل العملية. أما اعتماد Fetch API معيارًا فيتيح لإطار العمل أن يحتفظ بمسار واحد لمعالجة الطلبات (request) في كل بيئات التشغيل التي يستهدفها: إذ يمرّر الـ middleware الخاص به في التطوير كل طلب يصل من المتصفح على هيئة `Request`، ثم يعيد `Response` المُرجَعة إلى المتصفح، بما يحاكي طريقة معالجة التطبيق للطلبات في الإنتاج.

توفّر هذه البيئة طريقة موحدة لمعالجة الطلبات عبر الدالة `handleRequest`:

```ts
import {
  createServer,
  createFetchableDevEnvironment,
  isFetchableDevEnvironment,
} from 'vite'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  environments: {
    custom: {
      dev: {
        createEnvironment(name, config) {
          return createFetchableDevEnvironment(name, config, {
            handleRequest(request: Request): Promise<Response> | Response {
              // handle Request and return a Response
            },
          })
        },
      },
    },
  },
})

// Any consumer of the environment API can now call `dispatchFetch`
if (isFetchableDevEnvironment(server.environments.custom)) {
  const response: Response = await server.environments.custom.dispatchFetch(
    new Request('http://example.com/request-to-handle'),
  )
}
```

:::warning
يتحقق Vite من مدخلات الدالة `dispatchFetch` ومخرجاتها: يجب أن يكون الطلب نسخة (instance) من الصنف العام `Request`، وأن تكون الاستجابة (response) نسخة من الصنف العام `Response`. وسيرمي Vite الخطأ `TypeError` إن لم يكن الأمر كذلك.

لاحظ أنه رغم أن `FetchableDevEnvironment` منفّذة على هيئة صنف (class)، فإن فريق Vite يعدّ ذلك تفصيلًا داخليًا في التنفيذ، وقد يتغير في أي وقت.
:::

### الـ `DevEnvironment` الخام {#raw-devenvironment}

إذا لم تنفّذ البيئة (environment) الواجهتين `RunnableDevEnvironment` و`FetchableDevEnvironment`، فعليك إعداد التواصل يدويًا.

وإذا كان بإمكان شيفرتك العمل في بيئة التشغيل (runtime) نفسها التي تعمل فيها الـ modules الخاصة بالمستخدم (أي أنها لا تعتمد على APIs خاصة بـ Node.js)، فيمكنك استخدام virtual module. ويغنيك هذا النهج عن الوصول إلى القيمة من الشيفرة التي تستخدم APIs الخاصة بـ Vite.

```ts
// code using the Vite's APIs
import { createServer } from 'vite'

const server = await createServer({
  plugins: [
    // a plugin that handles `virtual:entrypoint`
    {
      name: 'virtual-module',
      /* plugin implementation */
    },
  ],
})
const ssrEnvironment = server.environments.ssr
const input = {}

// use exposed functions by each environment factories that runs the code
// check for each environment factories what they provide
if (ssrEnvironment instanceof CustomDevEnvironment) {
  ssrEnvironment.runEntrypoint('virtual:entrypoint')
} else {
  throw new Error(`Unsupported runtime for ${ssrEnvironment.name}`)
}

// -------------------------------------
// virtual:entrypoint
const { createHandler } = await import('./entrypoint.js')
const handler = createHandler(input)
const response = handler(new Request('http://example.com/'))

// -------------------------------------
// ./entrypoint.js
export function createHandler(input) {
  return function handler(req) {
    return new Response('hello')
  }
}
```

فمثلًا لاستدعاء `transformIndexHtml` على الـ module الخاص بالمستخدم، يمكن استخدام الـ plugin التالي:

```ts {13-21}
function vitePluginVirtualIndexHtml(): Plugin {
  let server: ViteDevServer | undefined
  return {
    name: vitePluginVirtualIndexHtml.name,
    configureServer(server_) {
      server = server_
    },
    resolveId(source) {
      return source === 'virtual:index-html' ? '\0' + source : undefined
    },
    async load(id) {
      if (id === '\0' + 'virtual:index-html') {
        let html: string
        if (server) {
          this.addWatchFile('index.html')
          html = fs.readFileSync('index.html', 'utf-8')
          html = await server.transformIndexHtml('/', html)
        } else {
          html = fs.readFileSync('dist/client/index.html', 'utf-8')
        }
        return `export default ${JSON.stringify(html)}`
      }
      return
    },
  }
}
```

وإذا كانت شيفرتك تتطلب APIs خاصة بـ Node.js، فيمكنك استخدام `hot.send` للتواصل مع الشيفرة التي تستخدم APIs الخاصة بـ Vite من الـ modules الخاصة بالمستخدم. لكن انتبه إلى أن هذا النهج قد لا يعمل بالطريقة نفسها بعد عملية البناء.

```ts
// code using the Vite's APIs
import { createServer } from 'vite'

const server = await createServer({
  plugins: [
    // a plugin that handles `virtual:entrypoint`
    {
      name: 'virtual-module',
      /* plugin implementation */
    },
  ],
})
const ssrEnvironment = server.environments.ssr
const input = {}

// use exposed functions by each environment factories that runs the code
// check for each environment factories what they provide
if (ssrEnvironment instanceof RunnableDevEnvironment) {
  await ssrEnvironment.runner.import('virtual:entrypoint')
} else if (ssrEnvironment instanceof CustomDevEnvironment) {
  ssrEnvironment.runEntrypoint('virtual:entrypoint')
} else {
  throw new Error(`Unsupported runtime for ${ssrEnvironment.name}`)
}

const req = new Request('http://example.com/')

const uniqueId = 'a-unique-id'
ssrEnvironment.hot.send('request', serialize({ req, uniqueId }))
const response = await new Promise((resolve) => {
  ssrEnvironment.hot.on('response', (data) => {
    data = deserialize(data)
    if (data.uniqueId === uniqueId) {
      resolve(data.res)
    }
  })
})

// -------------------------------------
// virtual:entrypoint
const { createHandler } = await import('./entrypoint.js')
const handler = createHandler(input)

import.meta.hot.on('request', (data) => {
  const { req, uniqueId } = deserialize(data)
  const res = handler(req)
  import.meta.hot.send('response', serialize({ res: res, uniqueId }))
})

// -------------------------------------
// ./entrypoint.js
export function createHandler(input) {
  return function handler(req) {
    return new Response('hello')
  }
}
```

## البيئات أثناء البناء {#environments-during-build}

في الـ CLI، سيظل استدعاء `vite build` و`vite build --ssr` يبني بيئة (environment) العميل وحدها وبيئة الـ ssr وحدها، حفاظًا على التوافق مع الإصدارات السابقة.

وعند ضبط الخيار `builder`، حتى لو كان كائنًا (object) فارغًا `{}` كما يفعل `vite build --app`، يفعّل `vite build` صراحةً (opt in) بناء التطبيق كله بدلًا من ذلك. وسيصبح هذا هو الافتراضي في إصدار major قادم. وفي هذا الوضع ينشئ Vite نسخة `ViteBuilder`، وهي المكافئ وقت البناء (build time) لـ `ViteDevServer`، ويستخدمها لبناء كل البيئات المضبوطة للإنتاج. وتُبنى البيئات افتراضيًا على التوالي بحسب ترتيبها في السجل `environments`.

### ضبط بناء التطبيق باستخدام `builder.buildApp` {#configuring-the-app-build-with-builder-buildapp}

يمكن لإطار العمل (framework) أو للمستخدم التحكم في طريقة بناء البيئات (environment) عبر الخيار `builder.buildApp`. ويستقبل هذا الخيار نسخة `ViteBuilder` (واسمها `builder` في المثال أدناه)، وهو المسؤول عن بناء كل بيئة؛ فمثلًا لبناء بعضها بالتوازي (parallel):

```js [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  builder: {
    buildApp: async (builder) => {
      const environments = Object.values(builder.environments)
      await Promise.all(
        environments.map((environment) => builder.build(environment)),
      )
    },
  },
})
```

### الـ plugin hook المسمّى `buildApp` {#the-buildapp-plugin-hook}

- **النوع:** `(this: MinimalPluginContextWithoutEnvironment, builder: ViteBuilder) => Promise<void>`
- **الطريقة:** `async`, `sequential`
- **النطاق:** [عام](/guide/api-environment-plugins#per-environment-hooks-and-global-hooks)

إضافةً إلى خيار الإعدادات `builder.buildApp`، يمكن للـ plugins تعريف الـ hook المسمّى `buildApp` للمشاركة في بناء التطبيق. ويعمل خيار الإعدادات والـ plugin hooks بترتيب محدد: تعمل أولًا الـ hooks التي ترتيبها `'pre'` أو `null`، ثم `builder.buildApp` المضبوط، ثم الـ hooks التي ترتيبها `'post'`. وداخل الـ hook تخبرك `environment.isBuilt` بما إذا كانت البيئة (environment) قد بُنيت من قبل، مما يتيح للـ plugin تجنب بنائها مرتين.

### الوصول إلى الـ build manifest عبر `environment.manifest` {#accessing-the-build-manifest-with-environment-manifest}

بعد بناء البيئة (environment)، يكون [الـ build manifest](/config/build-options#build-manifest) الخاص بها متاحًا في `environment.manifest`. وهذا يتيح للـ plugin قراءة الـ manifest الخاص ببيئة بُنيت بالفعل مباشرةً داخل الـ hook المسمّى `buildApp`، دون الحاجة إلى الكتابة في نظام الملفات والقراءة منه. ومن الأنماط الشائعة مثلًا استخدام الـ manifest لنقل الـ assets الصادرة في بيئة الخادم إلى الـ bundle الخاص بالعميل.

ويُملأ الـ manifest بصرف النظر عن الخيار [`build.manifest`](/config/build-options#build-manifest)، الذي لا يتحكم إلا في كتابة ملف الـ manifest على القرص من عدمها. ولكل بيئة الـ manifest الخاص بها.

```js [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'read-manifest',
      async buildApp(builder) {
        const client = builder.environments.client
        if (!client.isBuilt) {
          await builder.build(client)
        }
        console.log('client manifest', client.manifest)
      },
    },
  ],
})
```

### البناء برمجيًا باستخدام `createBuilder` {#building-programmatically-with-createbuilder}

لتشغيل بناء التطبيق من شيفرتك، استخدم `createBuilder` بدلًا من الدالة (function) المستقلة `build`. فـ `createBuilder` هي المكافئ وقت البناء (build time) لـ `createServer`: إذ تعمل resolve للإعدادات وتُرجع `ViteBuilder`، وتبني دالته `buildApp` كل البيئات (environment) المضبوطة. ويمكنك أيضًا بناء بيئة واحدة بـ `builder.build(environment)`.

```js [build.js]
import { createBuilder } from 'vite'

const builder = await createBuilder()
await builder.buildApp()
```

وتحل `createBuilder` محل الدالة المستقلة `build` في عمليات البناء المدركة للبيئات. ولا تزال `build` تعمل كـ entry point بسيط لعمليات البناء القديمة (legacy) الخاصة بالعميل وحده أو الـ ssr وحدها المذكورة أعلاه، لكنها لا تستطيع بناء بيئات اعتباطية. وتشغيل `builder.buildApp()` هو المكافئ البرمجي لـ `vite build --app`.

## شيفرة لا تعتمد على بيئة بعينها {#environment-agnostic-code}

في معظم الأحيان تكون نسخة `environment` الحالية متاحة ضمن سياق الشيفرة التي تعمل، ولذلك يندر أن تحتاج إلى الوصول إلى البيئات (environment) عبر `server.environments`. فمثلًا داخل الـ plugin hooks تُتاح البيئة ضمن `PluginContext`، ويمكن الوصول إليها عبر `this.environment`. انظر [الـ Environment API للـ plugins](./api-environment-plugins.md) لتتعلم كيف تبني plugins مدركة للبيئات.
