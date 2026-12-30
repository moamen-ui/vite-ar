# الـ SSR (Server-Side Rendering) {#server-side-rendering-ssr}

:::tip ملاحظة
يشير الـ SSR هنا تحديدًا إلى أطر العمل (framework) الخاصة بالـ frontend (مثل React وPreact وVue وSvelte) التي تدعم تشغيل التطبيق نفسه في Node.js، وعمل prerender له إلى HTML، ثم عمل hydrate له في العميل (client). وإذا كنت تبحث عن التكامل مع أطر عمل الخادم التقليدية، فاطّلع بدلًا من ذلك على [دليل التكامل مع الـ backend](./backend-integration).

ويفترض هذا الدليل أيضًا أن لديك خبرة سابقة في العمل مع الـ SSR في إطار العمل الذي تختاره، ولذلك يركّز فقط على تفاصيل التكامل الخاصة بـ Vite.
:::

:::warning الـ API منخفض المستوى
هذا الـ API منخفض المستوى، وهو موجّه لمؤلفي المكتبات وأطر العمل. وإذا كان هدفك إنشاء تطبيق، فاطّلع أولًا على الـ plugins والأدوات الأعلى مستوى للـ SSR في [قسم Awesome Vite SSR](https://github.com/vitejs/awesome-vite#ssr). ومع ذلك، فقد بُنيت تطبيقات كثيرة بنجاح مباشرةً على الـ API منخفض المستوى الأصلي في Vite.

ويعمل Vite حاليًا على API محسّن للـ SSR عبر [الـ Environment API](https://github.com/vitejs/vite/discussions/16358). افتح الرابط لمزيد من التفاصيل.
:::

## مشاريع تجريبية {#example-projects}

يوفّر Vite دعمًا مدمجًا للـ SSR. ويحتوي [`create-vite-extra`](https://github.com/bluwy/create-vite-extra) على أمثلة لإعدادات SSR يمكنك الرجوع إليها أثناء قراءة هذا الدليل:

- [Vanilla](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-vanilla)
- [Vue](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-vue)
- [React](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-react)
- [Preact](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-preact)
- [Svelte](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-svelte)
- [Solid](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-solid)

ويمكنك أيضًا إنشاء هذه المشاريع محليًا عبر [تشغيل `create-vite`](./index.md#scaffolding-your-first-vite-project) ثم اختيار `Others > create-vite-extra` ضمن خيار إطار العمل (framework).

## بنية المصدر {#source-structure}

يكون لتطبيق SSR النموذجي بنية ملفات مصدرية كالتالي:

```
- index.html
- server.js # main application server
- src/
  - main.js          # exports env-agnostic (universal) app code
  - entry-client.js  # mounts the app to a DOM element
  - entry-server.js  # renders the app using the framework's SSR API
```

يجب أن يشير ملف `index.html` إلى `entry-client.js`، وأن يتضمن عنصرًا نائبًا (placeholder) يُحقن فيه الـ markup الذي يولّده الخادم:

```html [index.html]
<div id="app"><!--ssr-outlet--></div>
<script type="module" src="/src/entry-client.js"></script>
```

ويمكنك استخدام أي عنصر نائب تفضله بدلًا من `<!--ssr-outlet-->`، ما دام بالإمكان استبداله بدقة.

## المنطق الشرطي {#conditional-logic}

إذا احتجت إلى تنفيذ منطق شرطي بحسب ما إذا كانت الشيفرة تعمل في الـ SSR أو في العميل (client)، فيمكنك استخدام:

```js twoslash
import 'vite/client'
// ---cut---
if (import.meta.env.SSR) {
  // ... server only logic
}
```

وتُستبدل هذه القيمة أثناء البناء استبدالًا ثابتًا (static)، ولذلك تتيح الـ tree-shaking للفروع غير المستخدمة.

## إعداد الـ dev server {#setting-up-the-dev-server}

عند بناء تطبيق SSR، فمن المرجح أنك تريد التحكم الكامل في الخادم الرئيسي وفصل Vite عن بيئة الإنتاج. ولذلك يُوصى باستخدام Vite في الـ middleware mode. وفيما يلي مثال باستخدام [express](https://expressjs.com/):

```js{12-15} twoslash [server.js]
import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import { createServer as createViteServer } from 'vite'

async function createServer() {
  const app = express()

  // Create Vite server in middleware mode and configure the app type as
  // 'custom', disabling Vite's own HTML serving logic so parent server
  // can take control
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom'
  })

  // Use vite's connect instance as middleware. If you use your own
  // express router (express.Router()), you should use router.use
  // When the server restarts (for example after the user modifies
  // vite.config.js), `vite.middlewares` is still going to be the same
  // reference (with a new internal stack of Vite and plugin-injected
  // middlewares). The following is valid even after restarts.
  app.use(vite.middlewares)

  app.use('*all', async (req, res) => {
    // serve index.html - we will tackle this next
  })

  app.listen(5173)
}

createServer()
```

هنا `vite` هو نسخة (instance) من [ViteDevServer](./api-javascript#vitedevserver). و`vite.middlewares` نسخة من [Connect](https://github.com/senchalabs/connect) يمكن استخدامها كـ middleware في أي إطار عمل (framework) لـ Node.js متوافق مع connect.

::: tip تحديثات الـ modules الخاصة بالـ SSR فقط
افتراضيًا، لا يؤدي تحديث module لا يستورده إلا بيئة (environment) الـ SSR إلى إعادة تحميل الصفحة في المتصفح. وتتولى تكاملات أطر العمل هذا الأمر عادةً نيابةً عنك. أما في إعداد SSR مخصص منخفض المستوى، فيمكنك إضافة plugin يعيد تحميل المتصفح عندما يتغير module خاص بالـ SSR فقط:

```ts twoslash
import type { EnvironmentModuleNode, Plugin } from 'vite'

export function ssrReload(): Plugin {
  return {
    name: 'ssr-reload',
    enforce: 'post',
    hotUpdate: {
      order: 'post',
      handler({ modules, server, timestamp }) {
        if (this.environment.name !== 'ssr') return

        const invalidatedModules = new Set<EnvironmentModuleNode>()
        let hasSsrOnlyModules = false

        for (const mod of modules) {
          if (mod.file == null) continue
          const clientModules =
            server.environments.client.moduleGraph.getModulesByFile(mod.file)
          if (clientModules != null) continue

          this.environment.moduleGraph.invalidateModule(
            mod,
            invalidatedModules,
            timestamp,
            true,
          )
          hasSsrOnlyModules = true
        }

        if (hasSsrOnlyModules) {
          server.environments.client.hot.send({ type: 'full-reload' })
          return []
        }
      },
    },
  }
}
```

أضف `ssrReload()` إلى المصفوفة `plugins` الممرَّرة إلى `createViteServer` في المثال أعلاه. ولمزيد من التفاصيل، انظر [الـ hook المسمّى `hotUpdate`](./api-environment-plugins#the-hotupdate-hook).
:::

والخطوة التالية هي تنفيذ المعالج `*` لتقديم HTML الذي يولّده الخادم:

```js twoslash [server.js]
// @noErrors
import fs from 'node:fs'
import path from 'node:path'

/** @type {import('express').Express} */
var app
/** @type {import('vite').ViteDevServer}  */
var vite

// ---cut---
app.use('*all', async (req, res, next) => {
  const url = req.originalUrl

  try {
    // 1. Read index.html
    let template = fs.readFileSync(
      path.resolve(import.meta.dirname, 'index.html'),
      'utf-8',
    )

    // 2. Apply Vite HTML transforms. This injects the Vite HMR client,
    //    and also applies HTML transforms from Vite plugins, e.g. global
    //    preambles from @vitejs/plugin-react
    template = await vite.transformIndexHtml(url, template)

    // 3. Load the server entry. ssrLoadModule automatically transforms
    //    ESM source code to be usable in Node.js! There is no bundling
    //    required, and provides efficient invalidation similar to HMR.
    const { render } = await vite.ssrLoadModule('/src/entry-server.js')

    // 4. render the app HTML. This assumes entry-server.js's exported
    //     `render` function calls appropriate framework SSR APIs,
    //    e.g. ReactDOMServer.renderToString()
    const appHtml = await render(url)

    // 5. Inject the app-rendered HTML into the template.
    const html = template.replace(`<!--ssr-outlet-->`, () => appHtml)

    // 6. Send the rendered HTML back.
    res.status(200).set({ 'Content-Type': 'text/html' }).end(html)
  } catch (e) {
    // If an error is caught, let Vite fix the stack trace so it maps back
    // to your actual source code.
    vite.ssrFixStacktrace(e)
    next(e)
  }
})
```

كما ينبغي تعديل السكربت `dev` في `package.json` ليستخدم سكربت الخادم بدلًا من ذلك:

```diff [package.json]
  "scripts": {
-   "dev": "vite"
+   "dev": "node server"
  }
```

## البناء للإنتاج {#building-for-production}

لإطلاق مشروع SSR في الإنتاج، علينا ما يلي:

1. إنشاء بناء للعميل كالمعتاد؛
2. إنشاء بناء للـ SSR، يمكن تحميله مباشرةً عبر `import()` حتى لا نضطر إلى المرور بالدالة `ssrLoadModule` الخاصة بـ Vite؛

ستبدو السكربتات في `package.json` على النحو التالي:

```json [package.json]
{
  "scripts": {
    "dev": "node server",
    "build:client": "vite build --outDir dist/client",
    "build:server": "vite build --outDir dist/server --ssr src/entry-server.js"
  }
}
```

لاحظ الخيار `--ssr` الذي يدل على أن هذا بناء للـ SSR، ويجب أن يحدد أيضًا الـ entry الخاص بالـ SSR.

بعد ذلك، نحتاج في `server.js` إلى إضافة منطق خاص بالإنتاج عبر فحص `process.env.NODE_ENV`:

- بدلًا من قراءة ملف `index.html` في الجذر، استخدم `dist/client/index.html` قالبًا، لأنه يحتوي على روابط الـ assets الصحيحة الخاصة ببناء العميل.

- بدلًا من `await vite.ssrLoadModule('/src/entry-server.js')`، استخدم `import('./dist/server/entry-server.js')` (هذا الملف ناتج بناء الـ SSR).

- انقل إنشاء الـ dev server الخاص بـ `vite` وكل استخداماته إلى فروع شرطية خاصة بالتطوير فقط، ثم أضف middlewares لتقديم الملفات الثابتة من `dist/client`.

ارجع إلى [المشاريع التجريبية](#example-projects) للاطلاع على إعداد يعمل.

## توليد توجيهات الـ preload {#generating-preload-directives}

يدعم الأمر `vite build` الخيار `--ssrManifest` الذي يولّد الملف `.vite/ssr-manifest.json` في مجلد ناتج البناء:

```diff
- "build:client": "vite build --outDir dist/client",
+ "build:client": "vite build --outDir dist/client --ssrManifest",
```

سيولّد السكربت أعلاه الملف `dist/client/.vite/ssr-manifest.json` لبناء العميل (نعم، يُولَّد الـ SSR manifest من بناء العميل لأننا نريد ربط معرّفات الـ modules بملفات العميل). ويحتوي الـ manifest على ربط بين معرّفات الـ modules والـ chunks وملفات الـ assets المرتبطة بها.

وللاستفادة من الـ manifest، يجب أن توفّر أطر العمل (framework) طريقة لجمع معرّفات الـ modules للـ components التي استُخدمت أثناء استدعاء الـ render على الخادم.

يدعم `@vitejs/plugin-vue` ذلك دون إعداد، ويسجّل تلقائيًا معرّفات الـ modules للـ components المستخدمة في سياق Vue SSR المرتبط:

```js [src/entry-server.js]
const ctx = {}
const html = await vueServerRenderer.renderToString(app, ctx)
// ctx.modules is now a Set of module IDs that were used during the render
```

في فرع الإنتاج من `server.js` علينا قراءة الـ manifest وتمريره إلى الدالة `render` التي يصدّرها `src/entry-server.js`. وهذا يمنحنا معلومات كافية لتوليد توجيهات الـ preload للملفات التي تستخدمها المسارات غير المتزامنة (async)! انظر [الشيفرة المصدرية للعرض التوضيحي](https://github.com/vitejs/vite-plugin-vue/blob/main/playground/ssr-vue/src/entry-server.js) للاطلاع على مثال كامل. ويمكنك أيضًا استخدام هذه المعلومات مع [103 Early Hints](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/103).

## الـ prerender والـ SSG {#pre-rendering-ssg}

إذا كانت المسارات والبيانات التي تحتاجها بعض هذه المسارات معروفة مسبقًا، فيمكننا عمل prerender لها إلى HTML ثابت باستخدام المنطق نفسه المستخدم في الـ SSR في الإنتاج. ويُعد هذا أيضًا شكلًا من أشكال توليد المواقع الثابتة (Static-Site Generation أو SSG). انظر [سكربت الـ prerender التوضيحي](https://github.com/vitejs/vite-plugin-vue/blob/main/playground/ssr-vue/prerender.js) للاطلاع على مثال يعمل.

## الـ dependencies الخارجية في الـ SSR {#ssr-externals}

افتراضيًا، يعمل Vite externalize للـ dependencies عند تشغيل الـ SSR، فتبقى خارج نظام تحويل الـ modules الخاص بالـ SSR في Vite. وهذا يسرّع التطوير والبناء معًا.

وإذا احتاج dependency إلى المرور عبر خط التحويل (pipeline) في Vite، كأن يستخدم ميزات Vite دون transpile، فيمكن إضافته إلى [`ssr.noExternal`](../config/ssr-options.md#ssr-noexternal).

أما الـ linked dependencies فلا يعمل Vite externalize لها افتراضيًا للاستفادة من الـ HMR. وإذا لم يكن ذلك مرغوبًا، كأن تريد اختبار الـ dependencies كما لو لم تكن linked، فيمكنك إضافتها إلى [`ssr.external`](../config/ssr-options.md#ssr-external).

:::warning العمل مع الـ aliases
إذا ضبطت aliases تعيد توجيه package إلى آخر، فقد يلزمك عمل alias للـ packages الفعلية في `node_modules` بدلًا من ذلك، حتى تعمل مع الـ dependencies التي يعمل Vite externalize لها في الـ SSR. ويدعم كل من [Yarn](https://classic.yarnpkg.com/en/docs/cli/add/#toc-yarn-add-alias) و[pnpm](https://pnpm.io/aliases/) عمل alias عبر البادئة (prefix) `npm:`.
:::

## منطق الـ plugins الخاص بالـ SSR {#ssr-specific-plugin-logic}

تحوّل بعض أطر العمل (framework)، مثل Vue وSvelte، الـ components إلى صيغ مختلفة بحسب ما إذا كانت للعميل أو للـ SSR. ولدعم التحويلات الشرطية، يمرّر Vite خاصية (property) إضافية هي `ssr` في الكائن (object) `options` الخاص بالـ plugin hooks التالية:

- `resolveId`
- `load`
- `transform`

**مثال:**

```js twoslash
/** @type {() => import('vite').Plugin} */
// ---cut---
export function mySSRPlugin() {
  return {
    name: 'my-ssr',
    transform(code, id, options) {
      if (options?.ssr) {
        // perform ssr-specific transform...
      }
    },
  }
}
```

والكائن options في `load` و`transform` اختياري. ولا يستخدمه Rollup حاليًا، لكنه قد يوسّع هذه الـ hooks بمعلومات إضافية (metadata) في المستقبل.

:::tip ملاحظة
قبل Vite 2.7، كان يُبلَّغ الـ plugin hooks بذلك عبر المعامل (parameter) الموضعي `ssr` بدلًا من الكائن `options`. وقد حُدّثت كل أطر العمل والـ plugins الرئيسية، لكنك قد تجد مقالات قديمة تستخدم الـ API السابق.
:::

## الـ SSR target {#ssr-target}

الـ target الافتراضي لبناء الـ SSR هو بيئة (environment) Node، لكن يمكنك أيضًا تشغيل الخادم في Web Worker. ويختلف الـ resolve لـ entry الـ packages من منصة إلى أخرى. ويمكنك ضبط الـ target ليكون Web Worker بتعيين `ssr.target` إلى `'webworker'`.

## الـ SSR Bundle {#ssr-bundle}

في بعض الحالات، مثل بيئات تشغيل (runtime) `webworker`، قد ترغب في عمل bundle لبناء الـ SSR في ملف JavaScript واحد. ويمكنك تفعيل ذلك بتعيين `ssr.noExternal` إلى `true`. وسيؤدي هذا إلى أمرين:

- معاملة كل الـ dependencies على أنها `noExternal`
- رمي خطأ إذا استُورد أي module مدمج في Node.js

## شروط الـ resolve في الـ SSR {#ssr-resolve-conditions}

افتراضيًا، يستخدم الـ resolve لـ entry الـ packages في بناء الـ SSR الشروط المحددة في [`resolve.conditions`](../config/shared-options.md#resolve-conditions). ويمكنك استخدام [`ssr.resolve.conditions`](../config/ssr-options.md#ssr-resolve-conditions) و[`ssr.resolve.externalConditions`](../config/ssr-options.md#ssr-resolve-externalconditions) لتخصيص هذا السلوك.

## الـ CLI الخاص بـ Vite {#vite-cli}

يمكن أيضًا استخدام أمري الـ CLI `$ vite dev` و`$ vite preview` مع تطبيقات الـ SSR. ويمكنك إضافة الـ middlewares الخاصة بالـ SSR إلى الـ dev server عبر [`configureServer`](/guide/api-plugin#configureserver)، وإلى الـ preview server عبر [`configurePreviewServer`](/guide/api-plugin#configurepreviewserver).

:::tip ملاحظة
استخدم post hook حتى يعمل الـ middleware الخاص بالـ SSR _بعد_ الـ middlewares الخاصة بـ Vite.
:::
