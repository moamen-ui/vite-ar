# سطر الأوامر (CLI) {#command-line-interface}

## أقفال العمليات {#process-locks}

تنشئ الأوامر `vite` و`vite build` و`vite preview` ملفات قفل (lock) في المجلد الفرعي `lock` داخل [`cacheDir`](/config/shared-options#cachedir). وإذا كان القفل يخص عملية أخرى قيد التشغيل بالأمر نفسه، وجذر المشروع نفسه، وملف الإعدادات نفسه، والوضع نفسه، يتوقف Vite. ولتشغيل نسخة (instance) أخرى، مرّر `--bypass-lock`.

## الـ dev server {#dev-server}

### `vite` {#vite}

يشغّل الـ dev server الخاص بـ Vite في المجلد الحالي. والأمران `vite dev` و`vite serve` هما alias للأمر `vite`.

#### الاستخدام {#usage}

```bash
vite [root]
```

#### الخيارات {#options}

| الخيارات | |
| --- | --- |
| `--host [host]` | حدّد اسم المضيف (`string`) |
| `--port <port>` | حدّد المنفذ (`number`) |
| `--open [path]` | افتح المتصفح عند التشغيل (`boolean \| string`) |
| `--cors` | فعّل CORS (`boolean`) |
| `--strictPort` | أنهِ التشغيل إذا كان المنفذ المحدد مستخدمًا بالفعل (`boolean`) |
| `--force` | أجبر الـ optimizer على تجاهل الـ cache وإعادة عمل bundle (`boolean`) |
| `--experimentalBundle` | استخدم وضع الـ full bundle التجريبي (experimental) (وهو تجريبي إلى حد بعيد) (`boolean`) |
| `--bypass-lock` | اسمح بالتشغيل إلى جانب عملية Vite أخرى لهذا المشروع (`boolean`) |
| `-c, --config <file>` | استخدم ملف الإعدادات المحدد (`string`) |
| `--base <path>` | المسار الأساسي العام (الافتراضي: `/`) (`string`) |
| `-l, --logLevel <level>` | info \| warn \| error \| silent (`string`) |
| `--clearScreen` | اسمح بمسح الشاشة عند تسجيل الرسائل أو عطّله (`boolean`) |
| `--configLoader <loader>` | استخدم `bundle` لعمل bundle لملف الإعدادات باستخدام Rolldown، أو `native` لتحميله باستخدام بيئة التشغيل (runtime) native (الافتراضي: `bundle`) |
| `--profile [name]` | شغّل الـ inspector المدمج في Node.js واكتب ملف التحليل في `<name>.cpuprofile` (راجع [عنق الزجاجة في الأداء](/guide/troubleshooting#performance-bottlenecks)) (`boolean \| string`) |
| `-d, --debug [feat]` | اعرض سجلات تصحيح الأخطاء (`string \| boolean`) |
| `-f, --filter <filter>` | صفِّ سجلات تصحيح الأخطاء (`string`) |
| `-m, --mode <mode>` | حدّد وضع البيئة (`string`) |
| `-h, --help` | اعرض خيارات الـ CLI المتاحة |
| `-v, --version` | اعرض رقم الإصدار |

## البناء {#build}

### `vite build` {#vite-build}

يبني المشروع للإنتاج.

#### الاستخدام {#usage-1}

```bash
vite build [root]
```

#### الخيارات {#options-1}

| الخيارات | |
| --- | --- |
| `--target <target>` | الـ target للـ transpilation (الافتراضي: `"baseline-widely-available"`) (`string`) |
| `--outDir <dir>` | مجلد الإخراج (الافتراضي: `dist`) (`string`) |
| `--assetsDir <dir>` | المجلد داخل outDir الذي توضع فيه الـ assets (الافتراضي: `"assets"`) (`string`) |
| `--assetsInlineLimit <number>` | الحد الأقصى بالبايت لتضمين الـ assets الثابتة (static) بصيغة base64 (الافتراضي: `4096`) (`number`) |
| `--ssr [entry]` | ابنِ الـ entry المحدد للـ SSR (`string`) |
| `--sourcemap [output]` | أصدِر الـ source maps للبناء (الافتراضي: `false`) (`boolean \| "inline" \| "hidden"`) |
| `--minify [minifier]` | فعّل الـ minification أو عطّلها، أو حدّد الـ minifier المستخدم (الافتراضي: `"oxc"`) (`boolean \| "oxc" \| "terser" \| "esbuild"`) |
| `--manifest [name]` | أصدِر ملف manifest للبناء بصيغة JSON (`boolean \| string`) |
| `--ssrManifest [name]` | أصدِر ملف manifest للـ SSR بصيغة JSON (`boolean \| string`) |
| `--emptyOutDir` | أفرغ outDir إجباريًا عندما يكون خارج الجذر (`boolean`) |
| `-w, --watch` | أعد البناء عند تغيّر الـ modules على القرص (`boolean`) |
| `--bypass-lock` | اسمح بالتشغيل إلى جانب عملية Vite أخرى لهذا المشروع (`boolean`) |
| `-c, --config <file>` | استخدم ملف الإعدادات المحدد (`string`) |
| `--base <path>` | المسار الأساسي العام (الافتراضي: `/`) (`string`) |
| `-l, --logLevel <level>` | info \| warn \| error \| silent (`string`) |
| `--clearScreen` | اسمح بمسح الشاشة عند تسجيل الرسائل أو عطّله (`boolean`) |
| `--configLoader <loader>` | استخدم `bundle` لعمل bundle لملف الإعدادات باستخدام Rolldown، أو `native` لتحميله باستخدام بيئة التشغيل (runtime) native (الافتراضي: `bundle`) |
| `--profile [name]` | شغّل الـ inspector المدمج في Node.js واكتب ملف التحليل في `<name>.cpuprofile` (راجع [عنق الزجاجة في الأداء](/guide/troubleshooting#performance-bottlenecks)) (`boolean \| string`) |
| `-d, --debug [feat]` | اعرض سجلات تصحيح الأخطاء (`string \| boolean`) |
| `-f, --filter <filter>` | صفِّ سجلات تصحيح الأخطاء (`string`) |
| `-m, --mode <mode>` | حدّد وضع البيئة (`string`) |
| `-h, --help` | اعرض خيارات الـ CLI المتاحة |
| `--app` | ابنِ جميع البيئات، مثل `builder: {}` (`boolean`، تجريبي (experimental)) |

## أخرى {#others}

### `vite optimize` {#vite-optimize}

يعمل pre-bundle للـ dependencies.

**مهمل (deprecated)**: تجري عملية الـ pre-bundling تلقائيًا ولا حاجة إلى استدعاء هذا الأمر.

#### الاستخدام {#usage-2}

```bash
vite optimize [root]
```

#### الخيارات {#options-2}

| الخيارات | |
| --- | --- |
| `--force` | أجبر الـ optimizer على تجاهل الـ cache وإعادة عمل bundle (`boolean`) |
| `-c, --config <file>` | استخدم ملف الإعدادات المحدد (`string`) |
| `--base <path>` | المسار الأساسي العام (الافتراضي: `/`) (`string`) |
| `-l, --logLevel <level>` | info \| warn \| error \| silent (`string`) |
| `--clearScreen` | اسمح بمسح الشاشة عند تسجيل الرسائل أو عطّله (`boolean`) |
| `--configLoader <loader>` | استخدم `bundle` لعمل bundle لملف الإعدادات باستخدام Rolldown، أو `native` لتحميله باستخدام بيئة التشغيل (runtime) native (الافتراضي: `bundle`) |
| `-d, --debug [feat]` | اعرض سجلات تصحيح الأخطاء (`string \| boolean`) |
| `-f, --filter <filter>` | صفِّ سجلات تصحيح الأخطاء (`string`) |
| `-m, --mode <mode>` | حدّد وضع البيئة (`string`) |
| `-h, --help` | اعرض خيارات الـ CLI المتاحة |

### `vite preview` {#vite-preview}

يعاين بناء الإنتاج محليًا. لا تستخدمه كخادم إنتاج (server)، فهو غير مصمم لذلك.

يشغّل هذا الأمر خادمًا في مجلد البناء (`dist` افتراضيًا). شغّل `vite build` قبله للتأكد من أن مجلد البناء محدّث. وبحسب [`appType`](/config/shared-options#apptype) المضبوط في المشروع، يستخدم الأمر بعض الـ middleware.

#### الاستخدام {#usage-3}

```bash
vite preview [root]
```

#### الخيارات {#options-3}

| الخيارات | |
| --- | --- |
| `--host [host]` | حدّد اسم المضيف (`string`) |
| `--port <port>` | حدّد المنفذ (`number`) |
| `--strictPort` | أنهِ التشغيل إذا كان المنفذ المحدد مستخدمًا بالفعل (`boolean`) |
| `--open [path]` | افتح المتصفح عند التشغيل (`boolean \| string`) |
| `--outDir <dir>` | مجلد الإخراج (الافتراضي: `dist`) (`string`) |
| `--bypass-lock` | اسمح بالتشغيل إلى جانب عملية Vite أخرى لهذا المشروع (`boolean`) |
| `-c, --config <file>` | استخدم ملف الإعدادات المحدد (`string`) |
| `--base <path>` | المسار الأساسي العام (الافتراضي: `/`) (`string`) |
| `-l, --logLevel <level>` | info \| warn \| error \| silent (`string`) |
| `--clearScreen` | اسمح بمسح الشاشة عند تسجيل الرسائل أو عطّله (`boolean`) |
| `--configLoader <loader>` | استخدم `bundle` لعمل bundle لملف الإعدادات باستخدام Rolldown، أو `native` لتحميله باستخدام بيئة التشغيل (runtime) native (الافتراضي: `bundle`) |
| `-d, --debug [feat]` | اعرض سجلات تصحيح الأخطاء (`string \| boolean`) |
| `-f, --filter <filter>` | صفِّ سجلات تصحيح الأخطاء (`string`) |
| `-m, --mode <mode>` | حدّد وضع البيئة (`string`) |
| `-h, --help` | اعرض خيارات الـ CLI المتاحة |
