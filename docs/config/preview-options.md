# خيارات المعاينة {#preview-options}

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على المعاينة فقط.

## preview.host {#preview-host}

- **النوع:** `string | boolean`
- **الافتراضي:** [`server.host`](./server-options#server-host)

حدّد عناوين IP التي يستمع إليها الخادم (server).
اضبط القيمة على `0.0.0.0` أو `true` ليستمع على جميع العناوين، بما فيها عناوين الشبكة المحلية (LAN) والعناوين العامة.

يمكن ضبط هذا الخيار من سطر الأوامر باستخدام `--host 0.0.0.0` أو `--host`.

::: tip ملاحظة

في بعض الحالات قد تردّ خوادم أخرى بدلًا من Vite.
لمزيد من التفاصيل، انظر [`server.host`](./server-options#server-host).

:::

## preview.allowedHosts {#preview-allowedhosts}

- **النوع:** `string[] | true`
- **الافتراضي:** [`server.allowedHosts`](./server-options#server-allowedhosts)

أسماء المضيفين (hostnames) التي يُسمح لـ Vite بالردّ عليها.

لمزيد من التفاصيل، انظر [`server.allowedHosts`](./server-options#server-allowedhosts).

## preview.port {#preview-port}

- **النوع:** `number`
- **الافتراضي:** `4173`

حدّد منفذ الخادم (server). لاحظ أنه إذا كان المنفذ مستخدمًا بالفعل، فسيجرّب Vite المنفذ التالي المتاح تلقائيًا، ولذلك قد لا يكون هذا هو المنفذ الذي يستمع عليه الخادم فعليًا.

**مثال:**

```js
export default defineConfig({
  server: {
    port: 3030,
  },
  preview: {
    port: 8080,
  },
})
```

## preview.strictPort {#preview-strictport}

- **النوع:** `boolean`
- **الافتراضي:** [`server.strictPort`](./server-options#server-strictport)

اضبط القيمة على `true` ليتوقف التشغيل إذا كان المنفذ مستخدمًا بالفعل، بدلًا من تجربة المنفذ التالي المتاح تلقائيًا.

## preview.https {#preview-https}

- **النوع:** `https.ServerOptions`
- **الافتراضي:** [`server.https`](./server-options#server-https)

يفعّل TLS مع HTTP/2.

لمزيد من التفاصيل، انظر [`server.https`](./server-options#server-https).

## preview.open {#preview-open}

- **النوع:** `boolean | string`
- **الافتراضي:** [`server.open`](./server-options#server-open)

يفتح التطبيق في المتصفح تلقائيًا عند تشغيل الخادم (server). وإذا كانت القيمة سلسلة نصية (string) فتُستخدم مسارًا (pathname) للـ URL. وإذا أردت فتح الخادم في متصفح معيّن تفضّله، فيمكنك ضبط متغير البيئة (environment variable) `process.env.BROWSER` (مثل `firefox`). ويمكنك أيضًا ضبط `process.env.BROWSER_ARGS` لتمرير وسائط (argument) إضافية (مثل `--incognito`).

والمتغيران `BROWSER` و`BROWSER_ARGS` خاصان أيضًا، ويمكنك ضبطهما في ملف `.env` لإعداد هذا السلوك. لمزيد من التفاصيل، انظر [الـ package المسمّى `open`](https://github.com/sindresorhus/open#app).

## preview.proxy {#preview-proxy}

- **النوع:** `Record<string, string | ProxyOptions>`
- **الافتراضي:** [`server.proxy`](./server-options#server-proxy)

يضبط قواعد proxy مخصصة للـ preview server. ويتوقع كائنًا (object) من أزواج `{ key: options }`. وإذا بدأ المفتاح (key) بالرمز `^` فسيُفسَّر على أنه `RegExp`. ويمكن استخدام الخيار `configure` للوصول إلى نسخة (instance) الـ proxy.

يستخدم [`http-proxy-3`](https://github.com/sagemathinc/http-proxy-3). وتجد الخيارات الكاملة [هنا](https://github.com/sagemathinc/http-proxy-3#options).

## preview.cors {#preview-cors}

- **النوع:** `boolean | CorsOptions`
- **الافتراضي:** [`server.cors`](./server-options#server-cors)

يضبط CORS للـ preview server.

لمزيد من التفاصيل، انظر [`server.cors`](./server-options#server-cors).

## preview.headers {#preview-headers}

- **النوع:** `OutgoingHttpHeaders`
- **الافتراضي:** [`server.headers`](./server-options#server-headers)

حدّد الـ headers الخاصة باستجابة (response) الخادم (server).
