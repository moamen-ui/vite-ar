# الخيارات المشتركة {#shared-options}

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على التطوير والبناء والمعاينة جميعًا.

## root {#root}

- **النوع:** `string`
- **الافتراضي:** `process.cwd()`

مجلد جذر المشروع (حيث يوجد `index.html`). يمكن أن يكون مسارًا مطلقًا (absolute)، أو مسارًا نسبيًا (relative) إلى مجلد العمل الحالي.

لمزيد من التفاصيل، انظر [جذر المشروع](/guide/#index-html-and-project-root).

## base {#base}

- **النوع:** `string`
- **الافتراضي:** `/`
- **ذو صلة:** [`server.origin`](/config/server-options.md#server-origin)

المسار الأساسي العام عند التقديم في التطوير أو الإنتاج. من القيم الصالحة:

- مسار URL مطلق، مثل `/foo/`
- URL كامل، مثل `https://bar.com/foo/` (لا يُستخدم جزء الـ origin في التطوير، فتكون القيمة مماثلة لـ `/foo/`)
- سلسلة نصية (string) فارغة أو `./` (للنشر المضمّن)

لمزيد من التفاصيل، انظر [المسار الأساسي العام](/guide/build#public-base-path).

## mode {#mode}

- **النوع:** `string`
- **الافتراضي:** `'development'` للـ serve، و`'production'` للـ build

تحديد هذا الخيار في الإعدادات يتجاوز الوضع الافتراضي لكلٍّ من **serve وbuild**. ويمكن أيضًا تجاوز هذه القيمة بالخيار `--mode` في سطر الأوامر.

لمزيد من التفاصيل، انظر [متغيرات البيئة والأوضاع](/guide/env-and-mode).

## input <NonInheritBadge /> {#input}

- **النوع:** `string | string[] | { [entryAlias: string]: string }`

الـ entry points الخاصة بتطبيقك، ويعمل Vite resolve لها نسبةً إلى جذر المشروع. وتعمل قيمةً افتراضية للخيارات [`build.rolldownOptions.input`](/config/build-options#build-rolldownoptions) و[`build.lib.entry`](/config/build-options#build-lib) و[`build.ssr`](/config/build-options#build-ssr) (إذا كانت `true`) و[`optimizeDeps.entries`](/config/dep-optimization-options#optimizedeps-entries) عندما لا تُحدَّد صراحةً.

وهذا مفيد حين لا يستخدم تطبيقك entry من نوع `index.html`، فيكفيك تعريف الـ entry مرة واحدة بدلًا من تكراره في الخيارات المذكورة أعلاه.

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  input: 'src/main.ts',
})
```

## define {#define}

- **النوع:** `Record<string, any>`

يعرّف بدائل لثوابت (constant) عامة. تُعرَّف المدخلات كمتغيرات (variable) عامة أثناء التطوير، وتُستبدل بقيمها استبدالًا ثابتًا أثناء البناء.

يستخدم Vite [ميزة define في Oxc](https://oxc.rs/docs/guide/usage/transformer/global-variable-replacement#define) لإجراء الاستبدال، ولذلك يجب أن تكون عبارات القيم سلسلة نصية (string) تحتوي على قيمة قابلة للتسلسل إلى JSON (null أو boolean أو number أو string أو array أو object)، أو معرّفًا (identifier) واحدًا. أما القيم غير النصية فيحوّلها Vite تلقائيًا إلى سلسلة نصية بالدالة `JSON.stringify`.

**مثال:**

```js
export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify('v1.0.0'),
    __API_URL__: 'window.__backend_api_url',
  },
})
```

::: tip ملاحظة
إذا كنت تستخدم TypeScript، فتأكد من إضافة تعريفات الأنواع (type declarations) في الملف `vite-env.d.ts` للحصول على فحص الأنواع (type checking) والإكمال التلقائي (IntelliSense).

مثال:

```ts
// vite-env.d.ts
declare const __APP_VERSION__: string
```

:::

## plugins {#plugins}

- **النوع:** `(Plugin | Plugin[] | Promise<Plugin | Plugin[]>)[]`

مصفوفة (array) الـ plugins المستخدمة. تُتجاهل الـ plugins ذات القيمة الخاطئة (falsy)، وتُسطَّح مصفوفات الـ plugins. وإذا أُرجع promise فسيُحلّ قبل التشغيل. لمزيد من التفاصيل عن الـ plugins الخاصة بـ Vite، انظر [الـ Plugin API](/guide/api-plugin).

## publicDir {#publicdir}

- **النوع:** `string | false`
- **الافتراضي:** `"public"`

المجلد الذي تُقدَّم منه الـ assets الثابتة (static) العادية. تُقدَّم الملفات الموجودة فيه عند `/` أثناء التطوير، وتُنسخ إلى جذر `outDir` أثناء البناء، وتُقدَّم أو تُنسخ دائمًا كما هي دون تحويل. يمكن أن تكون القيمة مسارًا مطلقًا في نظام الملفات أو مسارًا نسبيًا إلى جذر المشروع.

وضبط `publicDir` على `false` يعطّل هذه الميزة.

لمزيد من التفاصيل، انظر [المجلد `public`](/guide/assets#the-public-directory).

## cacheDir {#cachedir}

- **النوع:** `string`
- **الافتراضي:** `"node_modules/.vite"`

المجلد الذي تُحفظ فيه ملفات الـ cache. تتكون الملفات فيه من الـ dependencies بعد الـ pre-bundling وبعض ملفات الـ cache الأخرى التي يولّدها Vite، وهي تحسّن الأداء. يمكنك استخدام الخيار `--force` أو حذف المجلد يدويًا لإعادة توليد ملفات الـ cache. يمكن أن تكون القيمة مسارًا مطلقًا في نظام الملفات أو مسارًا نسبيًا إلى جذر المشروع. وتكون القيمة الافتراضية `.vite` عند عدم العثور على ملف `package.json`.

## resolve.alias {#resolve-alias}

- **النوع:**
  `Record<string, string> | Array<{ find: string | RegExp, replacement: string }>`

يعرّف الـ aliases المستخدمة لاستبدال القيم في عبارات `import` أو `require`. ويعمل بطريقة مشابهة لـ [`@rollup/plugin-alias`](https://github.com/rollup/plugins/tree/master/packages/alias).

ترتيب المدخلات مهم، إذ تُطبَّق القواعد المعرّفة أولًا قبل غيرها.

عند عمل alias إلى مسارات في نظام الملفات، استخدم دائمًا مسارات مطلقة (absolute). فقيم الـ alias النسبية (relative) تُستخدم كما هي ولا يعمل Vite resolve لها إلى مسارات في نظام الملفات.

ويمكن تحقيق الـ resolution المخصص الأكثر تقدمًا عبر [الـ plugins](/guide/api-plugin).

::: warning الاستخدام مع الـ SSR
إذا ضبطت الـ aliases لـ [الـ dependencies التي يعمل الـ SSR externalize لها](/guide/ssr.md#ssr-externals)، فقد ترغب في عمل alias إلى الـ packages الفعلية في `node_modules`. يدعم كلٌّ من [Yarn](https://classic.yarnpkg.com/en/docs/cli/add/#toc-yarn-add-alias) و[pnpm](https://pnpm.io/aliases/) عمل الـ alias عبر البادئة (prefix) `npm:`.
:::

### صيغة الكائن (`Record<string, string>`) {#object-format-record-string-string}

تتيح صيغة الكائن (object) تحديد الـ alias على أنه مفتاح (key)، وقيمته المقابلة هي قيمة الـ import الفعلية. مثال:

```js
resolve: {
  alias: {
    utils: '../../../utils',
    'batman-1.0.0': './joker-1.5.0'
  }
}
```

### صيغة المصفوفة (`Array<{ find: string | RegExp, replacement: string }>`) {#array-format-array-find-string-regexp-replacement-string}

تتيح صيغة المصفوفة (array) تحديد الـ aliases في صورة كائنات (object)، وهذا مفيد للأزواج المعقدة من المفاتيح والقيم.

```js
resolve: {
  alias: [
    { find: 'utils', replacement: '../../../utils' },
    { find: 'batman-1.0.0', replacement: './joker-1.5.0' },
  ]
}
```

عندما تكون `find` تعبيرًا نمطيًا (regular expression)، يمكن أن تستخدم `replacement` [أنماط الاستبدال](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace#specifying_a_string_as_the_replacement) مثل `$1`. فمثلًا، لاستبدال امتداد بآخر يمكن استخدام نمط كالتالي:

```js
{ find:/^(.*)\.js$/, replacement: '$1.alias' }
```

## resolve.dedupe {#resolve-dedupe}

- **النوع:** `string[]`

إذا كان تطبيقك يحتوي على نسخ مكررة من الـ dependency نفسها (غالبًا بسبب الـ hoisting أو الـ linked packages في الـ monorepos)، فاستخدم هذا الخيار لإجبار Vite على عمل resolve دائمًا للـ dependencies المدرجة إلى النسخة نفسها (من جذر المشروع).

:::warning SSR + ESM
في عمليات بناء الـ SSR، لا يعمل إلغاء التكرار (deduplication) مع ناتج بناء ESM المضبوط عبر `build.rolldownOptions.output`. والحل البديل هو استخدام ناتج بناء CJS إلى أن يتحسن دعم الـ plugins لتحميل الـ modules في ESM.
:::

## resolve.conditions <NonInheritBadge /> {#resolve-conditions}

- **النوع:** `string[]`
- **الافتراضي:** `['module', 'browser', 'development|production']` (`defaultClientConditions`)

شروط (conditions) إضافية مسموح بها عند عمل resolve لـ [Conditional Exports](https://nodejs.org/api/packages.html#packages_conditional_exports) من الـ package.

قد يحتوي الـ package ذو الـ conditional exports على الحقل `exports` التالي في ملف `package.json`:

```json
{
  "exports": {
    ".": {
      "import": "./index.mjs",
      "require": "./index.js"
    }
  }
}
```

هنا يمثّل `import` و`require` «شروطًا». ويمكن تداخل الشروط (nested)، ويجب تحديدها من الأكثر تخصيصًا إلى الأقل.

والقيمة `development|production` قيمة خاصة تُستبدل بـ `production` أو `development` بحسب قيمة `process.env.NODE_ENV`. فتُستبدل بـ `production` عندما يكون `process.env.NODE_ENV === 'production'`، وبـ `development` فيما عدا ذلك.

لاحظ أن الشروط `import` و`require` و`default` تُطبَّق دائمًا إذا تحققت متطلباتها.

وبالإضافة إلى ذلك، يُطبَّق الشرط `style` عند عمل resolve لعبارات import الخاصة بالأنماط، مثل `@import 'my-library'`. وفي بعض معالجات CSS المسبقة تُطبَّق أيضًا الشروط المقابلة لها، أي `sass` لـ Sass و`less` لـ Less.

## resolve.mainFields <NonInheritBadge /> {#resolve-mainfields}

- **النوع:** `string[]`
- **الافتراضي:** `['browser', 'module', 'jsnext:main', 'jsnext']` (`defaultClientMainFields`)

قائمة الحقول في `package.json` التي تُجرَّب عند عمل resolve للـ entry point الخاص بالـ package. لاحظ أن أولويتها أقل من الـ conditional exports التي عمل Vite resolve لها من الحقل `exports`: فإذا نجح resolve للـ entry point من `exports`، فسيُتجاهل الحقل الرئيسي.

## resolve.extensions {#resolve-extensions}

- **النوع:** `string[]`
- **الافتراضي:** `['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json']`

قائمة امتدادات الملفات التي تُجرَّب في عبارات import التي تحذف الامتداد. لاحظ أنه **لا يُنصح** بحذف الامتدادات في أنواع الـ import المخصصة (مثل `.vue`) لأن ذلك قد يتعارض مع دعم الـ IDE والأنواع.

## resolve.preserveSymlinks {#resolve-preservesymlinks}

- **النوع:** `boolean`
- **الافتراضي:** `false`

يجعل تفعيل هذا الإعداد Vite يحدّد هوية الملف بمساره الأصلي، أي المسار دون اتباع الروابط الرمزية (symlink)، بدلًا من مساره الحقيقي، أي المسار بعد اتباع الروابط الرمزية.

- **ذو صلة:** [esbuild#preserve-symlinks](https://esbuild.github.io/api/#preserve-symlinks)، [webpack#resolve.symlinks
  ](https://webpack.js.org/configuration/resolve/#resolvesymlinks)

## resolve.tsconfigPaths {#resolve-tsconfigpaths}

- **النوع:** `boolean`
- **الافتراضي:** `false`

يفعّل ميزة الـ resolution للمسارات المعرّفة في tsconfig. فيُستخدم الخيار `paths` في `tsconfig.json` لعمل resolve لعبارات الـ import. لمزيد من التفاصيل، انظر [الميزات](/guide/features.md#paths).

ينطبق `paths` فقط على الملف الذي يطابقه `tsconfig.json` عبر `files` أو `include`. وينبغي إدراج الملفات ذات الامتدادات غير JS فيهما صراحةً، لأن `include` المكتوب بصيغة `"src"` أو `"**/*"` وحدها يطابق امتدادات TS/JS فقط، تماشيًا مع سلوك TypeScript. فمثلًا، لاستخدام alias من `paths` داخل ملف CSS (مثل `@import '@/foo.css'`)، أدرج تلك الملفات في `files`، أو أضف امتدادًا صريحًا إلى `include`:

```json [tsconfig.json]
{
  "include": ["src", "src/**/*.css", "src/**/*.scss"]
}
```

::: warning Less غير مدعوم
لا ينطبق `resolve.tsconfigPaths` داخل ملفات `.less`. فـ Less يعطي Vite مجلد الملف المستورِد فقط وليس الملف نفسه، ولذلك لا يستطيع Vite العثور على `tsconfig.json` المطابق له. استخدم مسارًا نسبيًا أو [`resolve.alias`](#resolve-alias) مع `@import` في Less.
:::

## html.cspNonce {#html-cspnonce}

- **النوع:** `string`
- **ذو صلة:** [Content Security Policy (CSP)](/guide/features#content-security-policy-csp)

عنصر نائب (placeholder) لقيمة nonce يُستخدم عند توليد وسوم (tag) الـ script والـ style. كما يؤدي ضبط هذه القيمة إلى توليد وسم meta يحمل قيمة الـ nonce.

## html.additionalAssetSources {#html-additionalassetsources}

- **النوع:** `Record<string, HtmlAssetSource>`

```ts
interface HtmlAssetSource {
  srcAttributes?: string[]
  srcsetAttributes?: string[]
  filter?: (data: {
    key: string
    value: string
    attributes: Record<string, string>
  }) => boolean
}
```

يعرّف عناصر (element) وسمات (attribute) HTML إضافية تُعامَل على أنها مصادر assets. ويوسّع هذا القائمة المدمجة التي تشمل العناصر القياسية مثل `<img src>` و`<video src>` و`<link href>` وغيرها.

وهذا مفيد عند استخدام web components مخصصة أو سمات غير قياسية (مثل `data-*`) تشير إلى assets.

**مثال:**

```js
export default defineConfig({
  html: {
    additionalAssetSources: {
      // Custom web component
      'html-import': { srcAttributes: ['src'] },
      // Add data-* attributes to existing element
      img: { srcAttributes: ['data-src-dark', 'data-src-light'] },
      // With srcset format
      'my-picture': { srcsetAttributes: ['data-srcset'] },
      // With filter function
      'my-component': {
        srcAttributes: ['asset'],
        filter: ({ attributes }) => attributes.type === 'image',
      },
    },
  },
})
```

## css.modules {#css-modules}

- **النوع:**
  ```ts
  interface CSSModulesOptions {
    getJSON?: (
      cssFileName: string,
      json: Record<string, string>,
      outputFileName: string,
    ) => void
    scopeBehaviour?: 'global' | 'local'
    globalModulePaths?: RegExp[]
    exportGlobals?: boolean
    generateScopedName?:
      | string
      | ((name: string, filename: string, css: string) => string)
    hashPrefix?: string
    /**
     * default: undefined
     */
    localsConvention?:
      | 'camelCase'
      | 'camelCaseOnly'
      | 'dashes'
      | 'dashesOnly'
      | ((
          originalClassName: string,
          generatedClassName: string,
          inputFile: string,
        ) => string)
  }
  ```

يضبط سلوك الـ CSS modules. وتُمرَّر الخيارات إلى [postcss-modules](https://github.com/css-modules/postcss-modules).

لا يؤثر هذا الخيار عند استخدام [Lightning CSS](../guide/features.md#lightning-css). وإذا كان مفعّلًا، فينبغي استخدام [`css.lightningcss.cssModules`](https://lightningcss.dev/css-modules.html) بدلًا منه.

## css.postcss {#css-postcss}

- **النوع:** `string | (postcss.ProcessOptions & { plugins?: postcss.AcceptedPlugin[] })`

إعدادات PostCSS مضمّنة (inline)، أو مجلد مخصص يُبحث فيه عن إعدادات PostCSS (الافتراضي هو جذر المشروع).

بالنسبة لإعدادات PostCSS المضمّنة، يُتوقع أن تكون بالصيغة نفسها المستخدمة في `postcss.config.js`. لكن في الخاصية (property) `plugins` لا يمكن استخدام سوى [صيغة المصفوفة (array)](https://github.com/postcss/postcss-load-config/blob/main/README.md#array).

يُجرى البحث باستخدام [postcss-load-config](https://github.com/postcss/postcss-load-config)، ولا تُحمَّل إلا أسماء ملفات الإعدادات المدعومة. ولا يُبحث افتراضيًا في ملفات الإعدادات الواقعة خارج جذر الـ workspace (أو [جذر المشروع](/guide/#index-html-and-project-root) إذا لم يُعثر على workspace). ويمكنك عند الحاجة تحديد مسار مخصص خارج الجذر لتحميل ملف إعدادات بعينه.

لاحظ أنه إذا وُفّرت إعدادات مضمّنة فلن يبحث Vite عن أي مصادر أخرى لإعدادات PostCSS.

## css.preprocessorOptions {#css-preprocessoroptions}

- **النوع:** `Record<string, object>`

يحدّد الخيارات التي تُمرَّر إلى معالجات CSS المسبقة (pre-processor). وتُستخدم امتدادات الملفات مفاتيح (key) لهذه الخيارات. ويمكن الاطلاع على الخيارات المدعومة لكل معالج في توثيقه الخاص:

- `sass`/`scss`:
  - يستخدم `sass-embedded` إذا كان مثبّتًا، وإلا فيستخدم `sass`. وللحصول على أفضل أداء يُنصح بتثبيت الـ package المسمّى `sass-embedded`.
  - [الخيارات](https://sass-lang.com/documentation/js-api/interfaces/stringoptions/)
- `less`: [الخيارات](https://lesscss.org/usage/#less-options).
- `styl`/`stylus`: يُدعم فقط الخيار [`define`](https://stylus-lang.com/docs/js.html#define-name-node)، ويمكن تمريره ككائن (object).

**مثال:**

```js
export default defineConfig({
  css: {
    preprocessorOptions: {
      less: {
        math: 'parens-division',
      },
      styl: {
        define: {
          $specialColor: new stylus.nodes.RGBA(51, 197, 255, 1),
        },
      },
      scss: {
        importers: [
          // ...
        ],
      },
    },
  },
})
```

### css.preprocessorOptions[extension].additionalData {#css-preprocessoroptions-extension-additionaldata}

- **النوع:** `string | ((source: string, filename: string) => (string | { content: string; map?: SourceMap }))`

يمكن استخدام هذا الخيار لحقن شيفرة إضافية في محتوى كل ملف أنماط. لاحظ أنه إذا أضفت أنماطًا فعلية وليس مجرد متغيرات (variable)، فستتكرر تلك الأنماط في الـ bundle النهائي.

**مثال:**

```js
export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `$injectedColor: orange;`,
      },
    },
  },
})
```

::: tip استيراد الملفات
بما أن الشيفرة نفسها تُضاف في مقدمة ملفات موجودة في مجلدات مختلفة، فلن يعمل Vite resolve للمسارات النسبية (relative) بشكل صحيح. استخدم بدلًا منها مسارات مطلقة (absolute) أو [الـ aliases](#resolve-alias).
:::

## css.preprocessorMaxWorkers {#css-preprocessormaxworkers}

- **النوع:** `number | true`
- **الافتراضي:** `true`

يحدّد أقصى عدد من الخيوط (threads) التي يمكن لمعالجات CSS المسبقة استخدامها. وتعني `true` عدد أنوية المعالج (CPU) ناقص واحد كحد أقصى. وعند ضبطه على `0` لا ينشئ Vite أي workers ويشغّل المعالجات المسبقة في الخيط الرئيسي.

وبحسب خيارات المعالج المسبق، قد يشغّل Vite المعالجات المسبقة في الخيط الرئيسي حتى لو لم يُضبط هذا الخيار على `0`.

## dev.sourcemap {#dev-sourcemap}

- **تجريبي:** [شاركنا ملاحظاتك عن `dev.sourcemap.css`](https://github.com/vitejs/vite/discussions/13845)
- **النوع:** `boolean | { js?: boolean; css?: boolean }`
- **الافتراضي:** `{ js: true, css: false }`

يحدّد ما إذا كانت الـ source maps مفعّلة أثناء التطوير.

وضبط `dev.sourcemap` على قيمة منطقية (boolean) يطبّقها على JS وCSS معًا.

## css.transformer {#css-transformer}

- **تجريبي:** [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/13835)
- **النوع:** `'postcss' | 'lightningcss'`
- **الافتراضي:** `'postcss'`

يحدّد المحرّك المستخدم في معالجة CSS. اطّلع على [Lightning CSS](../guide/features.md#lightning-css) لمزيد من المعلومات.

::: info عبارات `@import` المكررة
لاحظ أن postcss (وتحديدًا postcss-import) يتعامل مع عبارات `@import` المكررة بطريقة تختلف عن المتصفحات. انظر [postcss/postcss-import#462](https://github.com/postcss/postcss-import/issues/462).
:::

## css.lightningcss {#css-lightningcss}

- **تجريبي:** [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/13835)
- **النوع:**

```js
import type {
  CSSModulesConfig,
  Drafts,
  Features,
  NonStandard,
  PseudoClasses,
  Targets,
} from 'lightningcss'
```

```js
{
  targets?: Targets
  include?: Features
  exclude?: Features
  drafts?: Drafts
  nonStandard?: NonStandard
  pseudoClasses?: PseudoClasses
  unusedSymbols?: string[]
  cssModules?: CSSModulesConfig,
  // ...
}
```

يضبط Lightning CSS. ويمكن الاطلاع على خيارات التحويل الكاملة في [مستودع Lightning CSS](https://github.com/parcel-bundler/lightningcss/blob/master/node/index.d.ts).

## json.namedExports {#json-namedexports}

- **النوع:** `boolean`
- **الافتراضي:** `true`

يحدّد ما إذا كان استيراد named imports من ملفات `.json` مدعومًا.

## json.stringify {#json-stringify}

- **النوع:** `boolean | 'auto'`
- **الافتراضي:** `'auto'`

إذا ضُبط على `true` فسيُحوَّل ملف JSON المستورد إلى `export default JSON.parse("...")`، وهو أسرع بكثير من الكائنات الحرفية (literal)، خاصة عندما يكون ملف JSON كبيرًا.

وإذا ضُبط على `'auto'` فلن تُحوَّل البيانات إلى سلسلة نصية (string) إلا إذا كان [حجمها أكبر من 10 كيلوبايت](https://v8.dev/blog/cost-of-javascript-2019#json:~:text=A%20good%20rule%20of%20thumb%20is%20to%20apply%20this%20technique%20for%20objects%20of%2010%20kB%20or%20larger).

## oxc {#oxc}

- **النوع:** `OxcOptions | false`

يوسّع `OxcOptions` [خيارات Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer). وأشيع حالات الاستخدام هي تخصيص JSX:

```js
export default defineConfig({
  oxc: {
    jsx: {
      runtime: 'classic',
      pragma: 'h',
      pragmaFrag: 'Fragment',
    },
  },
})
```

افتراضيًا يُطبَّق التحويل بواسطة Oxc على ملفات `ts` و`jsx` و`tsx`. ويمكنك تخصيص ذلك بالخيارين `oxc.include` و`oxc.exclude`، ويمكن أن يكون كلٌّ منهما تعبيرًا نمطيًا (regex)، أو نمط [picomatch](https://github.com/micromatch/picomatch#globbing-features)، أو مصفوفة (array) من أيٍّ منهما.

وبالإضافة إلى ذلك، يمكنك استخدام `oxc.jsxInject` لحقن import للـ JSX helpers تلقائيًا في كل ملف يحوّله Oxc:

```js
export default defineConfig({
  oxc: {
    jsxInject: `import React from 'react'`,
  },
})
```

اضبطه على `false` لتعطيل التحويل بواسطة Oxc.

## esbuild {#esbuild}

- **النوع:** `ESBuildOptions | false`
- **مهمل (deprecated)**

يُحوَّل هذا الخيار داخليًا إلى الخيار `oxc`. استخدم الخيار `oxc` بدلًا منه.

## assetsInclude {#assetsinclude}

- **النوع:** `string | RegExp | (string | RegExp)[]`
- **ذو صلة:** [التعامل مع الـ assets الثابتة](/guide/assets)

يحدّد [أنماط picomatch](https://github.com/micromatch/picomatch#globbing-features) إضافية تُعامَل على أنها من الـ assets الثابتة (static)، بحيث:

- تُستثنى من خط معالجة الـ plugins (pipeline) عند الإشارة إليها من ملف HTML أو طلبها مباشرةً عبر `fetch` أو XHR.

- يُرجع استيرادها من JS سلسلة نصية (string) تمثّل الـ URL الذي عمل Vite resolve له (يمكن تجاوز هذا السلوك إذا كان لديك plugin يستخدم `enforce: 'pre'` ليعالج نوع الـ asset بطريقة مختلفة).

ويمكن الاطلاع على قائمة أنواع الـ assets المدمجة [هنا](https://github.com/vitejs/vite/blob/main/packages/vite/src/node/constants.ts).

**مثال:**

```js
export default defineConfig({
  assetsInclude: ['**/*.gltf'],
})
```

## logLevel {#loglevel}

- **النوع:** `'info' | 'warn' | 'error' | 'silent'`

يضبط مدى تفصيل المخرجات في الطرفية. والقيمة الافتراضية هي `'info'`.

## customLogger {#customlogger}

- **النوع:**
  ```ts
  interface Logger {
    info(msg: string, options?: LogOptions): void
    warn(msg: string, options?: LogOptions): void
    warnOnce(msg: string, options?: LogOptions): void
    error(msg: string, options?: LogErrorOptions): void
    clearScreen(type: LogType): void
    hasErrorLogged(error: Error | RollupError): boolean
    hasWarned: boolean
  }
  ```

يستخدم logger مخصصًا لتسجيل الرسائل. ويمكنك استخدام الـ API المسمّى `createLogger` في Vite للحصول على الـ logger الافتراضي وتخصيصه، مثلًا لتغيير الرسالة أو لتصفية بعض التحذيرات.

```ts twoslash
import { createLogger, defineConfig } from 'vite'

const logger = createLogger()
const loggerWarn = logger.warn

logger.warn = (msg, options) => {
  // Ignore empty CSS files warning
  if (msg.includes('vite:css') && msg.includes(' is empty')) return
  loggerWarn(msg, options)
}

export default defineConfig({
  customLogger: logger,
})
```

## clearScreen {#clearscreen}

- **النوع:** `boolean`
- **الافتراضي:** `true`

اضبطه على `false` لمنع Vite من مسح شاشة الطرفية عند تسجيل بعض الرسائل. وفي سطر الأوامر استخدم `--clearScreen false`.

## envDir {#envdir}

- **النوع:** `string | false`
- **الافتراضي:** `root`

المجلد الذي تُحمَّل منه ملفات `.env`. يمكن أن يكون مسارًا مطلقًا أو مسارًا نسبيًا إلى جذر المشروع. وضبطه على `false` يعطّل تحميل ملفات `.env`.

لمزيد من المعلومات عن ملفات البيئة، انظر [هنا](/guide/env-and-mode#env-files).

## envPrefix {#envprefix}

- **النوع:** `string | string[]`
- **الافتراضي:** `VITE_`

تُتاح متغيرات البيئة (environment variable) التي تبدأ بـ `envPrefix` للشيفرة المصدرية في جهة العميل (client) عبر `import.meta.env`.

:::warning ملاحظات أمنية
يجب ألا تُضبط `envPrefix` على `''`، لأن ذلك يكشف جميع متغيرات البيئة لديك ويتسبب في تسرّب غير متوقع لمعلومات حساسة. وسيرمي Vite خطأ عند اكتشاف `''`.

وإذا أردت إتاحة متغير (variable) لا يبدأ بالبادئة، فيمكنك استخدام [define](#define) لإتاحته:

```js
define: {
  'import.meta.env.ENV_VARIABLE': JSON.stringify(process.env.ENV_VARIABLE)
}
```

:::

## appType {#apptype}

- **النوع:** `'spa' | 'mpa' | 'custom'`
- **الافتراضي:** `'spa'`

يحدّد ما إذا كان تطبيقك تطبيق صفحة واحدة (Single Page Application أو SPA)، أو [تطبيقًا متعدد الصفحات (Multi Page Application أو MPA)](../guide/build#multi-page-app)، أو تطبيقًا مخصصًا (Custom Application، ويشمل الـ SSR وأطر العمل (framework) التي تعالج HTML بطريقة مخصصة):

- `'spa'`: تضمين الـ middlewares الخاصة بـ HTML واستخدام SPA fallback. ويُضبط [sirv](https://github.com/lukeed/sirv) بالخيار `single: true` في المعاينة
- `'mpa'`: تضمين الـ middlewares الخاصة بـ HTML
- `'custom'`: عدم تضمين الـ middlewares الخاصة بـ HTML

لمزيد من المعلومات، انظر [دليل الـ SSR](/guide/ssr#vite-cli) في Vite. ذو صلة: [`server.middlewareMode`](./server-options#server-middlewaremode).

## devtools {#devtools}

- **تجريبي:** [شاركنا ملاحظاتك](https://github.com/vitejs/devtools/discussions)
- **النوع:** `boolean` | `DevToolsConfig`
- **الافتراضي:** `false`

يفعّل تكامل devtools لفحص الـ dev server وتحليل عمليات البناء.
تأكد من تثبيت `@vitejs/devtools` على أنه dependency. ثبّت `@vitejs/devtools-vite` لفحص الـ dev server الخاص بـ Vite، و`@vitejs/devtools-rolldown` لتفعيل تحليل البناء. ويعمل DevTools افتراضيًا مع كلٍّ من `serve` و`build`؛ استخدم `apply` لقصره على أحدهما.

لا يمكن للـ hooks المسمّاة `config` في الـ plugins تغيير الخيار `devtools`. اضبطه في إعدادات المستخدم بدلًا من ذلك.

عند تثبيته، يوفّر `@vitejs/devtools` تعريفات الأنواع (type definitions) الخاصة بهذا الخيار:

```ts
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
})
```

لمزيد من التفاصيل، انظر [Vite DevTools](https://github.com/vitejs/devtools).

## tsconfig {#tsconfig}

- **النوع:** `string`

مسار ملف إعدادات TypeScript الذي يستخدمه Vite. يعمل Vite resolve للمسارات النسبية (relative) انطلاقًا من [جذر المشروع (`root`)](#root).

عندما لا يُضبط هذا الخيار، يكتشف Vite أقرب `tsconfig.json` مطابق لكل ملف. لمزيد من التفاصيل، انظر [خيارات مصرّف TypeScript](/guide/features#typescript-compiler-options).

::: warning يُفضَّل الاكتشاف التلقائي
لا يُنصح بضبط هذا الخيار لأنه يتجاوز اكتشاف Vite لملف tsconfig الخاص بكل ملف، وهو اكتشاف متوافق مع خادم لغة TypeScript. والأفضل وضع `tsconfig.json` بالقرب من الملفات التي يضبطها واستخدام [`references`](https://www.typescriptlang.org/tsconfig/#references) في TypeScript للمشاريع المتعددة.

وإذا كان الهدف إعادة توجيه عبارات الـ import، ففضّل استخدام [`resolve.alias`](#resolve-alias) أو الحقلين `imports` و`exports` في `package.json` بدلًا من اختيار tsconfig لمجرد الاستفادة من [`compilerOptions.paths`](https://www.typescriptlang.org/tsconfig/#paths). ولا تستخدم هذا الخيار إلا إذا تعذّر على الاكتشاف التلقائي تحديد الإعدادات المقصودة.
:::

## future {#future}

- **النوع:** `Record<string, 'warn' | undefined>`
- **ذو صلة:** [التغييرات الكاسرة](/changes/)

يفعّل تغييرات كاسرة (breaking change) مستقبلية للتحضير لـ migration سلس إلى الإصدار major التالي من Vite. وقد تُحدَّث القائمة أو تُضاف إليها عناصر أو تُحذف منها في أي وقت مع تطوير ميزات جديدة.

انظر صفحة [التغييرات الكاسرة](/changes/) لتفاصيل الخيارات الممكنة.
