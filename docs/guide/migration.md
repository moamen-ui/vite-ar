# الـ migration من v7 {#migration-from-v7}

إذا كنت تنتقل من `rolldown-vite`، وهو نسخة تقنية تجريبية (technical preview) من Vite المتكامل مع Rolldown للإصدارين v6 وv7، فالأقسام التي يظهر في عنوانها الشارة <Badge text="NRV" type="warning" /> هي وحدها التي تنطبق عليك.

## تغيير الـ target الافتراضي للمتصفحات [<Badge text="NRV" type="warning" />](#migration-from-v7) {#default-browser-target-change}

حُدّثت القيم الافتراضية للمتصفحات في الخيار `build.target` وفي القيمة `'baseline-widely-available'` إلى إصدارات أحدث من المتصفحات:

- Chrome 107 → 111
- Edge 107 → 111
- Firefox 104 → 114
- Safari 16.0 → 16.4

وتتوافق هذه الإصدارات مع مجموعات الميزات في [Baseline Widely Available](https://web-platform-dx.github.io/baseline/) اعتبارًا من 2026-01-01. أي أنها صدرت جميعًا قبل نحو عامين ونصف.

## Rolldown {#rolldown}

يستخدم Vite 8 أدوات مبنية على [Rolldown](https://rolldown.rs/) و[Oxc](https://oxc.rs/) بدلًا من [esbuild](https://esbuild.github.io/) و[Rollup](https://rollupjs.org/).

### الـ migration التدريجي {#gradual-migration}

يطبّق الـ package المسمّى `rolldown-vite` الإصدار Vite 7 باستخدام Rolldown دون التغييرات الأخرى في Vite 8. ويمكن استخدامه خطوة وسيطة للانتقال إلى Vite 8. للتحويل من Vite 7 إلى `rolldown-vite`، راجع [دليل تكامل Rolldown](https://v7.vite.dev/guide/rolldown) في توثيق Vite 7.

وإذا كنت تنتقل من `rolldown-vite` إلى Vite 8، فيمكنك التراجع عن تغييرات الـ dependencies في `package.json` ثم الترقية إلى Vite 8:

```json
{
  "devDependencies": {
    "vite": "npm:rolldown-vite@7.2.2" // [!code --]
    "vite": "^8.0.0" // [!code ++]
  }
}
```

### أداة تحسين الـ dependencies تستخدم Rolldown الآن {#dependency-optimizer-now-uses-rolldown}

صار Rolldown يُستخدم في تحسين الـ dependencies بدلًا من esbuild. ولا يزال Vite يدعم الخيار [`optimizeDeps.esbuildOptions`](/config/dep-optimization-options#optimizedeps-esbuildoptions) للتوافق مع الإصدارات السابقة، فيحوّله تلقائيًا إلى [`optimizeDeps.rolldownOptions`](/config/dep-optimization-options#optimizedeps-rolldownoptions). والخيار `optimizeDeps.esbuildOptions` مهمل (deprecated) الآن وسيُزال مستقبلًا، ونشجعك على الانتقال إلى `optimizeDeps.rolldownOptions`.

تُحوَّل الخيارات التالية تلقائيًا:

- [`esbuildOptions.minify`](https://esbuild.github.io/api/#minify) -> [`rolldownOptions.output.minify`](https://rolldown.rs/reference/OutputOptions.minify)
- [`esbuildOptions.treeShaking`](https://esbuild.github.io/api/#tree-shaking) -> [`rolldownOptions.treeshake`](https://rolldown.rs/reference/InputOptions.treeshake)
- [`esbuildOptions.define`](https://esbuild.github.io/api/#define) -> [`rolldownOptions.transform.define`](https://rolldown.rs/reference/InputOptions.transform#define)
- [`esbuildOptions.loader`](https://esbuild.github.io/api/#loader) -> [`rolldownOptions.moduleTypes`](https://rolldown.rs/reference/InputOptions.moduleTypes)
- [`esbuildOptions.preserveSymlinks`](https://esbuild.github.io/api/#preserve-symlinks) -> [`!rolldownOptions.resolve.symlinks`](https://rolldown.rs/reference/InputOptions.resolve#symlinks)
- [`esbuildOptions.resolveExtensions`](https://esbuild.github.io/api/#resolve-extensions) -> [`rolldownOptions.resolve.extensions`](https://rolldown.rs/reference/InputOptions.resolve#extensions)
- [`esbuildOptions.mainFields`](https://esbuild.github.io/api/#main-fields) -> [`rolldownOptions.resolve.mainFields`](https://rolldown.rs/reference/InputOptions.resolve#mainfields)
- [`esbuildOptions.conditions`](https://esbuild.github.io/api/#conditions) -> [`rolldownOptions.resolve.conditionNames`](https://rolldown.rs/reference/InputOptions.resolve#conditionnames)
- [`esbuildOptions.keepNames`](https://esbuild.github.io/api/#keep-names) -> [`rolldownOptions.output.keepNames`](https://rolldown.rs/reference/OutputOptions.keepNames)
- [`esbuildOptions.platform`](https://esbuild.github.io/api/#platform) -> [`rolldownOptions.platform`](https://rolldown.rs/reference/InputOptions.platform)
- [`esbuildOptions.plugins`](https://esbuild.github.io/plugins/) -> [`rolldownOptions.plugins`](https://rolldown.rs/reference/InputOptions.plugins) (دعم جزئي)

يمكنك الحصول على الخيارات التي ضبطتها طبقة التوافق من الـ hook المسمّى `configResolved`:

```js
const plugin = {
  name: 'log-config',
  configResolved(config) {
    console.log('options', config.optimizeDeps.rolldownOptions)
  },
}
```

### تحويلات JavaScript بواسطة Oxc {#javascript-transforms-by-oxc}

صار Oxc يُستخدم في تحويل JavaScript بدلًا من esbuild. ولا يزال Vite يدعم الخيار [`esbuild`](/config/shared-options#esbuild) للتوافق مع الإصدارات السابقة، فيحوّله تلقائيًا إلى [`oxc`](/config/shared-options#oxc). والخيار `esbuild` مهمل (deprecated) الآن وسيُزال مستقبلًا، ونشجعك على الانتقال إلى `oxc`.

تُحوَّل الخيارات التالية تلقائيًا:

- `esbuild.jsxInject` -> `oxc.jsxInject`
- `esbuild.include` -> `oxc.include`
- `esbuild.exclude` -> `oxc.exclude`
- [`esbuild.jsx`](https://esbuild.github.io/api/#jsx) -> [`oxc.jsx`](https://oxc.rs/docs/guide/usage/transformer/jsx)
  - `esbuild.jsx: 'preserve'` -> `oxc.jsx: 'preserve'`
  - `esbuild.jsx: 'automatic'` -> `oxc.jsx: { runtime: 'automatic' }`
    - [`esbuild.jsxImportSource`](https://esbuild.github.io/api/#jsx-import-source) -> `oxc.jsx.importSource`
  - `esbuild.jsx: 'transform'` -> `oxc.jsx: { runtime: 'classic' }`
    - [`esbuild.jsxFactory`](https://esbuild.github.io/api/#jsx-factory) -> `oxc.jsx.pragma`
    - [`esbuild.jsxFragment`](https://esbuild.github.io/api/#jsx-fragment) -> `oxc.jsx.pragmaFrag`
  - [`esbuild.jsxDev`](https://esbuild.github.io/api/#jsx-dev) -> `oxc.jsx.development`
  - [`esbuild.jsxSideEffects`](https://esbuild.github.io/api/#jsx-side-effects) -> `oxc.jsx.pure`
- [`esbuild.define`](https://esbuild.github.io/api/#define) -> [`oxc.define`](https://oxc.rs/docs/guide/usage/transformer/global-variable-replacement#define)
- [`esbuild.banner`](https://esbuild.github.io/api/#banner) -> plugin مخصص يستخدم الـ hook المسمّى `transform`
- [`esbuild.footer`](https://esbuild.github.io/api/#footer) -> plugin مخصص يستخدم الـ hook المسمّى `transform`

الخيار [`esbuild.supported`](https://esbuild.github.io/api/#supported) غير مدعوم في Oxc. وإذا كنت بحاجة إليه، فراجع [oxc-project/oxc#15373](https://github.com/oxc-project/oxc/issues/15373).

يمكنك الحصول على الخيارات التي ضبطتها طبقة التوافق من الـ hook المسمّى `configResolved`:

```js
const plugin = {
  name: 'log-config',
  configResolved(config) {
    console.log('options', config.oxc)
  },
}
```

::: info دعم الـ standard decorators

قبل Oxc 0.164.0 / Rolldown 1.6.0 / Vite 8.4.6 لم تكن الـ standard decorators مدعومة، وكانت هذه الصفحة تقترح استخدام plugins من Babel أو SWC. أما الآن فهي مدعومة ويمكنك إزالة تلك الـ plugins.

ولتحويل الـ standard decorators في التطوير داخل ملفات JS، احرص على ضبط [`oxc.exclude: []`](/config/shared-options#oxc) كما كان من قبل.

:::

#### البدائل الاحتياطية لـ esbuild {#esbuild-fallbacks}

لم يعد Vite يستخدم `esbuild` مباشرةً، وصار `esbuild` من الـ dependencies الاختيارية. فإذا كنت تستخدم plugin يعتمد على الدالة `transformWithEsbuild`، فعليك تثبيت `esbuild` بوصفه `devDependency`. والدالة `transformWithEsbuild` مهملة (deprecated) وستُزال مستقبلًا. وننصح بالانتقال إلى الدالة الجديدة `transformWithOxc`.

### الـ minification لـ JavaScript بواسطة Oxc {#javascript-minification-by-oxc}

يستخدم Vite الآن Oxc Minifier بدلًا من esbuild لعمل minify لشيفرة JavaScript. ويمكنك العودة إلى esbuild باستخدام الخيار المهمل (deprecated) [`build.minify: 'esbuild'`](/config/build-options#build-minify). وسيُزال هذا الخيار مستقبلًا، وعليك تثبيت `esbuild` بوصفه `devDependency` لأن Vite لم يعد يعتمد على esbuild مباشرةً.

وإذا كنت تستخدم الخيارات `esbuild.minify*` للتحكم في سلوك الـ minification، فيمكنك الآن استخدام `build.rolldownOptions.output.minify` بدلًا منها. وإذا كنت تستخدم الخيار `esbuild.drop`، فيمكنك الآن استخدام [الخيارات `build.rolldownOptions.output.minify.compress.drop*`](https://oxc.rs/docs/guide/usage/minifier/dead-code-elimination).

يفترض esbuild وOxc Minifier افتراضات مختلفة قليلًا عن الشيفرة المصدرية. وإذا اشتبهت في أن الـ minifier يسبب عطلًا في شيفرتك، فيمكنك مقارنة هذه الافتراضات هنا:

- [افتراضات الـ minify في esbuild](https://esbuild.github.io/api/#minify-considerations)
- [افتراضات Oxc Minifier](https://github.com/oxc-project/oxc/blob/main/crates/oxc_minifier/docs/ASSUMPTIONS.md)

يرجى الإبلاغ عن أي مشكلات تتعلق بالـ minification في تطبيقات JavaScript لديك.

### الـ minification لـ CSS بواسطة Lightning CSS {#css-minification-by-lightning-css}

يستخدم Vite الآن [Lightning CSS](https://lightningcss.dev/) افتراضيًا لعمل minify لشيفرة CSS. ويمكنك العودة إلى esbuild باستخدام الخيار [`build.cssMinify: 'esbuild'`](/config/build-options#build-cssminify). لاحظ أن عليك تثبيت `esbuild` بوصفه `devDependency`.

يوفّر Lightning CSS دعمًا أفضل لخفض مستوى الصياغة (syntax lowering)، وقد يزداد حجم الـ bundle الخاص بـ CSS زيادة طفيفة.

### توافق متسق مع CommonJS {#consistent-commonjs-interop}

صار الـ `default` import من module بصيغة CommonJS (CJS) يُعالَج بطريقة متسقة.

فإذا تحقق أحد الشروط التالية، فإن الـ `default` import يساوي قيمة `module.exports` في الـ module المستورَد بصيغة CJS. وإلا فإنه يساوي قيمة `module.exports.default` فيه:

- أن يكون الملف المستورِد بالامتداد `.mjs` أو `.mts`.
- أن يكون أقرب ملف `package.json` للملف المستورِد فيه الحقل `type` بالقيمة `module`.
- ألا تكون قيمة `module.exports.__esModule` في الـ module المستورَد بصيغة CJS مضبوطة على `true`.

::: details السلوك السابق

في التطوير، إذا تحقق أحد الشروط التالية، فإن الـ `default` import يساوي قيمة `module.exports` في الـ module المستورَد بصيغة CJS. وإلا فإنه يساوي قيمة `module.exports.default` فيه:

- _أن يكون الملف المستورِد ضمن تحسين الـ dependencies_ وبالامتداد `.mjs` أو `.mts`.
- _أن يكون الملف المستورِد ضمن تحسين الـ dependencies_ وأن يكون أقرب ملف `package.json` له فيه الحقل `type` بالقيمة `module`.
- ألا تكون قيمة `module.exports.__esModule` في الـ module المستورَد بصيغة CJS مضبوطة على `true`.

وفي البناء كانت الشروط كما يلي:

- ألا تكون قيمة `module.exports.__esModule` في الـ module المستورَد بصيغة CJS مضبوطة على `true`.
- _ألا تكون الخاصية `default` في `module.exports` موجودة_.

(بافتراض أن [`build.commonjsOptions.defaultIsModuleExports`](https://github.com/rollup/plugins/tree/master/packages/commonjs#defaultismoduleexports) لم تُغيَّر عن قيمتها الافتراضية `'auto'`)

:::

لمزيد من التفاصيل عن هذه المشكلة، انظر توثيق Rolldown: [Ambiguous `default` import from CJS modules - Bundling CJS | Rolldown](https://rolldown.rs/in-depth/bundling-cjs#ambiguous-default-import-from-cjs-modules).

قد يكسر هذا التغيير بعض الشيفرات الحالية التي تستورد modules بصيغة CJS. ويمكنك استخدام الخيار المهمل (deprecated) `legacy.inconsistentCjsInterop: true` لاستعادة السلوك السابق مؤقتًا. وإذا وجدت package تأثر بهذا التغيير، فأبلغ صاحبه بذلك أو أرسل إليه pull request. واحرص على إرفاق رابط توثيق Rolldown أعلاه ليفهم صاحبه السياق.

### إزالة الـ resolve المعتمد على فحص الصيغة (format sniffing) {#removed-module-resolution-using-format-sniffing}

عندما يكون الحقلان `browser` و`module` موجودين معًا في `package.json`، كان Vite يعمل resolve للحقل بناءً على محتوى الملف، ويختار ملف ESM للمتصفحات. وقد أُضيف ذلك لأن بعض الـ packages كانت تستخدم الحقل `module` للإشارة إلى ملفات ESM لـ Node.js، وبعضها الآخر كان يستخدم الحقل `browser` للإشارة إلى ملفات UMD للمتصفحات. وبما أن الحقل الحديث `exports` حلّ هذه المشكلة وتبنّته packages كثيرة، لم يعد Vite يستخدم هذه الطريقة التقديرية (heuristic) وصار يحترم دائمًا ترتيب الخيار [`resolve.mainFields`](/config/shared-options#resolve-mainfields). وإذا كنت تعتمد على هذا السلوك، فيمكنك استخدام الخيار [`resolve.alias`](/config/shared-options#resolve-alias) لربط الحقل بالملف المطلوب، أو تطبيق patch عبر الـ package manager (مثل `patch-package` أو `pnpm patch`).

### استدعاءات `require` للـ modules التي يعمل Vite externalize لها {#require-calls-for-externalized-modules}

صارت استدعاءات `require` للـ modules التي يعمل Vite externalize لها تبقى استدعاءات `require` ولا تُحوَّل إلى عبارات `import`، حفاظًا على دلالات `require`. وإذا أردت تحويلها إلى عبارات `import`، فيمكنك استخدام [الـ plugin المدمج `esmExternalRequirePlugin` في Rolldown](https://rolldown.rs/builtin-plugins/esm-external-require)، وهو يُعاد تصديره من `vite`.

```js
import { defineConfig, esmExternalRequirePlugin } from 'vite'

export default defineConfig({
  // ...
  plugins: [
    esmExternalRequirePlugin({
      external: ['react', 'vue', /^node:/],
    }),
  ],
})
```

لمزيد من التفاصيل، انظر توثيق Rolldown: [`require` external modules - Bundling CJS | Rolldown](https://rolldown.rs/in-depth/bundling-cjs#require-external-modules).

### الخاصية `import.meta.url` في صيغتي UMD / IIFE {#import-meta-url-in-umd-iife}

لم يعد `import.meta.url` يحصل على polyfill في صيغتي الإخراج UMD / IIFE، وسيُستبدل افتراضيًا بالقيمة `undefined`. وإذا فضّلت السلوك السابق، فيمكنك استخدام الخيار [`define`](/config/shared-options#define) مع الخيار [`build.rolldownOptions.output.intro`](https://rolldown.rs/reference/OutputOptions.intro). لمزيد من التفاصيل، انظر توثيق Rolldown: [Well-known `import.meta` properties - Non ESM Output Formats | Rolldown](https://rolldown.rs/in-depth/non-esm-output-formats#well-known-import-meta-properties).

### إزالة الخيار `build.rollupOptions.watch.chokidar` {#removed-build-rollupoptions-watch-chokidar-option}

أُزيل الخيار `build.rollupOptions.watch.chokidar`. يرجى الانتقال إلى الخيار [`build.rolldownOptions.watch.watcher`](https://rolldown.rs/reference/InputOptions.watch#watcher).

### إزالة الصيغة الكائنية للخيار `build.rollupOptions.output.manualChunks` وإهمال صيغة الدالة {#removed-object-form-build-rollupoptions-output-manualchunks-and-deprecate-function-form-one}

لم تعد الصيغة الكائنية للخيار `output.manualChunks` مدعومة، وصارت صيغة الدالة (function) للخيار `output.manualChunks` مهملة (deprecated). ويوفّر Rolldown الخيار الأكثر مرونة [`codeSplitting`](https://rolldown.rs/reference/OutputOptions.codeSplitting). لمزيد من التفاصيل عن `codeSplitting`، انظر توثيق Rolldown: [Manual Code Splitting - Rolldown](https://rolldown.rs/in-depth/manual-code-splitting).

### الدالة `build()` ترمي `BundleError` {#build-throws-bundleerror}

_يؤثر هذا التغيير في مستخدمي الـ JS API فقط._

صارت الدالة `build()` ترمي [`BundleError`](https://rolldown.rs/reference/TypeAlias.BundleError) بدلًا من الخطأ الأصلي الذي يرميه الـ plugin. نوع `BundleError` هو `Error & { errors?: RolldownError[] }`، وهو يغلّف الأخطاء الفردية في مصفوفة `errors`. وإذا احتجت إلى الأخطاء الفردية، فعليك الوصول إلى `.errors`:

```js
try {
  await build()
} catch (e) {
  if (e.errors) {
    for (const error of e.errors) {
      console.log(error.code) // error code
    }
  }
}
```

### دعم أنواع الـ modules والكشف التلقائي عنها {#module-type-support-and-auto-detection}

_يؤثر هذا التغيير في كتّاب الـ plugins فقط._

يدعم Rolldown دعمًا تجريبيًا (experimental) [أنواع الـ modules](https://rolldown.rs/guide/notable-features#module-types)، وهي تشبه [الخيار `loader` في esbuild](https://esbuild.github.io/api/#loader). ولذلك يضبط Rolldown تلقائيًا نوع الـ module بناءً على امتداد الـ id بعد الـ resolve. وإذا كنت تحوّل محتوى من أنواع modules أخرى إلى JavaScript داخل الـ hooks المسمّاة `load` أو `transform`، فقد تحتاج إلى إضافة `moduleType: 'js'` إلى القيمة المُرجَعة:

```js
import fs from 'node:fs'

const plugin = {
  name: 'txt-loader',
  load: {
    filter: { id: /\.txt$/ },
    handler(id) {
      const content = fs.readFileSync(id, 'utf-8')
      return {
        code: `export default ${JSON.stringify(content)}`,
        moduleType: 'js', // [!code ++]
      }
    },
  },
}
```

### الميزات المهملة الأخرى ذات الصلة {#other-related-deprecations}

الخيارات التالية مهملة (deprecated) وستُزال مستقبلًا:

- الخيار `build.rollupOptions`: أُعيدت تسميته إلى `build.rolldownOptions`
- الخيار `worker.rollupOptions`: أُعيدت تسميته إلى `worker.rolldownOptions`
- الخيار `build.commonjsOptions`: لم يعد له أي أثر
- الخيار `build.dynamicImportVarsOptions.warnOnError`: لم يعد له أي أثر
- الخيار `resolve.alias[].customResolver`: استخدم بدلًا منه plugin مخصصًا فيه الـ hook المسمّى `resolveId` مع `enforce: 'pre'`

## إزالة الميزات المهملة [<Badge text="NRV" type="warning" />](#migration-from-v7) {#removed-deprecated-features}

- لم يعد تمرير URL إلى `import.meta.hot.accept` مدعومًا. يرجى تمرير id بدلًا منه. ([#21382](https://github.com/vitejs/vite/pull/21382))

## متقدم {#advanced}

من المتوقع أن تؤثر هذه التغييرات الكاسرة في أقلية من حالات الاستخدام فقط:

- الـ [Extglobs](https://github.com/micromatch/picomatch/blob/master/README.md#extglobs) غير مدعومة بعد ([rolldown-vite#365](https://github.com/vitejs/rolldown-vite/issues/365))
- الـ namespace القديم في TypeScript مدعوم جزئيًا فقط. لمزيد من التفاصيل، انظر [التوثيق ذي الصلة في Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer/typescript.html#partial-namespace-support).
- الخيار `define` لا يشارك المرجع بين الكائنات (object): عندما تمرر كائنًا قيمةً لـ `define`، يحصل كل متغير (variable) على نسخة منفصلة من الكائن. لمزيد من التفاصيل، انظر [التوثيق ذي الصلة في Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer/global-variable-replacement#define).
- تغييرات في الكائن `bundle` (الكائن `bundle` هو ما يُمرَّر إلى الـ hooks المسمّاة `generateBundle` / `writeBundle` وما تُرجعه الدالة `build`):
  - إسناد قيمة إلى `bundle[foo]` غير مدعوم، وينهى عنه Rollup أيضًا. يرجى استخدام `this.emitFile()` بدلًا منه.
  - المرجع غير مشترك بين الـ hooks ([rolldown-vite#410](https://github.com/vitejs/rolldown-vite/issues/410))
  - يفشل `structuredClone(bundle)` بالخطأ `DataCloneError: #<Object> could not be cloned`، ولم يعد هذا مدعومًا. يرجى نسخه بالطريقة `structuredClone({ ...bundle })`. ([rolldown-vite#128](https://github.com/vitejs/rolldown-vite/issues/128))
- جميع الـ hooks المتوازية (parallel) في Rollup تعمل على أنها hooks متتابعة. لمزيد من التفاصيل، انظر [توثيق Rolldown](https://rolldown.rs/apis/plugin-api#sequential-hook-execution).
- لا يُحقن `"use strict";` في بعض الأحيان. لمزيد من التفاصيل، انظر [توثيق Rolldown](https://rolldown.rs/in-depth/directives).
- التحويل إلى ES5 وما دونه باستخدام plugin-legacy غير مدعوم ([rolldown-vite#452](https://github.com/vitejs/rolldown-vite/issues/452))
- تمرير المتصفح نفسه بعدة إصدارات إلى الخيار `build.target` يسبب الآن خطأً: فقد كان esbuild يختار أحدث إصدار منها، وهو على الأرجح ما لم تقصده.
- ميزات غير مدعومة في Rolldown: الميزات التالية غير مدعومة في Rolldown، ولذلك لم يعد Vite يدعمها.
  - `build.rollupOptions.output.format: 'system'` ([rolldown#2387](https://github.com/rolldown/rolldown/issues/2387))
  - `build.rollupOptions.output.format: 'amd'` ([rolldown#2528](https://github.com/rolldown/rolldown/issues/2528))
  - الـ hook المسمّى `shouldTransformCachedModule` ([rolldown#4389](https://github.com/rolldown/rolldown/issues/4389))
  - الـ hook المسمّى `resolveImportMeta` ([rolldown#1010](https://github.com/rolldown/rolldown/issues/1010))
  - الـ hook المسمّى `renderDynamicImport` ([rolldown#4532](https://github.com/rolldown/rolldown/issues/4532))
- الدالتان `parseAst` / `parseAstAsync` مهملتان (deprecated) الآن، والبديل عنهما الدالتان `parseSync` / `parse` اللتان توفّران ميزات أكثر.
- تُزال التعليقات قبل الـ hook المسمّى `renderChunk` بدلًا من إزالتها بعد الـ hook المسمّى `renderChunk`.
- تُنقل التعليقات عدا المذكورة [هنا](https://rolldown.rs/reference/OutputOptions.comments)، بينما لا يزيل Rollup التعليقات إلا إذا أُزيلت الشيفرة المجاورة لها.

## الـ migration من v6 {#migration-from-v6}

اطّلع أولًا على [دليل الـ migration من v6](https://v7.vite.dev/guide/migration) في توثيق Vite v7 لمعرفة التغييرات اللازمة لنقل تطبيقك إلى Vite 7، ثم تابع بالتغييرات الواردة في هذه الصفحة.
