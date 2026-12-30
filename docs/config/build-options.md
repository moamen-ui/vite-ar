# خيارات البناء {#build-options}

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على البناء فقط.

## build.target {#build-target}

- **النوع:** `string | string[]`
- **الافتراضي:** `'baseline-widely-available'`
- **ذو صلة:** [توافق المتصفحات](/guide/build#browser-compatibility)

هو الـ target الخاص بتوافق المتصفحات للـ bundle النهائي. والقيمة الافتراضية هي قيمة خاصة بـ Vite، وهي `'baseline-widely-available'`، وتستهدف الحد الأدنى لإصدارات المتصفحات المتوافقة مع [Baseline](https://web-platform-dx.github.io/baseline/) Widely Available اعتبارًا من تاريخ يُحدَّد لكل إصدار major ([2026-01-01 لهذا الإصدار major](https://web-platform-dx.github.io/supported-browsers/?widelyAvailableOnDate=2026-01-01)). وهي تحديدًا `['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4']`.

وهناك قيمة خاصة أخرى هي `'esnext'`، وهي تفترض أن المتصفح يدعم الـ dynamic imports مباشرةً، فلا تُجري إلا أقل قدر من الـ transpilation.

يُجري Oxc Transformer هذا التحويل، ويجب أن تكون القيمة [target صالحًا في Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer/lowering#target). ويمكن أن يكون الـ target المخصص إصدارًا من ES (مثل `es2015`)، أو متصفحًا مع إصداره (مثل `chrome58`)، أو مصفوفة (array) تضم عدة قيم من هذا النوع.

لاحظ أن البناء سيعرض تحذيرًا إذا احتوت الشيفرة على ميزات لا يستطيع Oxc عمل transpile لها بأمان. لمزيد من التفاصيل، انظر [توثيق Oxc](https://oxc.rs/docs/guide/usage/transformer/lowering#warnings).

## build.modulePreload {#build-modulepreload}

- **النوع:** `boolean | { polyfill?: boolean, resolveDependencies?: ResolveModulePreloadDependenciesFn }`
- **الافتراضي:** `{ polyfill: true }`

يحقن Vite افتراضيًا [module preload polyfill](https://guybedford.com/es-module-preloading-integrity#modulepreload-polyfill) تلقائيًا. ويُحقن الـ polyfill في الـ proxy module الخاص بكل entry من نوع `index.html`. وإذا ضُبط البناء لاستخدام entry مخصص ليس ملف HTML عبر `build.rolldownOptions.input`، فيلزمك استيراد الـ polyfill يدويًا في هذا الـ entry:

```js
import 'vite/modulepreload-polyfill'
```

ملاحظة: لا يُطبَّق الـ polyfill على [الـ library mode](/guide/build#library-mode). وإذا احتجت إلى دعم متصفحات لا تدعم الـ dynamic import مباشرةً، فالأفضل غالبًا ألا تستخدمه في مكتبتك.

يمكن تعطيل الـ polyfill بالقيمة `{ polyfill: false }`.

يحسب Vite قائمة الـ chunks المطلوب عمل preload لها عند كل dynamic import. وافتراضيًا يُستخدم مسار مطلق (absolute) يتضمن `base` عند تحميل هذه الـ dependencies. وإذا كان `base` نسبيًا (relative) (`''` أو `'./'`)، فيُستخدم `import.meta.url` وقت التشغيل (runtime) لتجنب المسارات المطلقة التي تعتمد على الـ base النهائي عند النشر.

يوجد دعم تجريبي للتحكم الدقيق في قائمة الـ dependencies ومساراتها عبر الدالة (function) `resolveDependencies`، ويمكنك مشاركة [ملاحظاتكم](https://github.com/vitejs/vite/discussions/13841) حوله. وتتوقع الخاصية `resolveDependencies` دالة من النوع `ResolveModulePreloadDependenciesFn`:

```ts
type ResolveModulePreloadDependenciesFn = (
  url: string,
  deps: string[],
  context: {
    hostId: string
    hostType: 'html' | 'js'
  },
) => string[]
```

تُستدعى الدالة `resolveDependencies` عند كل dynamic import مع قائمة بالـ chunks التي يعتمد عليها، وتُستدعى أيضًا لكل chunk يُستورد في ملفات HTML الخاصة بالـ entry. ويمكنك أن تُرجع مصفوفة (array) جديدة من الـ dependencies بعد تصفيتها، أو بعد حقن dependencies إضافية فيها وتعديل مساراتها. وتكون مسارات `deps` نسبية إلى `build.outDir`، ويجب أن تكون القيمة المُرجَعة مسارًا نسبيًا إلى `build.outDir` أيضًا.

```js twoslash
/** @type {import('vite').UserConfig} */
const config = {
  // prettier-ignore
  build: {
// ---cut-before---
modulePreload: {
  resolveDependencies: (filename, deps, { hostId, hostType }) => {
    return deps.filter(condition)
  },
},
// ---cut-after---
  },
}
```

يمكن تعديل مسارات الـ dependencies الناتجة أكثر باستخدام [`experimental.renderBuiltUrl`](../guide/build.md#advanced-base-options).

## build.polyfillModulePreload {#build-polyfillmodulepreload}

- **النوع:** `boolean`
- **الافتراضي:** `true`
- **مهمل (deprecated)** استخدم `build.modulePreload.polyfill` بدلًا منه

يحدد هذا الخيار ما إذا كان Vite سيحقن [module preload polyfill](https://guybedford.com/es-module-preloading-integrity#modulepreload-polyfill) تلقائيًا.

## build.outDir {#build-outdir}

- **النوع:** `string`
- **الافتراضي:** `dist`

حدّد مجلد ناتج البناء (نسبةً إلى [جذر المشروع](/guide/#index-html-and-project-root)).

## build.assetsDir {#build-assetsdir}

- **النوع:** `string`
- **الافتراضي:** `assets`

حدّد المجلد الذي تُنشأ بداخله الـ assets المولَّدة (نسبةً إلى `build.outDir`). ولا يُستخدم هذا الخيار في [الـ library mode](/guide/build#library-mode).

## build.assetsInlineLimit {#build-assetsinlinelimit}

- **النوع:** `number` | `((filePath: string, content: Buffer) => boolean | undefined)`
- **الافتراضي:** `4096` (4 KiB)

تُضمَّن (inline) الـ assets المستوردة أو المشار إليها التي يقل حجمها عن هذا الحد على هيئة base64 URLs لتجنب طلبات HTTP إضافية. اضبط القيمة على `0` لتعطيل التضمين كليًا.

وإذا مرّرت callback، فيمكنك أن تُرجع قيمة منطقية (boolean) لتفعّل التضمين صراحةً (opt in) أو تستثني الملف منه (opt out). وإذا لم تُرجع شيئًا، فيُطبَّق المنطق الافتراضي.

تُستثنى عناصر Git LFS النائبة (placeholder) تلقائيًا من التضمين لأنها لا تحتوي على محتوى الملف الذي تمثّله.

::: tip ملاحظة
إذا حدّدت `build.lib`، فسيُتجاهل `build.assetsInlineLimit` وستُضمَّن الـ assets دائمًا، بغض النظر عن حجم الملف أو كونه عنصر Git LFS نائبًا.
:::

## build.cssCodeSplit {#build-csscodesplit}

- **النوع:** `boolean`
- **الافتراضي:** `true`

يفعّل أو يعطّل الـ code splitting لملفات CSS. وعند تفعيله، يُحتفظ بملفات CSS المستوردة في الـ chunks غير المتزامنة (asynchronous) الخاصة بـ JS بوصفها chunks مستقلة، وتُجلب معًا عند جلب الـ chunk.

وعند تعطيله، تُستخرج كل ملفات CSS في المشروع كله إلى ملف CSS واحد.

::: tip ملاحظة
إذا حدّدت `build.lib`، فستكون القيمة الافتراضية للخيار `build.cssCodeSplit` هي `false`.
:::

## build.cssTarget {#build-csstarget}

- **النوع:** `string | string[]`
- **الافتراضي:** مثل [`build.target`](#build-target)

يتيح هذا الخيار تحديد target للمتصفحات عند عمل minify لـ CSS يختلف عن الـ target المستخدم عند عمل transpile لـ JavaScript.

وعندما تكون قيمة `build.cssMinify` هي `'lightningcss'` (وهي الافتراضية)، تكون لهذا الخيار الأولوية على [`css.lightningcss.targets`](./shared-options.md#css-lightningcss) في خطوة الـ minification.

لا ينبغي استخدامه إلا إذا كنت تستهدف متصفحًا غير شائع.
ومن الأمثلة على ذلك Android WeChat WebView، الذي يدعم معظم ميزات JavaScript الحديثة لكنه لا يدعم [صيغة الألوان السداسية `#RGBA` في CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#rgb_colors).
في هذه الحالة عليك ضبط `build.cssTarget` على `chrome61` لمنع Vite من تحويل ألوان `rgba()` إلى الصيغة السداسية `#RGBA`.

## build.cssMinify {#build-cssminify}

- **النوع:** `boolean | 'lightningcss' | 'esbuild'`
- **الافتراضي:** `'lightningcss'`، لكنه `false` إذا عُطّل [`build.minify`](#build-minify) في بناء الـ client

يتيح هذا الخيار تجاوز السلوك الافتراضي في عمل minify لـ CSS تحديدًا بدلًا من اتباع `build.minify`، فتضبط الـ minification لـ JS ولـ CSS كلًّا على حدة. ويستخدم Vite افتراضيًا [Lightning CSS](https://lightningcss.dev/minification.html) لعمل minify لـ CSS، ويمكن ضبطه عبر [`css.lightningcss`](./shared-options.md#css-lightningcss). اضبط الخيار على `'esbuild'` لاستخدام esbuild بدلًا منه.

يجب تثبيت esbuild عند ضبط الخيار على `'esbuild'`.

```sh
npm add -D esbuild
```

## build.sourcemap {#build-sourcemap}

- **النوع:** `boolean | 'inline' | 'hidden'`
- **الافتراضي:** `false`

يولّد هذا الخيار الـ source maps للإنتاج. إذا كانت القيمة `true`، يُنشأ ملف sourcemap منفصل. وإذا كانت `'inline'`، يُلحق الـ sourcemap بملف الناتج على هيئة data URI. أما `'hidden'` فيعمل مثل `true` إلا أن تعليقات الـ sourcemap المقابلة في الملفات بعد الـ bundling تُحذف.

## build.chunkImportMap {#build-chunkimportmap}

- **النوع:** `boolean`
- **الافتراضي:** `false`
- **تجريبي**
- **ذو صلة:** [تحسين الـ import map للـ chunks](/guide/features#chunk-import-map-optimization)

يحدد هذا الخيار ما إذا كانت ميزة الـ import maps ستُستخدم لتحسين كفاءة حفظ الـ chunks في الـ cache.

لاحظ أن هذا الخيار يتطلب [دعم `import.meta.resolve`](https://caniuse.com/mdn-javascript_operators_import_meta_resolve). وإذا احتجت إلى دعم متصفحات أقدم، فاطّلع على [`@vitejs/plugin-legacy`](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy).

## build.rolldownOptions {#build-rolldownoptions}

- **النوع:** [`RolldownOptions`](https://rolldown.rs/reference/)

خصّص إعدادات Rolldown الأساسية مباشرةً. وهي نفسها الخيارات التي يمكن تصديرها من ملف إعدادات Rolldown، وتُدمج مع خيارات Rolldown الداخلية في Vite. لمزيد من التفاصيل، انظر [توثيق خيارات Rolldown](https://rolldown.rs/reference/).

يتجاوز Vite القيمة الافتراضية في Rolldown للخيار `preserveEntrySignatures`. وعند عدم ضبط هذا الخيار، يستخدم Vite القيمة `false` في بناء الـ client العادي، و`'strict'` في بناء الـ library، و`'allow-extension'` في بناء الـ SSR.

يُفضَّل ضبط الخيار [`input`](/config/shared-options#input) في المستوى الأعلى بدلًا من `build.rolldownOptions.input`، لأنه يُستخدم في التطوير أيضًا. وإذا ضُبط `build.rolldownOptions.input` فإنه يتجاوز الخيار `input` في المستوى الأعلى في البناء فقط.

## build.rollupOptions {#build-rollupoptions}

- **النوع:** `RolldownOptions`
- **مهمل (deprecated)**

هذا الخيار alias للخيار `build.rolldownOptions`. استخدم `build.rolldownOptions` بدلًا منه.

## build.dynamicImportVarsOptions {#build-dynamicimportvarsoptions}

- **النوع:** `{ include?: string | RegExp | (string | RegExp)[], exclude?: string | RegExp | (string | RegExp)[] }`
- **ذو صلة:** [الـ dynamic import](/guide/features#dynamic-import)

يحدد هذا الخيار ما إذا كان Vite سيحوّل الـ dynamic imports التي تستخدم متغيرات (variable).

## build.lib {#build-lib}

- **النوع:** `{ entry?: string | string[] | { [entryAlias: string]: string }, name?: string, formats?: ('es' | 'cjs' | 'umd' | 'iife')[], fileName?: string | ((format: ModuleFormat, entryName: string) => string), cssFileName?: string }`
- **ذو صلة:** [الـ library mode](/guide/build#library-mode)

ابنِ المشروع على هيئة مكتبة. القيمة الافتراضية للخيار `entry` هي الخيار [`input`](/config/shared-options#input) في المستوى الأعلى، ويلزم تحديد أحدهما لأن المكتبة لا تستطيع استخدام HTML كـ entry. أما `name` فهو اسم المتغير العام (variable) الذي تكشفه المكتبة، وهو مطلوب عندما تتضمن `formats` القيمة `'umd'` أو `'iife'`. والقيمة الافتراضية للخيار `formats` هي `['es', 'umd']`، أو `['es', 'cjs']` إذا استُخدمت عدة entries.

الخيار `fileName` هو اسم ملف ناتج الـ package، وقيمته الافتراضية هي `"name"` في `package.json`. ويمكن أيضًا تعريفه كدالة (function) تستقبل `format` و`entryName` وسيطين (argument) وتُرجع اسم الملف.

إذا كان الـ package الخاص بك يستورد ملفات CSS، فيمكن استخدام `cssFileName` لتحديد اسم ملف CSS الناتج. وقيمته الافتراضية هي قيمة `fileName` نفسها إذا ضُبط `fileName` على سلسلة نصية (string)، وإلا فتكون القيمة البديلة (fallback) هي `"name"` في `package.json`.

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: ['src/main.js'],
      fileName: (format, entryName) => `my-lib-${entryName}.${format}.js`,
      cssFileName: 'my-lib-style',
    },
  },
})
```

## build.license {#build-license}

- **النوع:** `boolean | { fileName?: string }`
- **الافتراضي:** `false`
- **ذو صلة:** [الترخيص](/guide/features#license)

عند ضبطه على `true`، سيولّد البناء ملف `.vite/license.md` يتضمن تراخيص جميع الـ dependencies المضمّنة في الـ bundle.

وإذا مرّرت `fileName`، فسيُستخدم اسمًا لملف الترخيص نسبةً إلى `outDir`. وإذا انتهى بـ `.json`، فسيُولَّد بدلًا من ذلك ملف metadata بصيغة JSON الخام، ويمكن استخدامه في معالجة إضافية. على سبيل المثال:

```json
[
  {
    "name": "dep-1",
    "version": "1.2.3",
    "identifier": "CC0-1.0",
    "text": "CC0 1.0 Universal\n\n..."
  },
  {
    "name": "dep-2",
    "version": "4.5.6",
    "identifier": "MIT",
    "text": "MIT License\n\n..."
  }
]
```

::: tip

إذا أردت الإشارة إلى ملف الترخيص في الشيفرة الناتجة عن البناء، فيمكنك استخدام [`build.rolldownOptions.output.postBanner`](https://rolldown.rs/reference/OutputOptions.postBanner#postbanner) لحقن تعليق في أعلى الملفات. على سبيل المثال:

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    license: true,
    rolldownOptions: {
      output: {
        postBanner:
          '/* See licenses of bundled dependencies at https://example.com/license.md */',
      },
    },
  },
})
```

:::

## build.manifest {#build-manifest}

- **النوع:** `boolean | string`
- **الافتراضي:** `false`
- **ذو صلة:** [التكامل مع الـ backend](/guide/backend-integration)

يحدد هذا الخيار ما إذا كان سيُولَّد ملف manifest يربط أسماء ملفات الـ assets الخالية من الـ hash بأسمائها بعد إضافة الـ hash، ويمكن لإطار عمل (framework) يعمل على الخادم (server) أن يستخدمه لعرض روابط الـ assets الصحيحة.

وعندما تكون القيمة سلسلة نصية (string)، فستُستخدم مسارًا لملف الـ manifest نسبةً إلى `build.outDir`. وعند ضبطها على `true` يكون المسار `.vite/manifest.json`.

إذا كنت تكتب plugin وتحتاج إلى فحص ملفات CSS والـ assets الثابتة (static) المرتبطة بكل chunk أو asset ناتج أثناء البناء، فيمكنك أيضًا استخدام [الـ API المسمّى `viteMetadata` للـ metadata في الـ output bundle](/guide/api-plugin#output-bundle-metadata).

## build.ssrManifest {#build-ssrmanifest}

- **النوع:** `boolean | string`
- **الافتراضي:** `false`
- **ذو صلة:** [الـ SSR (Server-Side Rendering)](/guide/ssr)

يحدد هذا الخيار ما إذا كان سيُولَّد ملف manifest خاص بالـ SSR لتحديد روابط ملفات الأنماط (stylesheet) وتوجيهات (directive) الـ preload للـ assets في الإنتاج.

وعندما تكون القيمة سلسلة نصية (string)، فستُستخدم مسارًا لملف الـ manifest نسبةً إلى `build.outDir`. وعند ضبطها على `true` يكون المسار `.vite/ssr-manifest.json`.

## build.ssr {#build-ssr}

- **النوع:** `boolean | string`
- **الافتراضي:** `false`
- **ذو صلة:** [الـ SSR (Server-Side Rendering)](/guide/ssr)

أنشئ بناءً موجّهًا للـ SSR. ويمكن أن تكون القيمة سلسلة نصية (string) تحدد الـ entry الخاص بالـ SSR مباشرةً، أو `true`، وعندها يجب تحديد هذا الـ entry عبر الخيار [`input`](/config/shared-options#input) أو `build.rolldownOptions.input`.

## build.emitAssets {#build-emitassets}

- **النوع:** `boolean`
- **الافتراضي:** `false`

أثناء البناء لغير الـ client، لا يُصدر Vite الـ assets الثابتة (static) لأنه يفترض أنها ستُصدَر ضمن بناء الـ client. ويتيح هذا الخيار لأطر العمل (framework) فرض إصدارها في بناء البيئات (environment) الأخرى. وتقع على إطار العمل مسؤولية دمج الـ assets في خطوة لاحقة بعد البناء.

## build.ssrEmitAssets {#build-ssremitassets}

- **النوع:** `boolean`
- **الافتراضي:** `false`

أثناء بناء الـ SSR، لا يُصدر Vite الـ assets الثابتة (static) لأنه يفترض أنها ستُصدَر ضمن بناء الـ client. ويتيح هذا الخيار لأطر العمل (framework) فرض إصدارها في بناء الـ client وبناء الـ SSR معًا. وتقع على إطار العمل مسؤولية دمج الـ assets في خطوة لاحقة بعد البناء. وسيحلّ `build.emitAssets` محل هذا الخيار بمجرد استقرار الـ Environment API.

## build.minify {#build-minify}

- **النوع:** `boolean | 'oxc' | 'terser' | 'esbuild'`
- **الافتراضي:** `'oxc'` لبناء الـ client، و`false` لبناء الـ SSR

اضبطه على `false` لتعطيل الـ minification، أو حدّد الـ minifier المراد استخدامه. والافتراضي هو [Oxc Minifier](https://oxc.rs/docs/guide/usage/minifier) الذي يسبق terser في السرعة بما يتراوح بين 30 و90 ضعفًا، مع ضغط أسوأ بنسبة 0.5 إلى 2% فقط. [اختبارات الأداء](https://github.com/privatenumber/minification-benchmarks)

الخيار `build.minify: 'esbuild'` مهمل (deprecated) وسيُزال مستقبلًا.

لاحظ أن الخيار `build.minify` لا يعمل minify للمسافات البيضاء عند استخدام الصيغة `'es'` في الـ library mode، لأن ذلك يزيل الـ pure annotations ويُفسد الـ tree-shaking.

يجب تثبيت esbuild أو Terser عند ضبط الخيار على `'esbuild'` أو `'terser'` على التوالي.

```sh
npm add -D esbuild
npm add -D terser
```

## build.terserOptions {#build-terseroptions}

- **النوع:** `TerserOptions`

خيارات [الـ minify](https://terser.org/docs/api-reference#minify-options) الإضافية التي تُمرَّر إلى Terser.

ويمكنك أيضًا تمرير الخيار `maxWorkers: number` لتحديد الحد الأقصى لعدد الـ workers التي يُنشئها. والقيمة الافتراضية هي عدد الـ CPUs ناقص واحد.

## build.write {#build-write}

- **النوع:** `boolean`
- **الافتراضي:** `true`

اضبطه على `false` لتعطيل كتابة الـ bundle على القرص. ويُستخدم هذا غالبًا في [استدعاءات `build()` برمجيًا](/guide/api-javascript#build) عندما تلزم معالجة لاحقة للـ bundle قبل كتابته على القرص.

## build.emptyOutDir {#build-emptyoutdir}

- **النوع:** `boolean`
- **الافتراضي:** `true` إذا كان `outDir` داخل `root`

يفرّغ Vite افتراضيًا `outDir` عند البناء إذا كان داخل جذر المشروع. وسيعرض تحذيرًا إذا كان `outDir` خارج الجذر، لتجنب حذف ملفات مهمة عن غير قصد. ويمكنك ضبط هذا الخيار صراحةً لإخفاء التحذير. وهو متاح أيضًا من سطر الأوامر عبر `--emptyOutDir`.

## build.copyPublicDir {#build-copypublicdir}

- **النوع:** `boolean`
- **الافتراضي:** `true`

ينسخ Vite افتراضيًا الملفات من `publicDir` إلى `outDir` عند البناء. اضبط الخيار على `false` لتعطيل ذلك.

## build.reportCompressedSize {#build-reportcompressedsize}

- **النوع:** `boolean`
- **الافتراضي:** `true`

يفعّل أو يعطّل الإبلاغ عن الحجم بعد الضغط بـ gzip. وقد يكون ضغط ملفات الناتج الكبيرة بطيئًا، لذا قد يؤدي تعطيل هذا الخيار إلى تحسين أداء البناء في المشاريع الكبيرة.

## build.chunkSizeWarningLimit {#build-chunksizewarninglimit}

- **النوع:** `number`
- **الافتراضي:** `500`

هو حد حجم الـ chunk (بالكيلوبايت kB) الذي يُعرض عنده تحذير. وتُقارَن القيمة بحجم الـ chunk قبل الضغط، لأن [حجم JavaScript نفسه مرتبط بوقت التنفيذ](https://v8.dev/blog/cost-of-javascript-2019).

## build.watch {#build-watch}

- **النوع:** [`WatcherOptions`](https://rolldown.rs/reference/InputOptions.watch)`| null`
- **الافتراضي:** `null`

اضبطه على `{}` لتفعيل الـ watcher في Rolldown. ويُستخدم غالبًا في الحالات التي تتضمن plugins خاصة بالبناء فقط أو عمليات تكامل.

::: warning استخدام Vite على Windows Subsystem for Linux (WSL) 2

توجد حالات لا تعمل فيها مراقبة نظام الملفات على WSL2.
لمزيد من التفاصيل، انظر [`server.watch`](./server-options.md#server-watch).

:::
