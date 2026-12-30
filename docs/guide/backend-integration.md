# التكامل مع الـ backend {#backend-integration}

:::tip ملاحظة
إذا كنت تريد تقديم HTML عبر backend تقليدي (مثل Rails وLaravel) مع استخدام Vite لتقديم الـ assets، فاطّلع على التكاملات الجاهزة المدرجة في [Awesome Vite](https://github.com/vitejs/awesome-vite#integrations-with-backends).

وإذا احتجت إلى تكامل مخصص، فيمكنك اتباع الخطوات الواردة في هذا الدليل لضبطه يدويًا.
:::

1. في ملف إعدادات Vite، حدّد الـ entry وفعّل الـ manifest الخاص بالبناء:

   ```js twoslash [vite.config.js]
   import { defineConfig } from 'vite'
   // ---cut---
   export default defineConfig({
     // overwrite default .html entry
     input: '/path/to/main.js',
     server: {
       cors: {
         // the origin you will be accessing via browser
         origin: 'http://my-backend.example.com',
       },
     },
     build: {
       // generate .vite/manifest.json in outDir
       manifest: true,
     },
   })
   ```

   وإذا لم تعطّل [الـ module preload polyfill](/config/build-options.md#build-modulepreload)، فعليك أيضًا استيراد الـ polyfill في الـ entry الخاص بك

   ```js
   // add the beginning of your app entry
   import 'vite/modulepreload-polyfill'
   ```

2. للتطوير، احقن ما يلي في قالب HTML الخاص بخادمك (واستبدل `http://localhost:5173` بالـ URL المحلي الذي يعمل عليه Vite):

   ```html
   <!-- if development -->
   <script type="module" src="http://localhost:5173/@vite/client"></script>
   <script type="module" src="http://localhost:5173/main.js"></script>
   ```

   ولتقديم الـ assets بالشكل الصحيح، لديك خياران:
   - تأكد من ضبط الخادم ليعمل proxy لطلبات الـ assets الثابتة (static) إلى خادم Vite
   - اضبط [`server.origin`](/config/server-options.md#server-origin) حتى يعمل Vite resolve لعناوين URL الخاصة بالـ assets المولَّدة باستخدام عنوان URL لخادم الـ backend بدلًا من مسار نسبي (relative)

   وهذا ضروري كي تُحمَّل الـ assets، مثل الصور، تحميلًا صحيحًا.

   لاحظ أنك إذا كنت تستخدم React مع `@vitejs/plugin-react`، فعليك أيضًا إضافة ما يلي قبل السكربتات أعلاه، لأن الـ plugin لا يستطيع تعديل HTML الذي تقدّمه (واستبدل `http://localhost:5173` بالـ URL المحلي الذي يعمل عليه Vite):

   ```html
   <script type="module">
     import RefreshRuntime from 'http://localhost:5173/@react-refresh'
     RefreshRuntime.injectIntoGlobalHook(window)
     window.$RefreshReg$ = () => {}
     window.$RefreshSig$ = () => (type) => type
     window.__vite_plugin_react_preamble_installed__ = true
   </script>
   ```

3. للإنتاج، بعد تشغيل `vite build`، يُولَّد ملف `.vite/manifest.json` بجانب ملفات الـ assets الأخرى. ويبدو مثال على ملف الـ manifest على النحو التالي:

   ```json [.vite/manifest.json] style:max-height:400px
   {
     "_shared-B7PI925R.js": {
       "file": "assets/shared-B7PI925R.js",
       "name": "shared",
       "css": ["assets/shared-ChJ_j-JJ.css"]
     },
     "_shared-ChJ_j-JJ.css": {
       "file": "assets/shared-ChJ_j-JJ.css",
       "src": "_shared-ChJ_j-JJ.css"
     },
     "logo.svg": {
       "file": "assets/logo-BuPIv-2h.svg",
       "src": "logo.svg"
     },
     "baz.js": {
       "file": "assets/baz-B2H3sXNv.js",
       "name": "baz",
       "src": "baz.js",
       "isDynamicEntry": true
     },
     "views/bar.js": {
       "file": "assets/bar-gkvgaI9m.js",
       "name": "bar",
       "src": "views/bar.js",
       "isEntry": true,
       "imports": ["_shared-B7PI925R.js"],
       "dynamicImports": ["baz.js"]
     },
     "views/foo.js": {
       "file": "assets/foo-BRBmoGS9.js",
       "name": "foo",
       "src": "views/foo.js",
       "isEntry": true,
       "imports": ["_shared-B7PI925R.js"],
       "css": ["assets/foo-5UjPuW-k.css"]
     }
   }
   ```

   يربط الـ manifest الملفات المصدرية بنواتج بنائها وبالـ dependencies الخاصة بها:

   ```dot
   digraph manifest {
     rankdir=TB
     node [shape=box style="rounded,filled" fontname="Arial" fontsize=10 margin="0.2,0.1" fontcolor="${#3c3c43|#ffffff}" color="${#c2c2c4|#3c3f44}"]
     edge [color="${#67676c|#98989f}" fontname="Arial" fontsize=9 fontcolor="${#67676c|#98989f}"]
     bgcolor="transparent"

     foo [label="views/foo.js\n(entry)" fillcolor="${#e9eaff|#222541}"]
     bar [label="views/bar.js\n(entry)" fillcolor="${#e9eaff|#222541}"]
     shared [label="_shared-B7PI925R.js\n(common chunk)" fillcolor="${#f2ecfc|#2c273e}"]
     baz [label="baz.js\n(dynamic import)" fillcolor="${#fcf4dc|#38301a}"]
     foocss [label="foo.css" shape=ellipse fillcolor="${#fde4e8|#3a1d27}"]
     sharedcss [label="shared.css" shape=ellipse fillcolor="${#fde4e8|#3a1d27}"]
     logo [label="logo.svg\n(asset)" shape=ellipse fillcolor="${#def5ed|#15312d}"]

     foo -> shared [label="imports"]
     bar -> shared [label="imports"]
     bar -> baz [label="dynamicImports" style=dashed]
     foo -> foocss [label="css"]
     shared -> sharedcss [label="css"]
   }
   ```

   وللـ manifest بنية `Record<name, chunk>`، حيث يتبع كل chunk الواجهة (interface) `ManifestChunk`:

   ```ts style:max-height:400px
   interface ManifestChunk {
     /**
      * The input file name of this chunk / asset if known
      */
     src?: string
     /**
      * The output file name of this chunk / asset
      */
     file: string
     /**
      * The list of CSS files imported by this chunk
      */
     css?: string[]
     /**
      * The list of asset files imported by this chunk, excluding CSS files
      */
     assets?: string[]
     /**
      * Whether this chunk or asset is an entry point
      */
     isEntry?: boolean
     /**
      * The name of this chunk / asset if known
      */
     name?: string
     /**
      * Whether this chunk is a dynamic entry point
      *
      * This field is only present in JS chunks.
      */
     isDynamicEntry?: boolean
     /**
      * Whether this chunk belongs to a web worker bundle.
      */
     isWorker?: boolean
     /**
      * Whether this chunk is the entry point of a web worker bundle.
      */
     isWorkerEntry?: boolean
     /**
      * The list of statically imported chunks by this chunk
      *
      * The values are the keys of the manifest. This field is only present in JS chunks.
      */
     imports?: string[]
     /**
      * The list of dynamically imported chunks by this chunk
      *
      * The values are the keys of the manifest. This field is only present in JS chunks.
      */
     dynamicImports?: string[]
   }
   ```

   ويمثّل كل عنصر في الـ manifest أحد الأنواع التالية:
   - **الـ entry chunks**: تُولَّد من الملفات المحددة في [`build.rolldownOptions.input`](https://rolldown.rs/reference/InputOptions.input#input). تحمل هذه الـ chunks القيمة `isEntry: true`، ومفتاحها (key) هو مسار المصدر النسبي من جذر المشروع.
   - **الـ dynamic entry chunks**: تُولَّد من الـ dynamic imports. تحمل هذه الـ chunks القيمة `isDynamicEntry: true`، ومفتاحها هو مسار المصدر النسبي من جذر المشروع.
   - **الـ chunks غير الـ entry**: مفتاحها هو الاسم الأساسي للملف المولَّد مسبوقًا بـ `_`.
   - **الـ worker chunks**: تُولَّد من الـ Web Workers المستوردة. تحمل هذه الـ chunks القيمة `isWorker: true`، وتحمل الـ worker entries أيضًا `isWorkerEntry: true`. وتستخدم مفاتيحها اسم الملف المولَّد مسبوقًا بـ `_worker_`.
   - **الـ asset chunks**: تُولَّد من الـ assets المستوردة مثل الصور والخطوط. مفتاحها هو مسار المصدر النسبي من جذر المشروع.
   - **ملفات CSS**: عندما يكون [`build.cssCodeSplit`](/config/build-options.md#build-csscodesplit) هو `false`، يُولَّد ملف CSS واحد مفتاحه `style.css`. وعندما لا يكون `build.cssCodeSplit` هو `false`، يُولَّد المفتاح بطريقة مشابهة للـ JS chunks (أي أن الـ entry chunks لا تحمل البادئة `_`، بينما تحملها الـ chunks غير الـ entry).

   وتحتوي الـ JS chunks (أي الـ chunks عدا الـ assets وملفات CSS) على معلومات عن الـ static imports والـ dynamic imports فيها (وكلتاهما مفاتيح تشير إلى الـ chunk المقابل في الـ manifest). كما تسرد الـ chunks ملفات CSS والـ assets المرتبطة بها إن وُجدت.

4. يمكنك استخدام هذا الملف لعرض روابط أو توجيهات (directive) الـ preload بأسماء ملفات تتضمن الـ hash.

   وفيما يلي مثال لقالب HTML يعرض الروابط الصحيحة. والصياغة (syntax) هنا للتوضيح
   فقط، فاستبدلها بلغة القوالب في خادمك. أما الدالة `importedChunks`
   فهي للتوضيح ولا يوفّرها Vite.

   ```html
   <!-- if production -->

   <!-- for cssFile of manifest[name].css -->
   <link rel="stylesheet" href="/{{ cssFile }}" />

   <!-- for chunk of importedChunks(manifest, name) -->
   <!-- for cssFile of chunk.css -->
   <link rel="stylesheet" href="/{{ cssFile }}" />

   <script type="module" src="/{{ manifest[name].file }}"></script>

   <!-- for chunk of importedChunks(manifest, name) -->
   <link rel="modulepreload" href="/{{ chunk.file }}" />
   ```

   وتحديدًا، ينبغي أن يضمّن الـ backend الذي يولّد HTML الوسوم (tag) التالية بالاعتماد على ملف
   الـ manifest والـ entry point. لاحظ أن اتباع هذا الترتيب موصى به للحصول على أفضل أداء:
   1. وسم `<link rel="stylesheet">` لكل ملف في قائمة `css` الخاصة بالـ chunk التابع للـ entry point (إن وُجدت)
   2. اتباع كل الـ chunks في قائمة `imports` الخاصة بالـ entry point بصورة تعاودية (recursive)، وتضمين
      وسم `<link rel="stylesheet">` لكل ملف CSS في قائمة `css` الخاصة بكل chunk مستورد (إن وُجدت).
   3. وسم للمفتاح `file` الخاص بالـ chunk التابع للـ entry point. ويمكن أن يكون `<script type="module">` لـ JavaScript، أو `<link rel="stylesheet">` لـ CSS.
   4. اختياريًا، وسم `<link rel="modulepreload">` للـ `file` الخاص بكل
      chunk JavaScript مستورد، مع اتباع الـ imports بصورة تعاودية من جديد بدءًا من الـ chunk التابع للـ entry point.

   وبحسب الـ manifest المثالي أعلاه، ينبغي تضمين الوسوم التالية في الإنتاج للـ entry point `views/foo.js`:

   ```html
   <link rel="stylesheet" href="assets/foo-5UjPuW-k.css" />
   <link rel="stylesheet" href="assets/shared-ChJ_j-JJ.css" />
   <script type="module" src="assets/foo-BRBmoGS9.js"></script>
   <!-- optional -->
   <link rel="modulepreload" href="assets/shared-B7PI925R.js" />
   ```

   بينما ينبغي تضمين الوسوم التالية للـ entry point `views/bar.js`:

   ```html
   <link rel="stylesheet" href="assets/shared-ChJ_j-JJ.css" />
   <script type="module" src="assets/bar-gkvgaI9m.js"></script>
   <!-- optional -->
   <link rel="modulepreload" href="assets/shared-B7PI925R.js" />
   ```

   ::: details تنفيذ تقريبي للدالة `importedChunks`
   فيما يلي مثال لتنفيذ تقريبي (pseudo) للدالة `importedChunks` بلغة TypeScript (ستحتاج إلى تكييفه
   مع لغة البرمجة ولغة القوالب لديك):

   ```ts
   import type { Manifest, ManifestChunk } from 'vite'

   export default function importedChunks(
     manifest: Manifest,
     name: string,
   ): ManifestChunk[] {
     const seen = new Set<string>()

     function getImportedChunks(chunk: ManifestChunk): ManifestChunk[] {
       const chunks: ManifestChunk[] = []
       for (const file of chunk.imports ?? []) {
         const importee = manifest[file]
         if (seen.has(file)) {
           continue
         }
         seen.add(file)

         chunks.push(...getImportedChunks(importee))
         chunks.push(importee)
       }

       return chunks
     }

     return getImportedChunks(manifest[name])
   }
   ```

   :::

   :::info دعم import maps للـ chunks (تجريبي)

   إذا كنت تستخدم الخيار التجريبي [`build.chunkImportMap`](/config/build-options#build-chunkimportmap)، فعليك أيضًا حقن الـ import map في HTML.

   يُكتب الـ import map في الملف `importmap.json` داخل مجلد الإخراج. احرص على حقن الوسم `<script type="importmap">` قبل أي وسوم `<script type="module">` أو `<link rel="modulepreload">`.
   :::
