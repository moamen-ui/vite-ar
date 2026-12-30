# خيارات الخادم {#server-options}

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على التطوير فقط.

## server.host {#server-host}

- **النوع:** `string | boolean`
- **الافتراضي:** `'localhost'`

حدّد عناوين IP التي يستمع إليها الخادم (server).
اضبط القيمة على `0.0.0.0` أو `true` ليستمع على جميع العناوين، بما فيها عناوين الشبكة المحلية (LAN) والعناوين العامة.

يمكن ضبط هذا الخيار من سطر الأوامر باستخدام `--host 0.0.0.0` أو `--host`.

::: tip ملاحظة

في بعض الحالات قد تردّ خوادم أخرى بدلًا من Vite.

الحالة الأولى عند استخدام `localhost`. فالدالة [`dns.setDefaultResultOrder`](https://nodejs.org/docs/latest-v24.x/api/dns.html#dnssetdefaultresultorderorder) في Node.js تغيّر ترتيب العناوين التي يحلّها DNS، وقد يستخدم المتصفح عنوانًا محلولًا مختلفًا عن العنوان الذي يستمع عليه Vite. ويطبع Vite العنوان المحلول عندما يختلف عنه.

أما الحالة الثانية فعند استخدام مضيفين شاملين (wildcard)، مثل `0.0.0.0`. والسبب أن الخوادم التي تستمع على مضيفين غير شاملين لها الأولوية على الخوادم التي تستمع على مضيفين شاملين.

:::

::: tip الوصول إلى الخادم على WSL2 من الشبكة المحلية

عند تشغيل Vite على WSL2، لا يكفي ضبط `host: true` للوصول إلى الخادم من الشبكة المحلية (LAN).
لمزيد من التفاصيل، انظر [توثيق WSL](https://learn.microsoft.com/en-us/windows/wsl/networking#accessing-a-wsl-2-distribution-from-your-local-area-network-lan).

:::

## server.allowedHosts {#server-allowedhosts}

- **النوع:** `string[] | true`
- **الافتراضي:** `[]`

أسماء المضيفين (hostnames) التي يُسمح لـ Vite بالردّ عليها.
يُسمح افتراضيًا بـ `localhost` والنطاقات (domains) الواقعة تحت `.localhost` وجميع عناوين IP.
وعند استخدام HTTPS يُتخطى هذا الفحص.

وإذا بدأت السلسلة النصية (string) بنقطة `.`، فسيُسمح باسم المضيف بدونها وبجميع النطاقات الفرعية تحته. فمثلًا يسمح `.example.com` بـ `example.com` و`foo.example.com` و`foo.bar.example.com`. وإذا ضُبطت القيمة على `true`، فيُسمح للخادم (server) بالردّ على الطلبات (request) الموجّهة إلى أي مضيف.

::: details ما المضيفون الآمن إضافتهم؟

المضيفون الذين تتحكم في عناوين IP التي تُحلّ إليها أسماؤهم يمكن إضافتهم بأمان إلى قائمة المضيفين المسموح بهم.

فمثلًا إذا كنت تملك النطاق `vite.dev`، فيمكنك إضافة `vite.dev` و`.vite.dev` إلى القائمة. أما إذا كنت لا تملك ذلك النطاق ولا يمكنك الوثوق بمالكه، فلا ينبغي أن تضيفه.

وعلى وجه الخصوص، لا تضف أبدًا نطاقات المستوى الأعلى (Top-Level Domains) مثل `.com` إلى القائمة، لأن أي شخص يستطيع شراء نطاق مثل `example.com` والتحكم في عنوان IP الذي يُحلّ إليه.

:::

::: danger

ضبط `server.allowedHosts` على `true` يتيح لأي موقع إرسال طلبات إلى الـ dev server لديك عبر هجمات DNS rebinding، فيتمكن من تنزيل شيفرتك المصدرية ومحتواك. نوصي دائمًا باستخدام قائمة صريحة بالمضيفين المسموح بهم. لمزيد من التفاصيل، انظر [GHSA-vg6x-rcgg-rjx6](https://github.com/vitejs/vite/security/advisories/GHSA-vg6x-rcgg-rjx6).

:::

::: details الضبط عبر متغير البيئة
يمكنك ضبط متغير البيئة (environment variable) `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` لإضافة مضيفين مسموح بهم. افصل بين المضيفين المتعددين بفواصل (مثل `host1.example.com,host2.example.com`).
:::

## server.port {#server-port}

- **النوع:** `number`
- **الافتراضي:** `5173`

حدّد منفذ الخادم (server). لاحظ أنه إذا كان المنفذ مستخدمًا بالفعل، فسيجرّب Vite المنفذ التالي المتاح تلقائيًا، ولذلك قد لا يكون هذا هو المنفذ الذي يستمع عليه الخادم فعليًا.

## server.strictPort {#server-strictport}

- **النوع:** `boolean`

اضبط القيمة على `true` ليتوقف التشغيل إذا كان المنفذ مستخدمًا بالفعل، بدلًا من تجربة المنفذ التالي المتاح تلقائيًا.

## server.https {#server-https}

- **النوع:** `https.ServerOptions`

يفعّل TLS مع HTTP/2. والقيمة [كائن خيارات](https://nodejs.org/api/https.html#https_https_createserver_options_requestlistener) (options object) يُمرَّر إلى `https.createServer()`.

يلزم وجود شهادة (certificate) صالحة. وللإعداد الأساسي يمكنك إضافة [@vitejs/plugin-basic-ssl](https://github.com/vitejs/vite-plugin-basic-ssl) إلى الـ plugins في مشروعك، فينشئ شهادة موقَّعة ذاتيًا ويحفظها في الـ cache تلقائيًا. لكننا نوصي بإنشاء شهاداتك الخاصة.

## server.open {#server-open}

- **النوع:** `boolean | string`

يفتح التطبيق في المتصفح تلقائيًا عند تشغيل الخادم (server). وإذا كانت القيمة سلسلة نصية (string) فتُستخدم مسارًا (pathname) للـ URL. وإذا أردت فتح الخادم في متصفح معيّن تفضّله، فيمكنك ضبط متغير البيئة (environment variable) `process.env.BROWSER` (مثل `firefox`). ويمكنك أيضًا ضبط `process.env.BROWSER_ARGS` لتمرير وسائط (argument) إضافية (مثل `--incognito`).

والمتغيران `BROWSER` و`BROWSER_ARGS` خاصان أيضًا، ويمكنك ضبطهما في ملف `.env` لإعداد هذا السلوك. لمزيد من التفاصيل، انظر [الـ package المسمّى `open`](https://github.com/sindresorhus/open#app).

**مثال:**

```js
export default defineConfig({
  server: {
    open: '/docs/index.html',
  },
})
```

## server.proxy {#server-proxy}

- **النوع:** `Record<string, string | ProxyOptions>`

يضبط قواعد proxy مخصصة للـ dev server. ويتوقع كائنًا (object) من أزواج `{ key: options }`. وكل طلب (request) يبدأ مساره بذلك المفتاح (key) يُمرَّر عبر الـ proxy إلى الهدف المحدد. وإذا بدأ المفتاح بالرمز `^` فسيُفسَّر على أنه `RegExp`. ويمكن استخدام الخيار `configure` للوصول إلى نسخة (instance) الـ proxy. وإذا طابق طلب أيًّا من قواعد الـ proxy المضبوطة، فلن يحوّله Vite.

لاحظ أنه إذا كنت تستخدم [`base`](/config/shared-options.md#base) غير نسبي، فيجب أن تضيف هذا الـ `base` بادئة لكل مفتاح.

يوسّع [`http-proxy-3`](https://github.com/sagemathinc/http-proxy-3#options). وتجد الخيارات الإضافية [هنا](https://github.com/vitejs/vite/blob/main/packages/vite/src/node/server/middlewares/proxy.ts#L13).

وفي بعض الحالات قد ترغب أيضًا في ضبط الـ dev server الأساسي (مثلًا لإضافة middlewares مخصصة إلى تطبيق [connect](https://github.com/senchalabs/connect) الداخلي). ولفعل ذلك عليك كتابة [plugin](/guide/using-plugins.html) خاص بك واستخدام الدالة [configureServer](/guide/api-plugin.html#configureserver).

**مثال:**

```js
export default defineConfig({
  server: {
    proxy: {
      // string shorthand:
      // http://localhost:5173/foo
      //   -> http://localhost:4567/foo
      '/foo': 'http://localhost:4567',
      // with options:
      // http://localhost:5173/api/bar
      //   -> http://jsonplaceholder.typicode.com/bar
      '/api': {
        target: 'http://jsonplaceholder.typicode.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // with RegExp:
      // http://localhost:5173/fallback/
      //   -> http://jsonplaceholder.typicode.com/
      '^/fallback/.*': {
        target: 'http://jsonplaceholder.typicode.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/fallback/, ''),
      },
      // Using the proxy instance
      '/api': {
        target: 'http://jsonplaceholder.typicode.com',
        changeOrigin: true,
        configure: (proxy, options) => {
          // proxy will be an instance of 'http-proxy-3'
        },
      },
      // Proxying websockets or socket.io:
      // ws://localhost:5173/socket.io
      //   -> ws://localhost:5174/socket.io
      // Exercise caution using `rewriteWsOrigin` as it can leave the
      // proxying open to CSRF attacks.
      '/socket.io': {
        target: 'ws://localhost:5174',
        ws: true,
        rewriteWsOrigin: true,
      },
    },
  },
})
```

::: warning فحص الـ origin في WebSockets

لا يفحص Vite الـ origin لطلبات WebSocket قبل أن يمرّرها عبر الـ proxy. والمتوقع أن يفحص الهدف (target) الـ header المسمّى `Origin` أو يجري فحوصات أخرى. ولاحظ أن الخيار `rewriteWsOrigin` يعيد كتابة الـ origin ليصبح origin الهدف، فيؤدي إلى تجاوز فحص الـ origin.

:::

## server.cors {#server-cors}

- **النوع:** `boolean | CorsOptions`
- **الافتراضي:** `{ origin: /^https?:\/\/(?:(?:[^:]+\.)?localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/ }` (يسمح بـ localhost و`127.0.0.1` و`::1`)

يضبط CORS للـ dev server. مرّر [كائن خيارات](https://github.com/expressjs/cors#configuration-options) (options object) لضبط السلوك بدقة، أو `true` للسماح بأي origin.

::: danger

ضبط `server.cors` على `true` يتيح لأي موقع إرسال طلبات إلى الـ dev server لديك وتنزيل شيفرتك المصدرية ومحتواك. نوصي دائمًا باستخدام قائمة صريحة بالـ origins المسموح بها.

:::

## server.headers {#server-headers}

- **النوع:** `OutgoingHttpHeaders`

حدّد الـ headers الخاصة باستجابة (response) الخادم (server).

## server.hmr {#server-hmr}

- **النوع:** `boolean | { overlay?: boolean }`

يعطّل سلوك الـ HMR أو يضبطه.

اضبط `server.hmr.overlay` على `false` لتعطيل الـ overlay الذي يعرض أخطاء الخادم (server).

::: warning خيارات مهملة

الخيارات المتعلقة بـ WebSocket (`protocol` و`host` و`port` و`path` و`clientPort` و`timeout` و`server`) مهملة (deprecated). استخدم [`server.ws`](#server-ws) بدلًا منها. وتُزامَن هذه الخيارات تلقائيًا، ولذلك ستستمر الإعدادات الحالية في العمل.

:::

## server.ws {#server-ws}

- **النوع:** `false | { protocol?: string, host?: string, port?: number, path?: string, timeout?: number, clientPort?: number, server?: Server }`

يضبط خيارات اتصال WebSocket. اضبط القيمة على `false` لتعطيل اتصال WebSocket تعطيلًا كاملًا.

- `protocol` - بروتوكول WebSocket (`ws` أو `wss`)
- `host` - مضيف خادم (server) الـ WebSocket
- `port` - منفذ خادم الـ WebSocket
- `path` - مسار الـ WebSocket
- `clientPort` - يتجاوز المنفذ في جهة العميل (client)، فتستطيع تقديم الـ websocket على منفذ مختلف عن المنفذ الذي تبحث عنه شيفرة العميل
- `timeout` - مهلة الاتصال بالميلي ثانية (الافتراضي: 30000)
- `server` - يستخدم خادم HTTP مخصصًا لاتصالات WebSocket

عندما يكون `server.ws.server` معرَّفًا، يعالج Vite طلبات اتصال WebSocket عبر الخادم المُمرَّر. وإذا لم يكن Vite في الـ middleware mode، فسيحاول Vite معالجة طلبات اتصال WebSocket عبر الخادم القائم. وقد يفيد هذا عند استخدام شهادات موقَّعة ذاتيًا، أو عندما تريد إتاحة Vite عبر الشبكة على منفذ واحد.

```js
export default defineConfig({
  server: {
    ws: {
      protocol: 'wss',
      host: 'localhost',
      port: 3001,
    },
  },
})
```

اطّلع على [`vite-setup-catalogue`](https://github.com/sapphi-red/vite-setup-catalogue) للحصول على بعض الأمثلة.

::: tip ملاحظة

مع الإعدادات الافتراضية، يُتوقع أن تدعم الـ reverse proxies الموضوعة أمام Vite تمرير WebSocket عبر الـ proxy. وإذا فشل عميل الـ HMR في Vite في الاتصال عبر WebSocket، فسيعود إلى الاتصال المباشر بخادم الـ HMR في Vite متجاوزًا الـ reverse proxies:

```
Direct websocket connection fallback. Check out https://vite.dev/config/server-options.html#server-ws to remove the previous connection error.
```

ويمكن تجاهل الخطأ الذي يظهر في المتصفح عند حدوث هذا الرجوع. ولتجنب الخطأ بتجاوز الـ reverse proxies مباشرةً، يمكنك فعل أحد ما يلي:

- ضبط الـ reverse proxy ليمرّر WebSocket عبر الـ proxy أيضًا
- ضبط [`server.strictPort = true`](#server-strictport) وضبط `server.ws.clientPort` على القيمة نفسها التي في `server.port`
- ضبط `server.ws.port` على قيمة مختلفة عن [`server.port`](#server-port)

:::

## server.forwardConsole {#server-forwardconsole}

- **النوع:** `boolean | { unhandledErrors?: boolean, logLevels?: ('error' | 'warn' | 'info' | 'log' | 'debug')[] }`
- **الافتراضي:** تلقائي (`true` عند اكتشاف الـ coding agent اعتمادًا على [`std-env`](https://www.npmjs.com/package/std-env)، و`false` في غير ذلك)

يعيد توجيه أحداث (event) المتصفح أثناء التشغيل إلى طرفية خادم (server) Vite أثناء التطوير.

- القيمة `true` تفعّل إعادة توجيه الأخطاء غير المعالجة وسجلات `console.error` / `console.warn`.
- الخيار `unhandledErrors` يتحكم في إعادة توجيه الاستثناءات غير الملتقطة (uncaught exceptions) والـ promise rejections غير المعالجة.
- الخيار `logLevels` يتحكم في استدعاءات `console.*` التي تُعاد توجيهها.

فمثلًا:

```js
export default defineConfig({
  server: {
    forwardConsole: {
      unhandledErrors: true,
      logLevels: ['warn', 'error'],
    },
  },
})
```

وعند إعادة توجيه الأخطاء غير المعالجة، تُسجَّل في طرفية الخادم بتنسيق محسّن، مثل:

```log
1:18:38 AM [vite] (client) [Unhandled error] Error: this is test error
 > testError src/main.ts:20:8
     18|
     19| function testError() {
     20|   throw new Error('this is test error')
       |        ^
     21| }
     22|
 > HTMLButtonElement.<anonymous> src/main.ts:6:2
```

## server.warmup {#server-warmup}

- **النوع:** `{ clientFiles?: string[], ssrFiles?: string[] }`
- **ذو صلة:** [تسخين الملفات كثيرة الاستخدام](/guide/performance.html#warm-up-frequently-used-files)

يسخّن الملفات (warm up) بتحويلها وحفظ نتائجها في الـ cache مسبقًا. وهذا يحسّن تحميل الصفحة الأول عند تشغيل الخادم (server)، ويمنع الـ transform waterfalls.

الخيار `clientFiles` للملفات التي تُستخدم في جهة العميل فقط، أما `ssrFiles` فللملفات التي تُستخدم في الـ SSR فقط. ويقبل كل منهما مصفوفة (array) من مسارات الملفات أو من [أنماط `tinyglobby`](https://superchupu.dev/tinyglobby/comparison) نسبةً إلى `root`.

احرص على إضافة الملفات كثيرة الاستخدام فقط، حتى لا تُرهق الـ dev server عند بدء التشغيل.

```js
export default defineConfig({
  server: {
    warmup: {
      clientFiles: ['./src/components/*.vue', './src/utils/big-utils.js'],
      ssrFiles: ['./src/server/modules/*.js'],
    },
  },
})
```

## server.watch {#server-watch}

- **النوع:** `object | null`

خيارات الـ file system watcher التي تُمرَّر إلى [chokidar](https://github.com/paulmillr/chokidar/tree/3.6.0#api).

وعند تفعيل وضع الـ bundled dev، تُقبل أيضًا [خيارات المراقبة في Rolldown](https://rolldown.rs/reference/InputOptions.watch) (مثل `watcher.usePolling` و`watcher.pollInterval` و`watcher.useDebounce` و`watcher.debounceDuration` و`include` و`exclude`). ولا تزال الخيارات الخاصة بـ chokidar وحدها تُستخدم في الـ watcher المبني على chokidar، الذي يواصل مراقبة الملفات الواقعة خارج الـ module graph، مثل الملفات التي يعتمد عليها ملف الإعدادات وملفات env.

يراقب الـ watcher في خادم (server) Vite المجلد `root` ويتخطى افتراضيًا المجلدات `.git/` و`node_modules/` و`test-results/` والمجلدين `cacheDir` و`build.outDir` الخاصين بـ Vite. وعند تحديث ملف مراقَب، يطبّق Vite الـ HMR ويحدّث الصفحة عند الحاجة فقط.

وإذا ضُبطت القيمة على `null`، فلن تُراقَب أي ملفات. وسيوفّر [`server.watcher`](/guide/api-javascript.html#vitedevserver) event emitter متوافقًا، لكن استدعاء `add` أو `unwatch` لن يكون له أي تأثير.

::: warning مراقبة الملفات في `node_modules`

لا يمكن حاليًا مراقبة الملفات والـ packages الموجودة في `node_modules`. ولمتابعة التقدم في ذلك ومعرفة الحلول البديلة، يمكنك متابعة [issue #8619](https://github.com/vitejs/vite/issues/8619).

:::

::: warning استخدام Vite على Windows Subsystem for Linux (WSL) 2

عند تشغيل Vite على WSL2، لا تعمل مراقبة نظام الملفات إذا عُدّل ملف بتطبيقات Windows (أي بعملية ليست من WSL2). والسبب [قيد في WSL2](https://github.com/microsoft/WSL/issues/4739). وينطبق ذلك أيضًا على التشغيل في Docker مع WSL2 كـ backend.

ولإصلاح ذلك يمكنك فعل أحد أمرين:

- **موصى به**: استخدم تطبيقات WSL2 لتعديل ملفاتك.
  - ويوصى أيضًا بنقل مجلد المشروع إلى خارج نظام ملفات Windows، فالوصول إلى نظام ملفات Windows من WSL2 بطيء، وإزالة هذا العبء الإضافي (overhead) تحسّن الأداء.
- ضبط `{ usePolling: true }`.
  - لاحظ أن [`usePolling` يؤدي إلى استهلاك مرتفع للمعالج (CPU)](https://github.com/paulmillr/chokidar/tree/3.6.0#performance).

:::

## server.middlewareMode {#server-middlewaremode}

- **النوع:** `boolean | { server: http.Server }`
- **الافتراضي:** `false`

ينشئ خادم (server) Vite في الـ middleware mode.

وإذا كان [الـ proxy](./server-options#server-proxy) مضبوطًا لـ WebSocket، فيجب تمرير `server` لربط الـ proxy ربطًا صحيحًا.

- **ذو صلة:** [appType](./shared-options#apptype)، [الـ SSR - إعداد الـ dev server](/guide/ssr#setting-up-the-dev-server)

- **مثال:**

```js twoslash
import express from 'express'
import { createServer as createViteServer } from 'vite'

async function createServer() {
  const app = express()

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    // don't include Vite's default HTML handling middlewares
    appType: 'custom',
  })
  // Use vite's connect instance as middleware
  app.use(vite.middlewares)

  app.use('*', async (req, res) => {
    // Since `appType` is `'custom'`, should serve response here.
    // Note: if `appType` is `'spa'` or `'mpa'`, Vite includes middlewares
    // to handle HTML requests and 404s so user middlewares should be added
    // before Vite's middlewares to take effect instead
  })
}

createServer()
```

## server.fs.strict {#server-fs-strict}

- **النوع:** `boolean | 'extended'`
- **الافتراضي:** `true` (مفعّل افتراضيًا منذ Vite 2.7)

يمنع تقديم الملفات الواقعة خارج [`server.fs.allow`](#server-fs-allow)، وقيمته الافتراضية جذر الـ workspace.

اضبط القيمة على `'extended'` لتطبيق فحوصات الوصول أيضًا على الـ modules التي تحمّلها الـ plugins باستخدام `load`، باستثناء المعرّفات (IDs) التي تبدأ بـ `\0`.

## server.fs.allow {#server-fs-allow}

- **النوع:** `string[]`

يقيّد الملفات التي يستطيع الـ dev server تقديمها، سواء تحت جذر المشروع أو عبر `/@fs/`. وعند ضبط `server.fs.strict` على `true` أو `'extended'`، فإن الوصول إلى ملفات خارج قائمة المجلدات هذه، ولا تُستورد من ملف مسموح به، يؤدي إلى الخطأ 403.

ويمكن تحديد مجلدات وملفات معًا.

يبحث Vite عن جذر الـ workspace المحتمل ويستخدمه قيمةً افتراضية. ويكون الـ workspace صالحًا إذا استوفى الشروط الآتية، وإلا فسيعود Vite إلى [جذر المشروع](/guide/#index-html-and-project-root).

- يحتوي على الحقل `workspaces` في `package.json`
- يحتوي على أحد الملفين الآتيين
  - `lerna.json`
  - `pnpm-workspace.yaml`

ويقبل مسارًا لتحديد جذر workspace مخصص. ويمكن أن يكون مسارًا مطلقًا (absolute) أو مسارًا نسبيًا (relative) إلى [جذر المشروع](/guide/#index-html-and-project-root). فمثلًا:

```js
export default defineConfig({
  server: {
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..'],
    },
  },
})
```

وعند تحديد `server.fs.allow`، يتعطل الاكتشاف التلقائي لجذر الـ workspace. ولتوسيع السلوك الأصلي، يوفّر Vite الدالة المساعدة `searchForWorkspaceRoot`:

```js
import { defineConfig, searchForWorkspaceRoot } from 'vite'

export default defineConfig({
  server: {
    fs: {
      allow: [
        // search up for workspace root
        searchForWorkspaceRoot(process.cwd()),
        // your custom rules
        '/path/to/custom/allow_directory',
        '/path/to/custom/allow_file.demo',
      ],
    },
  },
})
```

## server.fs.deny {#server-fs-deny}

- **النوع:** `string[]`
- **الافتراضي:** `['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**']`

قائمة حظر للملفات الحساسة يمنع Vite تقديمها من الـ dev server. وأولويتها أعلى من [`server.fs.allow`](#server-fs-allow). وتُدعم [أنماط picomatch](https://github.com/micromatch/picomatch#globbing-features).

وضبط هذا الخيار يستبدل القائمة الافتراضية بالكامل. لذا أضف إلى قائمتك المخصصة أي أنماط (pattern) افتراضية تريد الإبقاء عليها.

::: tip ملاحظة

لا تنطبق قائمة الحظر هذه على [مجلد public](/guide/assets.md#the-public-directory). فجميع الملفات في مجلد public تُقدَّم دون أي تصفية، لأنها تُنسخ مباشرةً إلى مجلد الناتج أثناء البناء.

:::

::: tip ملاحظة

يُطبَّق مرشّح الحظر على معرّف (id) الـ module وعلى المعرّف بعد حذف معاملات (parameter) الـ query منه. ولأن الـ plugin يستطيع قراءة أي ملف داخل الـ hook المسمّى `load` (بما في ذلك عمل resolve للروابط الرمزية (symlink) المؤدية إلى مسارات محظورة)، فلا يستطيع Vite ضمان أن الملف المحظور لا يمكن الوصول إليه عبر مسار بديل. وإذا كان لديك مسار بديل، فأضفه إلى قائمة الحظر أيضًا.

:::

## server.origin {#server-origin}

- **النوع:** `string`

يحدّد الـ origin الخاص بعناوين URL للـ assets المولّدة أثناء التطوير.

```js
export default defineConfig({
  server: {
    origin: 'http://127.0.0.1:8080',
  },
})
```

## server.sourcemapIgnoreList {#server-sourcemapignorelist}

- **النوع:** `false | (sourcePath: string, sourcemapPath: string) => boolean`
- **الافتراضي:** `(sourcePath) => /(?:^|[\\/])node_modules(?:[\\/]|$)/.test(sourcePath)`

يحدّد ما إذا كانت الملفات المصدرية تُتجاهل في الـ sourcemap الخاص بالخادم (server)، ويُستخدم لملء الحقل `ignoreList` في الـ source map (كان يُعرف سابقًا باسم [الـ extension المسمّى `x_google_ignoreList` للـ source map](https://developer.chrome.com/articles/x-google-ignore-list/)).

الخيار `server.sourcemapIgnoreList` هو المكافئ للخيار [`build.rolldownOptions.output.sourcemapIgnoreList`](https://rolldown.rs/reference/OutputOptions.sourcemapIgnoreList) في الـ dev server. والفرق بين الخيارين أن الدالة (function) في Rolldown تُستدعى بمسار نسبي للمعامل `sourcePath`، أما `server.sourcemapIgnoreList` فتُستدعى بمسار مطلق. وأثناء التطوير تقع الخريطة والمصدر في المجلد نفسه لدى معظم الـ modules، فيكون المسار النسبي لـ `sourcePath` هو اسم الملف نفسه. وفي هذه الحالات يكون المسار المطلق أنسب للاستخدام.

وافتراضيًا يستثني كل مسار يحتوي على `node_modules` بوصفه جزءًا من المسار. ويمكنك تمرير `false` لتعطيل هذا السلوك، أو، للتحكم الكامل، دالة تأخذ مسار المصدر ومسار الـ sourcemap وتُرجع ما إذا كان يجب تجاهل مسار المصدر.

```js
export default defineConfig({
  server: {
    // This is the default value, and will add all files that have
    // node_modules as a path segment to the ignore list.
    sourcemapIgnoreList(sourcePath, sourcemapPath) {
      return /(?:^|[\\/])node_modules(?:[\\/]|$)/.test(sourcePath)
    },
  },
})
```

::: tip ملاحظة
يجب ضبط [`server.sourcemapIgnoreList`](#server-sourcemapignorelist) و[`build.rolldownOptions.output.sourcemapIgnoreList`](https://rolldown.rs/reference/OutputOptions.sourcemapIgnoreList) كلٌّ على حدة. فـ `server.sourcemapIgnoreList` إعداد خاص بالخادم فقط، ولا يأخذ قيمته الافتراضية من خيارات Rolldown المعرَّفة.
:::
