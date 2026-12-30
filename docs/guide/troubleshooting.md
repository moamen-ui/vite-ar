# استكشاف الأخطاء وإصلاحها {#troubleshooting}

انظر أيضًا [دليل استكشاف الأخطاء في Rollup](https://rollupjs.org/troubleshooting/) لمزيد من المعلومات.

وإذا لم تنفع الاقتراحات الواردة هنا، فجرّب طرح أسئلتك في [GitHub Discussions](https://github.com/vitejs/vite/discussions) أو في القناة `#help` على [Vite Land Discord](https://chat.vite.dev).

## سطر الأوامر (CLI) {#cli}

### `Error: Cannot find module 'C:\foo\bar&baz\vite\bin\vite.js'` {#error-cannot-find-module-c-foo-bar-baz-vite-bin-vite-js}

قد يحتوي مسار مجلد مشروعك على الرمز `&`، وهو لا يعمل مع `npm` على Windows ([npm/cmd-shim#45](https://github.com/npm/cmd-shim/issues/45)).

وعليك أحد أمرين:

- التحويل إلى package manager آخر (مثل `pnpm` أو `yarn`)
- حذف الرمز `&` من مسار مشروعك

## الإعدادات {#config}

### هذا الـ package يدعم ESM فقط {#this-package-is-esm-only}

عند استيراد package يدعم ESM فقط باستخدام `require`، يظهر الخطأ التالي.

> Failed to resolve "foo". This package is ESM only but it was tried to load by `require`.

> Error [ERR_REQUIRE_ESM]: require() of ES Module /path/to/dependency.js from /path/to/vite.config.js not supported.
> Instead change the require of index.js in /path/to/vite.config.js to a dynamic import() which is available in all CommonJS modules.

في Node.js الإصدار 22 وما قبله، لا يمكن افتراضيًا تحميل ملفات ESM باستخدام [`require`](https://nodejs.org/docs/latest-v22.x/api/esm.html#require).

وقد يعمل ذلك باستخدام [`--experimental-require-module`](https://nodejs.org/docs/latest-v22.x/api/modules.html#loading-ecmascript-modules-using-require)، أو مع Node.js بعد الإصدار 22، أو في بيئات تشغيل (runtime) أخرى. ومع ذلك، ما زلنا نوصي بتحويل ملف الإعدادات إلى ESM بإحدى الطريقتين التاليتين:

- إضافة `"type": "module"` إلى أقرب ملف `package.json`
- إعادة تسمية `vite.config.js`/`vite.config.ts` إلى `vite.config.mjs`/`vite.config.mts`

## الـ dev server {#dev-server}

### تظل الطلبات معلّقة إلى الأبد {#requests-are-stalled-forever}

إذا كنت تستخدم Linux، فقد يكون سبب المشكلة حدود الـ file descriptors وحدود inotify. ولأن Vite لا يعمل bundle لمعظم الملفات، فقد يطلب المتصفح ملفات كثيرة تحتاج إلى عدد كبير من الـ file descriptors، فيتجاوز الحد.

ولحل ذلك:

- ارفع حد الـ file descriptors باستخدام `ulimit`

  ```shell
  # Check current limit
  $ ulimit -Sn
  # Change limit (temporary)
  $ ulimit -Sn 10000 # You might need to change the hard limit too
  # Restart your browser
  ```

- ارفع الحدود التالية المتعلقة بـ inotify باستخدام `sysctl`

  ```shell
  # Check current limits
  $ sysctl fs.inotify
  # Change limits (temporary)
  $ sudo sysctl fs.inotify.max_queued_events=16384
  $ sudo sysctl fs.inotify.max_user_instances=8192
  $ sudo sysctl fs.inotify.max_user_watches=524288
  ```

وإذا لم تنفع الخطوات أعلاه، فجرّب إضافة `DefaultLimitNOFILE=65536` إعدادًا فعّالًا لا تسبقه علامة التعليق في الملفين التاليين:

- /etc/systemd/system.conf
- /etc/systemd/user.conf

وفي Ubuntu Linux، قد تحتاج إلى إضافة السطر `* - nofile 65536` إلى الملف `/etc/security/limits.conf` بدلًا من تعديل ملفات إعدادات systemd.

لاحظ أن هذه الإعدادات دائمة، لكن **إعادة التشغيل مطلوبة**.

وبدلًا من ذلك، إذا كان الخادم (server) يعمل داخل devcontainer في VS Code، فقد تبدو الطلبات (request) معلّقة. ولإصلاح ذلك، انظر
[الـ Dev Containers وتمرير المنافذ في VS Code](#dev-containers-vs-code-port-forwarding).

### ينهار Vite مع الخطأ ENOSPC {#vite-crashes-with-enospc-error}

إذا ظهر لك خطأ كهذا على Linux:

> Error: ENOSPC: System limit for number of file watchers reached

فهذا يحدث عندما يحتوي مجلد مشروعك على عدد كبير جدًا من الملفات (مثل صور أو assets كثيرة) فتتجاوز حد الـ file watchers في النظام. ويبلغ الحد الافتراضي في Linux نحو 8,192-10,000 من الـ file watchers.

ولحل ذلك، يمكنك:

- رفع حد الـ file watchers في النظام:

  ```shell
  # Check current limit
  $ cat /proc/sys/fs/inotify/max_user_watches
  # Increase limit (temporary)
  $ sudo sysctl fs.inotify.max_user_watches=524288
  # Make it permanent - add to /etc/sysctl.conf (or edit if it already exists)
  $ echo "fs.inotify.max_user_watches=524288" | sudo tee -a /etc/sysctl.conf
  $ sudo sysctl -p
  ```

- استبعاد المجلدات التي تحتوي على ملفات كثيرة من المراقبة باستخدام [`server.watch.ignored`](/config/server-options#server-watch)
- استخدام الـ polling بدلًا من أحداث (event) نظام الملفات عبر [`server.watch.usePolling`](/config/server-options#server-watch). لاحظ أن الـ polling يستهلك موارد أكثر من المعالج (CPU)

### توقف تحميل طلبات الشبكة {#network-requests-stop-loading}

عند استخدام شهادة SSL موقَّعة ذاتيًا، يتجاهل Chrome كل توجيهات (directive) الـ caching ويعيد تحميل المحتوى. ويعتمد Vite على هذه التوجيهات.

ولحل المشكلة استخدم شهادة SSL موثوقة.

انظر: [مشكلة Chrome](https://bugs.chromium.org/p/chromium/issues/detail?id=110649#c8)

#### macOS {#macos}

يمكنك تثبيت شهادة موثوقة عبر سطر الأوامر باستخدام هذا الأمر:

```
security add-trusted-cert -d -r trustRoot -k ~/Library/Keychains/login.keychain-db your-cert.cer
```

أو باستيرادها إلى تطبيق Keychain Access وتغيير الثقة بشهادتك إلى "Always Trust".

### الخطأ 431 Request Header Fields Too Large {#_431-request-header-fields-too-large}

عندما يستقبل الخادم أو خادم الـ WebSocket header كبيرًا في HTTP، يُسقَط الطلب ويظهر التحذير التالي.

> Server responded with status code 431. See https://vite.dev/guide/troubleshooting.html#_431-request-header-fields-too-large.

والسبب أن Node.js يحدّ من حجم الـ header في الطلب للتخفيف من [CVE-2018-12121](https://www.cve.org/CVERecord?id=CVE-2018-12121).

ولتجنب ذلك، حاول تقليل حجم الـ header في طلبك. فمثلًا، إذا كان الـ cookie طويلًا فاحذفه. أو يمكنك استخدام [`--max-http-header-size`](https://nodejs.org/api/cli.html#--max-http-header-sizesize) لتغيير الحد الأقصى لحجم الـ header.

### الـ Dev Containers وتمرير المنافذ في VS Code {#dev-containers-vs-code-port-forwarding}

إذا كنت تستخدم Dev Container أو ميزة تمرير المنافذ (port forwarding) في VS Code، فقد تحتاج إلى تعيين الخيار [`server.host`](/config/server-options.md#server-host) إلى `127.0.0.1` في ملف الإعدادات حتى تعمل.

والسبب أن [ميزة تمرير المنافذ في VS Code لا تدعم IPv6](https://github.com/microsoft/vscode-remote-release/issues/7029).

لمزيد من التفاصيل، انظر [#16522](https://github.com/vitejs/vite/issues/16522).

### خطأ العملية غير الصالحة عند مراقبة الملفات {#illegal-operation-error-when-watching-files}

إذا كان الملف أو المجلد موجودًا على نظام ملفات لا يدعم أحداث (event) نظام الملفات، فقد يتعذر على Vite مراقبته.

ومن الأخطاء التي قد تواجهها:

```
Error: EISDIR: illegal operation on a directory, watch 'C:/Users/me/project/vite.config.js'
```

ويمكن أن يحدث هذا مثلًا مع المجلد المشترك في VirtualBox.

ولحل ذلك، يمكنك تفعيل [`server.watch.usePolling`](/config/server-options#server-watch). لاحظ أن [`usePolling` يؤدي إلى استهلاك مرتفع للمعالج (CPU)](https://github.com/paulmillr/chokidar/tree/3.6.0#performance).

## الـ HMR {#hmr}

### يكتشف Vite تغيّر ملف لكن الـ HMR لا يعمل {#vite-detects-a-file-change-but-the-hmr-is-not-working}

ربما تستورد ملفًا بحالة أحرف مختلفة. فمثلًا، إذا كان الملف `src/foo.js` موجودًا ويحتوي `src/bar.js` على:

```js
import './Foo.js' // should be './foo.js'
```

مشكلة ذات صلة: [#964](https://github.com/vitejs/vite/issues/964)

### لا يكتشف Vite تغيّر الملف {#vite-does-not-detect-a-file-change}

إذا كنت تشغّل Vite مع WSL2، فلا يستطيع Vite مراقبة تغيّرات الملفات في بعض الحالات. انظر [الخيار `server.watch`](/config/server-options.md#server-watch).

### تحدث إعادة تحميل كاملة بدلًا من الـ HMR {#a-full-reload-happens-instead-of-hmr}

إذا لم يعالج Vite أو أحد الـ plugins الـ HMR، فستحدث إعادة تحميل الصفحة كاملة، لأنها الطريقة الوحيدة لتحديث الحالة (state).

وإذا عولج الـ HMR لكن ضمن circular dependency، فستحدث أيضًا إعادة تحميل الصفحة كاملة لاستعادة ترتيب التنفيذ. ولحل ذلك، حاول كسر هذه الحلقة. ويمكنك تشغيل `vite --debug hmr` لتسجيل مسار الـ circular dependency إذا كان تغيّر ملف هو ما تسبب فيها.

## البناء {#build}

### الملف الناتج عن البناء لا يعمل بسبب خطأ CORS {#built-file-does-not-work-because-of-cors-error}

إذا فُتح ملف HTML الناتج عبر بروتوكول `file`، فلن تعمل السكربتات وسيظهر الخطأ التالي.

> Access to script at 'file:///foo/bar.js' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: http, data, isolated-app, chrome-extension, chrome, https, chrome-untrusted.

> Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource at file:///foo/bar.js. (Reason: CORS request not http).

انظر [Reason: CORS request not HTTP - HTTP | MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHttp) لمعرفة المزيد عن سبب حدوث ذلك.

وعليك الوصول إلى الملف عبر بروتوكول `http`. وأسهل طريقة لذلك هي تشغيل `npx vite preview`.

### خطأ عدم وجود الملف أو المجلد بسبب حساسية حالة الأحرف {#no-such-file-or-directory-error-due-to-case-sensitivity}

إذا واجهت أخطاء مثل `ENOENT: no such file or directory` أو `Module not found`، فغالبًا يعني ذلك أن مشروعك طُوّر على نظام ملفات لا يراعي حالة الأحرف (Windows / macOS) لكنه بُني على نظام يراعيها (Linux). تأكد من أن حالة الأحرف في الـ imports صحيحة.

### الخطأ `Failed to fetch dynamically imported module` {#failed-to-fetch-dynamically-imported-module-error}

> TypeError: Failed to fetch dynamically imported module

يحدث هذا الخطأ في عدة حالات:

- عدم تطابق الإصدارات (version skew)
- ظروف الشبكة السيئة
- الـ extensions في المتصفح التي تحجب الطلبات

#### عدم تطابق الإصدارات {#version-skew}

عندما تنشر إصدارًا جديدًا من تطبيقك، يظل ملف HTML وملفات JS تشير إلى أسماء chunks قديمة حُذفت في النشر الجديد. ويحدث هذا عندما:

1. يحتفظ المستخدمون بنسخة قديمة من تطبيقك في الـ cache داخل متصفحاتهم
2. تنشر إصدارًا جديدًا بأسماء chunks مختلفة (بسبب تغيّر الشيفرة)
3. يحاول ملف HTML المخزَّن في الـ cache تحميل chunks لم تعد موجودة

وإذا كنت تستخدم إطار عمل (framework)، فارجع أولًا إلى توثيقه، فقد يوفّر حلًا مدمجًا لهذه المشكلة.

ولحل ذلك، يمكنك:

- **الإبقاء على الـ chunks القديمة مؤقتًا**: فكّر في الاحتفاظ بالـ chunks الخاصة بالنشر السابق مدة من الزمن ليتمكن المستخدمون الذين لديهم نسخة في الـ cache من الانتقال بسلاسة.
- **استخدام service worker**: نفّذ service worker يجلب كل الـ assets مسبقًا (prefetch) ويحفظها في الـ cache.
- **عمل prefetch للـ chunks الديناميكية (dynamic)**: لاحظ أن هذا لا يفيد إذا كان المتصفح يحفظ ملف HTML في الـ cache بسبب الـ headers من نوع `Cache-Control`.
- **تنفيذ بديل احتياطي (fallback) سلس**: نفّذ معالجة للأخطاء في الـ dynamic imports تعيد تحميل الصفحة عند فقدان الـ chunks. انظر [معالجة أخطاء التحميل](./build.md#load-error-handling) لمزيد من التفاصيل.

#### ظروف الشبكة السيئة {#poor-network-conditions}

قد يحدث هذا الخطأ في ظروف الشبكة غير المستقرة، مثلًا عندما يفشل الطلب بسبب أخطاء في الشبكة أو توقف الخادم.

لا تحفظ المتصفحات التي تدعم [إعادة محاولة تحميل الـ modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import#browser_compatibility) أخطاء الشبكة وأخطاء HTTP في خريطة الـ modules. وفي هذه المتصفحات يمكن لتطبيقك أو لإطار العمل (framework) إعادة محاولة الـ dynamic import الأصلي. أما المتصفحات الأقدم فتحفظ الفشل في الـ cache، ولذلك تبقى إعادة تحميل الصفحة هي البديل الاحتياطي (fallback).

كما أن إعادة المحاولة لا تعالج [عدم تطابق الإصدارات](#version-skew) عندما يُحذف chunk نهائيًا بسبب عملية نشر.

#### الـ extensions في المتصفح التي تحجب الطلبات {#browser-extensions-blocking-requests}

قد يحدث الخطأ أيضًا إذا كانت الـ extensions في المتصفح (مثل مانعات الإعلانات) تحجب ذلك الطلب.

وقد يمكن تجاوز ذلك باختيار اسم مختلف للـ chunk عبر [`build.rolldownOptions.output.chunkFileNames`](../config/build-options.md#build-rolldownoptions)، لأن هذه الـ extensions تحجب الطلبات غالبًا بحسب أسماء الملفات (مثل الأسماء التي تحتوي على `ad` أو `track`).

## الـ dependencies المحسَّنة {#optimized-dependencies}

### تقادم الـ dependencies بعد الـ pre-bundling عند الربط بـ package محلي {#outdated-pre-bundled-deps-when-linking-to-a-local-package}

يعتمد مفتاح الـ hash المستخدم لإبطال الـ dependencies المحسَّنة على محتوى الـ lockfile، وعلى الـ patches المطبّقة على الـ dependencies، وعلى الخيارات في ملف إعدادات Vite التي تؤثر في الـ bundling الخاص بالـ node modules. وهذا يعني أن Vite يكتشف متى تُستبدل dependency باستخدام ميزة مثل [npm overrides](https://docs.npmjs.com/cli/v9/configuring-npm/package-json#overrides)، ويعيد عمل bundle للـ dependencies عند تشغيل الخادم في المرة التالية. أما عند استخدام ميزة مثل [npm link](https://docs.npmjs.com/cli/v9/commands/npm-link) فلا يبطل Vite الـ dependencies. وفي حال ربطت dependency أو ألغيت ربطها، فعليك فرض إعادة التحسين عند تشغيل الخادم في المرة التالية باستخدام `vite --force`. ونوصي باستخدام الـ overrides بدلًا من ذلك، فهي مدعومة الآن في كل package manager (انظر أيضًا [pnpm overrides](https://pnpm.io/settings#overrides) و[yarn resolutions](https://yarnpkg.com/configuration/manifest/#resolutions)).

## اختناقات الأداء {#performance-bottlenecks}

إذا واجهت عنق الزجاجة (bottleneck) في أداء التطبيق يؤدي إلى بطء التحميل، فيمكنك تشغيل Node.js inspector المدمج مع الـ dev server أو عند بناء التطبيق لإنشاء CPU profile:

::: code-group

```bash [dev server]
vite --profile --open
```

```bash [build]
vite build --profile
```

:::

::: tip الـ dev server في Vite
بعد فتح التطبيق في المتصفح، انتظر حتى يكتمل تحميله ثم ارجع إلى الطرفية واضغط المفتاح `p` (لإيقاف Node.js inspector) ثم اضغط المفتاح `q` لإيقاف الـ dev server.
:::

يولّد Node.js inspector الملف `vite-profile.cpuprofile` في المجلد الجذر. ويمكنك تمرير `--profile <name>` (أو `--profile=<name>`) ليُكتب `<name>.cpuprofile` بدلًا منه. افتح https://www.speedscope.app/ وارفع الـ CPU profile باستخدام الزر `BROWSE` لفحص النتيجة.

ويمكنك تثبيت [vite-plugin-inspect](https://github.com/antfu/vite-plugin-inspect)، وهو يتيح لك فحص الحالة (state) الوسيطة للـ plugins في Vite، ويساعدك كذلك في تحديد الـ plugins أو الـ middlewares التي تشكّل عنق الزجاجة في تطبيقاتك. ويعمل هذا الـ plugin في وضعي التطوير والبناء. راجع ملف readme لمزيد من التفاصيل.

## أخرى {#others}

### تحذير externalize للـ module من أجل التوافق مع المتصفح {#module-externalized-for-browser-compatibility}

عندما تستخدم module من Node.js في المتصفح، يُصدر Vite التحذير التالي.

> Module "fs" has been externalized for browser compatibility. Cannot access "fs.readFile" in client code.

والسبب أن Vite لا يعمل polyfill للـ modules الخاصة بـ Node.js تلقائيًا.

ونوصي بتجنب الـ modules الخاصة بـ Node.js في شيفرة المتصفح لتقليل حجم الـ bundle، مع أنه يمكنك إضافة الـ polyfills يدويًا. وإذا كان الـ module مستوردًا من مكتبة تابعة لجهة خارجية (ومخصصة للاستخدام في المتصفح)، فيُنصح بالإبلاغ عن المشكلة لدى تلك المكتبة.

### حدوث Syntax Error أو Type Error {#syntax-error-type-error-happens}

لا يستطيع Vite معالجة الشيفرة التي لا تعمل إلا في الوضع غير الصارم (sloppy mode)، ولا يدعمها. والسبب أن Vite يستخدم ESM، وهو دائمًا [وضع صارم (strict mode)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode) داخل ESM.

فمثلًا، قد تظهر لك هذه الأخطاء.

> [ERROR] With statements cannot be used with the "esm" output format due to strict mode

> TypeError: Cannot create property 'foo' on boolean 'false'

وإذا كانت هذه الشيفرة مستخدمة داخل الـ dependencies، فيمكنك استخدام [`patch-package`](https://github.com/ds300/patch-package) (أو [`yarn patch`](https://yarnpkg.com/cli/patch) أو [`pnpm patch`](https://pnpm.io/cli/patch)) مخرجًا (escape hatch).

### الـ extensions في المتصفح {#browser-extensions}

قد تمنع بعض الـ extensions في المتصفح (مثل مانعات الإعلانات) عميل Vite من إرسال الطلبات إلى الـ dev server. وقد ترى في هذه الحالة شاشة بيضاء دون أي أخطاء مسجَّلة. وقد يظهر لك أيضًا الخطأ التالي:

> TypeError: Failed to fetch dynamically imported module

جرّب تعطيل الـ extensions إذا واجهت هذه المشكلة.

### الروابط بين الأقراص على Windows {#cross-drive-links-on-windows}

إذا وُجدت روابط بين أقراص مختلفة في مشروعك على Windows، فقد لا يعمل Vite.

ومن أمثلة الروابط بين الأقراص:

- قرص افتراضي مرتبط بمجلد عبر الأمر `subst`
- رابط رمزي (symlink) أو junction إلى قرص مختلف عبر الأمر `mklink` (مثل الـ cache العام لـ Yarn)

مشكلة ذات صلة: [#10802](https://github.com/vitejs/vite/issues/10802)

### الـ default import يُرجع كائنًا على غير المتوقع {#default-import-unexpectedly-returns-an-object}

يُرجع الـ default import الكائن `module.exports` للـ modules بصيغة CJS، بينما قد تتوقع أن يُرجع القيمة `module.exports.default`.

وقد يسبب هذا أخطاء مثل:

> Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: object.

> foo is not a function

لمزيد من التفاصيل عن هذه المشكلة، انظر توثيق Rolldown: [Ambiguous `default` import from CJS modules - Bundling CJS | Rolldown](https://rolldown.rs/in-depth/bundling-cjs#ambiguous-default-import-from-cjs-modules).

<script setup lang="ts">
// redirect old links with hash to old version docs
if (typeof window !== "undefined") {
  const hashForOldVersion = {
    'vite-cjs-node-api-deprecated': 6
  }

  const version = hashForOldVersion[location.hash.slice(1)]
  if (version) {
    // update the scheme and the port as well so that it works in local preview (it is http and 4173 locally)
    location.href = `https://v${version}.vite.dev` + location.pathname.replace('/vite-ar', '') + location.search + location.hash
  }
}
</script>
