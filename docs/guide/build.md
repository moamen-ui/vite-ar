# البناء للإنتاج {#building-for-production}

عندما يحين وقت نشر تطبيقك للإنتاج، شغّل ببساطة الأمر `vite build`. فهو يستخدم افتراضيًا الملف `<root>/index.html` بوصفه entry point للبناء، ويُنتج bundle للتطبيق يصلح لتقديمه عبر خدمة استضافة ثابتة. انظر [نشر موقع ثابت](./static-deploy) للاطلاع على أدلة الخدمات الشائعة.

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq/~037q?via=vite" title="البناء للإنتاج">شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية)</ScrimbaLink>

## توافق المتصفحات {#browser-compatibility}

يستهدف الـ bundle الخاص بالإنتاج افتراضيًا الحد الأدنى من إصدارات المتصفحات المتوافقة مع [Baseline](https://web-platform-dx.github.io/baseline/) Widely Available بحسب تاريخ يُحدَّد لكل إصدار major. ونطاق دعم المتصفحات الافتراضي لهذا الإصدار الـ major هو:

<!-- Search for the `ESBUILD_BASELINE_WIDELY_AVAILABLE_TARGET` constant for more information -->

- Chrome >=111
- Edge >=111
- Firefox >=114
- Safari >=16.4

يمكنك تحديد targets مخصصة عبر [الخيار `build.target`](/config/build-options.md#build-target)، حيث أدنى target هو `es2015`. وإذا ضبطت target أدنى من ذلك، فسيظل Vite يشترط نطاقات الدعم الدنيا هذه للمتصفحات، لأنه يعتمد على [الـ dynamic import في native ESM](https://caniuse.com/es6-module-dynamic-import) وعلى [`import.meta`](https://caniuse.com/mdn-javascript_operators_import_meta):

<!-- Search for the `defaultEsbuildSupported` constant for more information -->

- Chrome >=64
- Firefox >=67
- Safari >=11.1
- Edge >=79

لاحظ أن Vite يتولى افتراضيًا تحويلات الصياغة (syntax) فقط، و**لا يشمل الـ polyfills**. يمكنك الاطلاع على https://cdnjs.cloudflare.com/polyfill/ الذي يولّد تلقائيًا bundles للـ polyfills بحسب سلسلة UserAgent الخاصة بمتصفح المستخدم.

يمكن دعم المتصفحات القديمة عبر [@vitejs/plugin-legacy](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy)، الذي يولّد تلقائيًا chunks قديمة مع polyfills لميزات لغة ES المقابلة لها. ولا تُحمَّل الـ chunks القديمة إلا شرطيًا، في المتصفحات التي لا تدعم native ESM.

## المسار الأساسي العام {#public-base-path}

- ذو صلة: [التعامل مع الـ assets](./assets)

إذا كنت تنشر مشروعك تحت مسار عام متداخل (nested)، فحدّد ببساطة [الخيار `base`](/config/shared-options.md#base) وستُعاد كتابة جميع مسارات الـ assets وفقًا له. ويمكن أيضًا تحديد هذا الخيار كخيار في سطر الأوامر، مثل `vite build --base=/my/public/path/`.

وتُعدَّل تلقائيًا أثناء البناء عناوين الـ assets المستوردة عبر JS، ومراجع `url()` في CSS، ومراجع الـ assets في ملفات `.html`، كلها بما يتوافق مع هذا الخيار.

والاستثناء هو عندما تحتاج إلى ربط الـ URLs ديناميكيًا أثناء التنفيذ. في هذه الحالة يمكنك استخدام المتغير (variable) `import.meta.env.BASE_URL` المحقون عالميًا، وقيمته هي المسار الأساسي العام. لاحظ أن هذا المتغير يُستبدل بقيمته بشكل ثابت أثناء البناء، لذلك يجب أن يظهر كما هو تمامًا (أي أن `import.meta.env['BASE_URL']` لن يعمل).

وللتحكم المتقدم في المسار الأساسي، انظر [خيارات المسار الأساسي المتقدمة](#advanced-base-options).

### المسار الأساسي النسبي {#relative-base}

إذا كنت لا تعرف المسار الأساسي مسبقًا، فيمكنك ضبط مسار أساسي نسبي (relative) بالقيمة `"base": "./"` أو `"base": ""`. وهذا يجعل جميع الـ URLs المولَّدة نسبية إلى كل ملف.

:::warning دعم المتصفحات الأقدم عند استخدام مسار أساسي نسبي

يلزم دعم `import.meta` عند استخدام مسار أساسي نسبي. وإذا كنت بحاجة إلى دعم [متصفحات لا تدعم `import.meta`](https://caniuse.com/mdn-javascript_operators_import_meta)، فيمكنك استخدام [الـ plugin المسمّى `legacy`](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy).

:::

في عمليات البناء للمتصفح التي تستخدم صيغًا مثل IIFE أو UMD، قد يستخدم Vite الخاصية `document.baseURI` بديلًا احتياطيًا (fallback) للمسار الأساسي عند resolve الـ URLs النسبية للـ assets. ولذلك قد يؤثر وسم (tag) HTML `<base href>` في نتيجة الـ resolve لهذه الـ URLs. احرص على أن يبقى المسار الأساسي للمستند تحت سيطرة تطبيقك.

## تخصيص البناء {#customizing-the-build}

يمكن تخصيص البناء عبر [خيارات البناء](/config/build-options.md) المتنوعة. وعلى وجه التحديد يمكنك تعديل [خيارات Rolldown](https://rolldown.rs/reference/) الأساسية مباشرةً عبر `build.rolldownOptions`:

```js [vite.config.js]
export default defineConfig({
  build: {
    rolldownOptions: {
      // https://rolldown.rs/reference/
    },
  },
})
```

فمثلًا، يمكنك تحديد عدة outputs لـ Rolldown مع plugins لا تُطبَّق إلا أثناء البناء.

## استراتيجية تقسيم الـ chunks {#chunking-strategy}

يمكنك ضبط كيفية تقسيم الـ chunks باستخدام [`build.rolldownOptions.output.codeSplitting`](https://rolldown.rs/reference/OutputOptions.codeSplitting) (انظر [توثيق Rolldown](https://rolldown.rs/in-depth/manual-code-splitting)). وإذا كنت تستخدم إطار عمل (framework)، فارجع إلى توثيقه لمعرفة كيفية ضبط تقسيم الـ chunks.

## معالجة أخطاء التحميل {#load-error-handling}

يُصدر Vite الحدث (event) `vite:preloadError` عندما يفشل في تحميل dynamic imports. وتحتوي `event.payload` على خطأ الـ import الأصلي. وإذا استدعيت `event.preventDefault()` فلن يُرمى الخطأ.

```js twoslash
window.addEventListener('vite:preloadError', (event) => {
  window.location.reload() // for example, refresh the page
})
```

تتيح المتصفحات التي تدعم [إعادة محاولة تحميل الـ modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import#browser_compatibility) للتطبيق أو لإطار العمل (framework) إعادة محاولة الـ dynamic import الأصلي بعد خطأ عابر في الشبكة أو في HTTP. أما المتصفحات الأقدم فتتطلب إعادة تحميل الصفحة، لأنها تحفظ الفشل في الـ cache ضمن module map.

عند حدوث نشر جديد، قد تحذف خدمة الاستضافة الـ assets الخاصة بعمليات النشر السابقة. ونتيجةً لذلك، قد يواجه مستخدم زار موقعك قبل النشر الجديد خطأ في الـ import. ويحدث هذا الخطأ لأن الـ assets العاملة على جهاز المستخدم قديمة، فتحاول الشيفرة استيراد الـ chunk القديم المقابل لها، وقد حُذف. ويفيد هذا الحدث في معالجة هذه الحالة. وفي هذه الحالة احرص على ضبط `Cache-Control: no-cache` على ملف HTML، وإلا فستظل الـ assets القديمة مشارًا إليها.

## إعادة البناء عند تغيّر الملفات {#rebuild-on-files-changes}

يمكنك تفعيل Rolldown watcher باستخدام `vite build --watch`. أو يمكنك تعديل [`WatcherOptions`](https://rolldown.rs/reference/InputOptions.watch) الأساسية مباشرةً عبر `build.watch`:

```js [vite.config.js]
export default defineConfig({
  build: {
    watch: {
      // https://rolldown.rs/reference/InputOptions.watch
    },
  },
})
```

وعند تفعيل الخيار `--watch`، يؤدي تغيّر الملفات التي سيُعمل لها bundle إلى إعادة البناء. لاحظ أن تغيّر ملف الإعدادات أو الـ dependencies الخاصة به يتطلب إعادة تشغيل أمر البناء.

## تطبيق متعدد الصفحات {#multi-page-app}

افترض أن بنية الشيفرة المصدرية لديك كما يلي:

```
├── package.json
├── vite.config.js
├── index.html
├── main.js
└── nested
    ├── index.html
    └── nested.js
```

أثناء التطوير، يكفي أن تنتقل إلى `/nested/` أو تضع رابطًا إليه، فهو يعمل كما هو متوقع تمامًا كما في أي خادم (server) ملفات ثابتة عادي.

وأثناء البناء، كل ما عليك هو تحديد عدة ملفات `.html` بوصفها entry points:

```js twoslash [vite.config.js]
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  input: {
    main: resolve(import.meta.dirname, 'index.html'),
    nested: resolve(import.meta.dirname, 'nested/index.html'),
  },
})
```

وإذا حددت جذرًا (root) مختلفًا، فتذكر أن `import.meta.dirname` سيظل عند resolve مسارات الإدخال هو مجلد الملف `vite.config.js`. ولذلك ستحتاج إلى إضافة مدخل `root` إلى وسائط (argument) الدالة `resolve`.

لاحظ أنه بالنسبة لملفات HTML، يتجاهل Vite الاسم المعطى للـ entry في الكائن (object) `rolldownOptions.input`، ويعتمد بدلًا منه المعرّف الناتج عن الـ resolve للملف عند توليد الـ asset الخاص بملف HTML في مجلد dist. وهذا يضمن بنية متسقة مع طريقة عمل الـ dev server.

## الـ Library Mode {#library-mode}

عندما تطوّر مكتبة موجّهة للمتصفح، فمن المرجح أنك تقضي معظم وقتك في صفحة اختبار أو عرض توضيحي تستورد مكتبتك الفعلية. ومع Vite يمكنك استخدام `index.html` لهذا الغرض للحصول على تجربة تطوير سلسة.

وعندما يحين وقت عمل bundle لمكتبتك لتوزيعها، استخدم [الخيار `build.lib`](/config/build-options.md#build-lib). واحرص كذلك على عمل externalize لأي dependencies لا تريد تضمينها في الـ bundle الخاص بمكتبتك، مثل `vue` أو `react`:

::: code-group

```js twoslash [vite.config.js (single entry)]
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'lib/main.js'),
      name: 'MyLib',
      // the proper extensions will be added
      fileName: 'my-lib',
    },
    rolldownOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ['vue'],
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
```

```js twoslash [vite.config.js (multiple entries)]
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: {
        'my-lib': resolve(import.meta.dirname, 'lib/main.js'),
        secondary: resolve(import.meta.dirname, 'lib/secondary.js'),
      },
      name: 'MyLib',
    },
    rolldownOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ['vue'],
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
```

:::

وسيحتوي ملف الـ entry على exports يمكن لمستخدمي الـ package الخاص بك استيرادها:

```js [lib/main.js]
import Bar from './Bar.vue'
import Foo from './Foo.vue'
export { Foo, Bar }
```

يستخدم تشغيل `vite build` بهذه الإعدادات Rollup preset موجّهًا لشحن المكتبات، ويُنتج صيغتين من الـ bundle:

- الصيغتان `es` و`umd` (لـ entry واحد)
- الصيغتان `es` و`cjs` (لعدة entries)

ويمكن ضبط الصيغ عبر الخيار [`build.lib.formats`](/config/build-options.md#build-lib).

```
$ vite build
building for production...
dist/my-lib.js      0.08 kB / gzip: 0.07 kB
dist/my-lib.umd.cjs 0.30 kB / gzip: 0.16 kB
```

الملف `package.json` الموصى به لمكتبتك:

::: code-group

```json [package.json (single entry)]
{
  "name": "my-lib",
  "type": "module",
  "files": ["dist"],
  "main": "./dist/my-lib.umd.cjs",
  "module": "./dist/my-lib.js",
  "exports": {
    ".": {
      "import": "./dist/my-lib.js",
      "require": "./dist/my-lib.umd.cjs"
    }
  }
}
```

```json [package.json (multiple entries)]
{
  "name": "my-lib",
  "type": "module",
  "files": ["dist"],
  "main": "./dist/my-lib.cjs",
  "module": "./dist/my-lib.js",
  "exports": {
    ".": {
      "import": "./dist/my-lib.js",
      "require": "./dist/my-lib.cjs"
    },
    "./secondary": {
      "import": "./dist/secondary.js",
      "require": "./dist/secondary.cjs"
    }
  }
}
```

:::

### دعم CSS {#css-support}

إذا كانت مكتبتك تستورد أي CSS، فسيُجمَّع في ملف CSS واحد إلى جانب ملفات JS الناتجة من البناء، مثل `dist/my-lib.css`. ويكون اسمه افتراضيًا هو `build.lib.fileName`، لكن يمكن تغييره أيضًا عبر [`build.lib.cssFileName`](/config/build-options.md#build-lib).

يمكنك تصدير ملف CSS في `package.json` ليستورده المستخدمون:

```json {12}
{
  "name": "my-lib",
  "type": "module",
  "files": ["dist"],
  "main": "./dist/my-lib.umd.cjs",
  "module": "./dist/my-lib.js",
  "exports": {
    ".": {
      "import": "./dist/my-lib.js",
      "require": "./dist/my-lib.umd.cjs"
    },
    "./style.css": "./dist/my-lib.css"
  }
}
```

::: tip امتدادات الملفات
إذا لم يحتوِ `package.json` على `"type": "module"`، فسيولّد Vite امتدادات ملفات مختلفة للتوافق مع Node.js. فيتحول `.js` إلى `.mjs` ويتحول `.cjs` إلى `.js`.
:::

::: tip متغيرات البيئة
في الـ library mode، تُستبدل قيمة كل استخدامات [`import.meta.env.*`](./env-and-mode.md) بشكل ثابت عند البناء للإنتاج. أما استخدامات `process.env.*` فلا تُستبدل، كي يتمكن مستهلكو مكتبتك من تغييرها ديناميكيًا. وإذا لم يكن ذلك مرغوبًا، فيمكنك مثلًا استخدام `define: { 'process.env.NODE_ENV': '"production"' }` لاستبدالها بشكل ثابت، أو استخدام [`esm-env`](https://github.com/benmccann/esm-env) لتوافق أفضل مع الـ bundlers وبيئات التشغيل (runtime).
:::

::: warning استخدام متقدم
يوفّر الـ library mode إعدادات بسيطة تعبّر عن رؤية محددة للمكتبات الموجّهة للمتصفح ولمكتبات أطر عمل (framework) JS. وإذا كنت تبني مكتبات غير موجّهة للمتصفح، أو تحتاج إلى مسارات بناء متقدمة، فيمكنك استخدام [tsdown](https://tsdown.dev/) أو [Rolldown](https://rolldown.rs/) مباشرةً.
:::

## خيارات المسار الأساسي المتقدمة {#advanced-base-options}

::: warning
هذه الميزة تجريبية (experimental). [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/13834).
:::

في حالات الاستخدام المتقدمة، قد تكون الـ assets المنشورة والملفات العامة في مسارات مختلفة، مثلًا لاستخدام استراتيجيات cache مختلفة.
ويمكن للمستخدم أن ينشر في ثلاثة مسارات مختلفة:

- ملفات HTML الخاصة بالـ entry المولَّدة (وقد تُعالَج أثناء الـ SSR)
- الـ assets المولَّدة التي تحمل hash (ملفات JS وCSS وأنواع أخرى مثل الصور)
- [الملفات العامة](assets.md#the-public-directory) المنسوخة

ولا يكفي في هذه السيناريوهات [مسار أساسي](#public-base-path) ثابت واحد. ويوفّر Vite دعمًا تجريبيًا لخيارات المسار الأساسي المتقدمة أثناء البناء، عبر `experimental.renderBuiltUrl`.

```ts twoslash
import type { UserConfig } from 'vite'
// prettier-ignore
const config: UserConfig = {
// ---cut-before---
experimental: {
  renderBuiltUrl(filename, { hostType }) {
    if (hostType === 'js') {
      return { runtime: `window.__toCdnUrl(${JSON.stringify(filename)})` }
    } else {
      return { relative: true }
    }
  },
},
// ---cut-after---
}
```

وإذا كانت الـ assets التي تحمل hash والملفات العامة لا تُنشر معًا، فيمكن تعريف خيارات كل مجموعة بشكل مستقل باستخدام `type` الخاص بالـ asset الموجود في المعامل (parameter) الثاني `context` الممرَّر إلى الدالة (function).

```ts twoslash
import path from 'node:path'
import type { UserConfig } from 'vite'
// prettier-ignore
const config: UserConfig = {
// ---cut-before---
experimental: {
  renderBuiltUrl(filename, { hostId, hostType, type }) {
    if (type === 'public') {
      return 'https://www.domain.com/' + filename
    } else if (path.extname(hostId) === '.js') {
      return {
        runtime: `window.__assetsPath(${JSON.stringify(filename)})`
      }
    } else {
      return 'https://cdn.domain.com/assets/' + filename
    }
  },
},
// ---cut-after---
}
```

لاحظ أن `filename` الممرَّر هو URL بعد فك ترميزه، وإذا أرجعت الدالة سلسلة نصية (string) تمثل URL فيجب أن تكون هي أيضًا بعد فك الترميز. وسيتولى Vite الترميز تلقائيًا عند كتابة الـ URLs. أما إذا أُرجع كائن (object) يحتوي على `runtime`، فيجب أن تتولى الترميز بنفسك عند الحاجة، لأن شيفرة وقت التشغيل (runtime) ستُكتب كما هي.
