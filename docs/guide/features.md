# الميزات {#features}

على المستوى الأساسي جدًا، لا يختلف التطوير باستخدام Vite كثيرًا عن استخدام خادم ملفات ثابتة. غير أن Vite يوفّر تحسينات كثيرة فوق الـ imports في native ESM لدعم ميزات متنوعة نراها عادةً في الإعدادات القائمة على الـ bundler.

## الـ resolution والـ pre-bundling للـ dependencies من npm {#npm-dependency-resolving-and-pre-bundling}

لا تدعم الـ imports في native ESM الـ bare imports للـ modules، مثل ما يلي:

```js
import { someMethod } from 'my-dep'
```

سيرمي الـ import أعلاه خطأ في المتصفح. يكتشف Vite هذه الـ bare imports في جميع الملفات المصدرية التي يقدّمها، ثم ينفّذ ما يلي:

1. يعمل [pre-bundle](./dep-pre-bundling) لها لتحسين سرعة تحميل الصفحة وتحويل الـ modules بصيغة CommonJS / UMD إلى ESM. ينفّذ Vite خطوة الـ pre-bundling باستخدام [Rolldown](https://rolldown.rs/)، وهي تجعل الـ cold start في Vite أسرع بكثير من أي bundler مكتوب بلغة JavaScript.

2. يعيد كتابة الـ imports إلى عناوين URL صالحة مثل `/node_modules/.vite/deps/my-dep.js?v=f3sf2ebd` ليتمكن المتصفح من استيرادها بشكل صحيح.

**الـ dependencies تُحفظ في الـ cache بقوة**

يحفظ Vite طلبات الـ dependencies في الـ cache عبر الـ headers في HTTP، لذا إن أردت تعديل dependency محليًا أو تصحيح أخطائها، فاتبع الخطوات [الموضحة هنا](./dep-pre-bundling#browser-cache).

## الـ Hot Module Replacement {#hot-module-replacement}

يوفّر Vite الـ [HMR API](./api-hmr) فوق native ESM. يمكن لأطر العمل (framework) التي تدعم الـ HMR الاستفادة من هذا الـ API لتقديم تحديثات فورية ودقيقة دون إعادة تحميل الصفحة ودون فقدان حالة (state) التطبيق. ويوفّر Vite تكاملات HMR رسمية مع [Vue Single File Components](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue) و[React Fast Refresh](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react). وهناك أيضًا تكاملات رسمية مع Preact عبر [@prefresh/vite](https://github.com/JoviDeCroock/prefresh/tree/main/packages/vite).

لاحظ أنك لا تحتاج إلى إعداد هذه التكاملات يدويًا، فعندما [تنشئ تطبيقًا عبر `create-vite`](./)، تكون القوالب (template) التي تختارها مضبوطة مسبقًا بها.

## TypeScript {#typescript}

يدعم Vite استيراد ملفات `.ts` دون إعداد.

### الـ transpile فقط {#transpile-only}

لاحظ أن Vite يعمل transpile لملفات `.ts` فقط ولا يجري فحص الأنواع (type checking) **إطلاقًا**. فهو يفترض أن فحص الأنواع تتولاه الـ IDE وعملية البناء لديك.

السبب في أن Vite لا يجري فحص الأنواع ضمن عملية التحويل هو أن المهمتين تعملان بطريقة مختلفة جذريًا. فالـ transpilation يعمل على مستوى كل ملف على حدة، ويتوافق تمامًا مع نموذج التصريف (compile) عند الطلب في Vite. أما فحص الأنواع فيحتاج إلى معرفة الـ module graph بأكمله. وإقحام فحص الأنواع في خط التحويل (pipeline) في Vite سيضر حتمًا بمزايا السرعة فيه.

مهمة Vite هي أن يحوّل الـ modules المصدرية إلى صيغة يمكن تشغيلها في المتصفح بأسرع ما يمكن. ولهذا ننصح بفصل فحوصات التحليل الثابت (static) عن خط التحويل في Vite. ويسري هذا المبدأ على فحوصات التحليل الثابت الأخرى مثل ESLint.

- في عمليات البناء للإنتاج، يمكنك تشغيل `tsc --noEmit` إضافةً إلى أمر البناء في Vite.

- أثناء التطوير، إن احتجت إلى أكثر من تلميحات الـ IDE، فننصح بتشغيل `tsc --noEmit --watch` في عملية منفصلة، أو استخدام [vite-plugin-checker](https://github.com/fi3ework/vite-plugin-checker) إن كنت تفضّل أن تظهر أخطاء الأنواع مباشرةً في المتصفح.

يستخدم Vite الـ [Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer.html) لعمل transpile لـ TypeScript إلى JavaScript، وهو أسرع من `tsc` العادي، ويمكن أن تظهر تحديثات الـ HMR في المتصفح في أقل من 50 ميلي ثانية.

استخدم صياغة (syntax) [الـ imports والـ exports للأنواع فقط](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html#type-only-imports-and-export) لتفادي مشكلات محتملة، مثل أن يُضمَّن import خاص بالأنواع فقط في الـ bundle بالخطأ. مثال:

```ts
import type { T } from 'only/types'
export type { T }
```

### خيارات المصرّف في TypeScript {#typescript-compiler-options}

يحترم Vite بعض الخيارات في `tsconfig.json` ويضبط بناءً عليها خيارات الـ Oxc Transformer المقابلة. افتراضيًا يستخدم Vite أقرب ملف `tsconfig.json` في المجلدات الأب يطابق كل ملف. ويُستخدم الملف المشار إليه في الحقل [`references`](https://www.typescriptlang.org/tsconfig/#references) في ذلك الملف عندما يطابق الملف المعني. ويعدّ Vite ملف الإعدادات مطابقًا للملف عندما يستوفي الملف الحقول [`files`](https://www.typescriptlang.org/tsconfig/#files) و[`include`](https://www.typescriptlang.org/tsconfig/#include) و[`exclude`](https://www.typescriptlang.org/tsconfig/#exclude) فيه.

عندما يُضبط الخيار في إعدادات Vite وفي `tsconfig.json` معًا، تكون الأولوية للقيمة الموجودة في إعدادات Vite.

تحتاج بعض الحقول ضمن `compilerOptions` في `tsconfig.json` إلى انتباه خاص.

#### `isolatedModules` {#isolatedmodules}

- [توثيق TypeScript](https://www.typescriptlang.org/tsconfig#isolatedModules)

يجب ضبطه على `true`.

والسبب أن الـ Oxc transformer ينفّذ الـ transpilation فقط دون معلومات الأنواع (type)، ولذلك لا يدعم بعض الميزات مثل const enum والـ imports الضمنية للأنواع فقط.

يجب أن تضبط `"isolatedModules": true` في `tsconfig.json` ضمن `compilerOptions`، لكي ينبّهك TS إلى الميزات التي لا تعمل مع الـ transpilation المعزول.

إذا كان أحد الـ dependencies لا يعمل جيدًا مع `"isolatedModules": true`، فيمكنك استخدام `"skipLibCheck": true` لإخفاء الأخطاء مؤقتًا إلى أن تُعالج في المشروع الأصلي.

#### `useDefineForClassFields` {#usedefineforclassfields}

- [توثيق TypeScript](https://www.typescriptlang.org/tsconfig#useDefineForClassFields)

ستكون القيمة الافتراضية `true` إذا كان الـ target في TypeScript هو `ES2022` أو أحدث، بما في ذلك `ESNext`. وهذا يتسق مع [سلوك TypeScript 4.3.2 وما بعده](https://github.com/microsoft/TypeScript/pull/42663).
أما الـ targets الأخرى في TypeScript فقيمتها الافتراضية `false`.

القيمة `true` هي سلوك وقت التشغيل (runtime) القياسي في ECMAScript.

إذا كنت تستخدم مكتبة تعتمد بشدة على حقول الأصناف (class)، فاحرص على معرفة الاستخدام الذي قصدته المكتبة لها.
ومع أن معظم المكتبات تتوقع `"useDefineForClassFields": true`، يمكنك ضبط `useDefineForClassFields` صراحةً على `false` إذا كانت مكتبتك لا تدعمه.

#### `target` {#target}

- [توثيق TypeScript](https://www.typescriptlang.org/tsconfig#target)

يتجاهل Vite قيمة `target` في `tsconfig.json`، وهو في ذلك يتبع سلوك [esbuild](https://esbuild.github.io/).

لتحديد الـ target أثناء التطوير، يمكن استخدام الخيار [`oxc.target`](/config/shared-options.html#oxc) الذي قيمته الافتراضية `esnext` لتقليل الـ transpilation إلى أدنى حد. وفي عمليات البناء، تكون للخيار [`build.target`](/config/build-options.html#build-target) أولوية أعلى من `oxc.target`، ويمكن ضبطه أيضًا عند الحاجة.

#### `emitDecoratorMetadata` {#emitdecoratormetadata}

- [توثيق TypeScript](https://www.typescriptlang.org/tsconfig#emitDecoratorMetadata)

هذا الخيار مدعوم جزئيًا فقط. فالدعم الكامل يتطلب استنتاج الأنواع (type inference) من مصرّف TypeScript، وهو غير مدعوم. لمزيد من التفاصيل، انظر [توثيق Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer/typescript.html#decorators).

#### `paths` {#paths}

- [توثيق TypeScript](https://www.typescriptlang.org/tsconfig/#paths)

يمكن تحديد [`resolve.tsconfigPaths: true`](/config/shared-options.md#resolve-tsconfigpaths) ليستخدم Vite الخيار `paths` في `tsconfig.json` عند عمل resolve للـ imports.

لاحظ أن هذه الميزة لها كلفة على الأداء، وأن [فريق TypeScript لا يشجّع على استخدام هذا الخيار لتغيير سلوك الأدوات الخارجية](https://www.typescriptlang.org/tsconfig/#paths:~:text=Note%20that%20this%20feature%20does%20not%20change%20how%20import%20paths%20are%20emitted%20by%20tsc%2C%20so%20paths%20should%20only%20be%20used%20to%20inform%20TypeScript%20that%20another%20tool%20has%20this%20mapping%20and%20will%20use%20it%20at%20runtime%20or%20when%20bundling.).

#### خيارات أخرى للمصرّف تؤثر في ناتج البناء {#other-compiler-options-affecting-the-build-result}

- [`extends`](https://www.typescriptlang.org/tsconfig#extends)
- [`importsNotUsedAsValues`](https://www.typescriptlang.org/tsconfig#importsNotUsedAsValues)
- [`preserveValueImports`](https://www.typescriptlang.org/tsconfig#preserveValueImports)
- [`verbatimModuleSyntax`](https://www.typescriptlang.org/tsconfig#verbatimModuleSyntax)
- [`jsx`](https://www.typescriptlang.org/tsconfig#jsx)
- [`jsxFactory`](https://www.typescriptlang.org/tsconfig#jsxFactory)
- [`jsxFragmentFactory`](https://www.typescriptlang.org/tsconfig#jsxFragmentFactory)
- [`jsxImportSource`](https://www.typescriptlang.org/tsconfig#jsxImportSource)
- [`experimentalDecorators`](https://www.typescriptlang.org/tsconfig#experimentalDecorators)

::: tip `skipLibCheck`
تأتي قوالب Vite الأولية وفيها `"skipLibCheck": true` افتراضيًا لتفادي فحص أنواع الـ dependencies، إذ قد تختار هذه الـ dependencies دعم إصدارات وإعدادات محددة من TypeScript فقط. يمكنك معرفة المزيد في [vuejs/vue-cli#5688](https://github.com/vuejs/vue-cli/pull/5688).
:::

### أنواع جهة العميل {#client-types}

الأنواع (type) الافتراضية في Vite مخصصة للـ Node.js API فيه. ولمحاكاة بيئة الشيفرة التي تعمل في جهة العميل (client) في تطبيق Vite، يمكنك إضافة `vite/client` إلى `compilerOptions.types` داخل `tsconfig.json`:

```json [tsconfig.json]
{
  "compilerOptions": {
    "types": ["vite/client", "some-other-global-lib"]
  }
}
```

لاحظ أنه إذا حُدّد [`compilerOptions.types`](https://www.typescriptlang.org/tsconfig#types)، فلن تُضمَّن في النطاق العام (scope) إلا هذه الـ packages (بدلًا من جميع الـ packages الظاهرة في ”@types“). وهذا موصى به منذ TS 5.9.

::: details استخدام توجيه الشرطات المائلة الثلاث

بدلًا من ذلك، يمكنك إضافة ملف تصريح بصيغة `d.ts`:

```typescript [vite-env.d.ts]
/// <reference types="vite/client" />
```

:::

يوفّر `vite/client` محاكاة الأنواع التالية:

- الـ imports للـ assets (مثل استيراد ملف `.svg`)
- أنواع [الثوابت (constant)](./env-and-mode#env-variables) التي يحقنها Vite في `import.meta.env`
- أنواع الـ [HMR API](./api-hmr) في `import.meta.hot`

::: tip
لتجاوز الأنواع الافتراضية، أضف ملف تعريفات أنواع (type definitions) يحتوي على الأنواع التي تريدها، ثم أضف مرجع الأنواع قبل `vite/client`.

فمثلًا، لجعل الـ default import لـ `*.svg` عبارة عن component في React:

- الملف `vite-env-override.d.ts` (الذي يحتوي على أنواعك):
  ```ts
  declare module '*.svg' {
    const content: React.FC<React.SVGProps<SVGElement>>
    export default content
  }
  ```
- إذا كنت تستخدم `compilerOptions.types`، فتأكد من تضمين الملف في `tsconfig.json`:
  ```json [tsconfig.json]
  {
    "include": ["src", "./vite-env-override.d.ts"]
  }
  ```
- إذا كنت تستخدم توجيهات الشرطات المائلة الثلاث، فحدّث الملف الذي يحتوي على المرجع إلى `vite/client` (وهو عادةً `vite-env.d.ts`):
  ```ts
  /// <reference types="./vite-env-override.d.ts" />
  /// <reference types="vite/client" />
  ```

:::

## HTML {#html}

تحتل ملفات HTML [مكان الصدارة](/guide/#index-html-and-project-root) في مشروع Vite، فهي الـ entry points لتطبيقك، مما يسهّل بناء تطبيقات الصفحة الواحدة و[التطبيقات متعددة الصفحات](/guide/build.html#multi-page-app).

يمكن الوصول مباشرةً إلى أي ملف HTML في جذر المشروع عبر مساره في المجلدات:

- `<root>/index.html` -> `http://localhost:5173/`
- `<root>/about.html` -> `http://localhost:5173/about.html`
- `<root>/blog/index.html` -> `http://localhost:5173/blog/index.html`

تُعالَج الـ assets المشار إليها في عناصر (element) HTML مثل `<script type="module" src>` و`<link href>` وتُضمَّن في الـ bundle ضمن التطبيق. وفيما يلي القائمة الكاملة بالعناصر المدعومة:

- `<audio src>`
- `<embed src>`
- `<img src>` و`<img srcset>`
- `<image href>` و`<image xlink:href>`
- `<input src>`
- `<link href>` و`<link imagesrcset>`
- `<object data>`
- `<script type="module" src>`
- `<source src>` و`<source srcset>`
- `<track src>`
- `<use href>` و`<use xlink:href>`
- `<video src>` و`<video poster>`
- `<meta content>`
  - فقط إذا طابقت السمة `name` إحدى القيم `msapplication-tileimage` أو `msapplication-square70x70logo` أو `msapplication-square150x150logo` أو `msapplication-wide310x150logo` أو `msapplication-square310x310logo` أو `msapplication-config` أو `twitter:image`
  - أو فقط إذا طابقت السمة `property` إحدى القيم `og:image` أو `og:image:url` أو `og:image:secure_url` أو `og:audio` أو `og:audio:secure_url` أو `og:video` أو `og:video:secure_url`

```html {4-5,8-9}
<!doctype html>
<html>
  <head>
    <link rel="icon" href="/favicon.ico" />
    <link rel="stylesheet" href="/src/styles.css" />
  </head>
  <body>
    <img src="/src/images/logo.svg" alt="logo" />
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

لاستثناء (opt out) عناصر معينة من معالجة HTML، يمكنك إضافة السمة `vite-ignore` إلى العنصر، وهذا مفيد عند الإشارة إلى assets خارجية أو إلى CDN.

## أطر العمل {#frameworks}

تحافظ جميع أطر العمل (framework) الحديثة على تكاملات مع Vite. ومعظم الـ plugins الخاصة بأطر العمل يصونها فريق كل إطار، باستثناء الـ plugins الرسمية لـ Vue وReact في Vite التي تُصان في منظمة vite:

- دعم Vue عبر [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue)
- دعم Vue JSX عبر [@vitejs/plugin-vue-jsx](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue-jsx)
- دعم React عبر [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react)
- دعم React باستخدام SWC عبر [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react-swc)
- دعم [React Server Components (RSC)](https://react.dev/reference/rsc/server-components) عبر [@vitejs/plugin-rsc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-rsc)

اطلع على [دليل الـ plugins](/plugins/) لمزيد من المعلومات.

## JSX {#jsx}

ملفات `.jsx` و`.tsx` مدعومة أيضًا دون إعداد. وتتولى الـ [Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer.html) كذلك الـ transpilation لـ JSX.

سيضبط إطار العمل (framework) الذي تختاره JSX دون إعداد منك (فمثلًا، ينبغي لمستخدمي Vue استخدام الـ plugin الرسمي [@vitejs/plugin-vue-jsx](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue-jsx)، الذي يوفّر ميزات خاصة بـ Vue 3 منها الـ HMR والـ resolution العام للـ components والتوجيهات (directive) والـ slots).

إذا كنت تستخدم JSX مع إطار عمل خاص بك، فيمكن ضبط `jsxFactory` و`jsxFragment` مخصصين عبر [الخيار `oxc`](/config/shared-options.md#oxc). فمثلًا، سيستخدم الـ plugin الخاص بـ Preact ما يلي:

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  oxc: {
    jsx: {
      importSource: 'preact',
    },
  },
})
```

لمزيد من التفاصيل، انظر [توثيق Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer/jsx.html).

يمكنك حقن الـ helpers الخاصة بـ JSX باستخدام `jsxInject` (وهو خيار خاص بـ Vite) لتفادي الـ imports اليدوية:

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  oxc: {
    jsxInject: `import React from 'react'`,
  },
})
```

## CSS {#css}

استيراد ملفات `.css` يحقن محتواها في الصفحة عبر وسم `<style>` مع دعم الـ HMR.

### تضمين `@import` وإعادة تأسيس المسارات {#import-inlining-and-rebasing}

يأتي Vite مضبوطًا مسبقًا لدعم تضمين `@import` في CSS عبر `postcss-import`. كما تُحترم الـ aliases في Vite داخل `@import` في CSS. إضافةً إلى ذلك، يعمل Vite دائمًا وتلقائيًا rebase لجميع مراجع `url()` في CSS لضمان سلامتها، حتى لو كانت الملفات المستوردة في مجلدات مختلفة.

وتُدعم الـ aliases في `@import` والـ rebasing للـ URLs في ملفات Sass وLess أيضًا (انظر [الـ pre-processors في CSS](#css-pre-processors)).

### PostCSS {#postcss}

إذا كان المشروع يحتوي على إعدادات PostCSS صالحة (بأي صيغة يدعمها [postcss-load-config](https://github.com/postcss/postcss-load-config)، مثل `postcss.config.js`)، فستُطبَّق تلقائيًا على جميع ملفات CSS المستوردة.

لاحظ أن الـ minification لـ CSS تعمل بعد PostCSS وتستخدم الخيار [`build.cssTarget`](/config/build-options.md#build-csstarget).

### CSS Modules {#css-modules}

أي ملف CSS ينتهي بـ `.module.css` يُعدّ [ملف CSS modules](https://github.com/css-modules/css-modules). واستيراد ملف كهذا يُرجع كائن (object) الـ module المقابل:

```css [example.module.css]
.red {
  color: red;
}
```

```js twoslash
import 'vite/client'
// ---cut---
import classes from './example.module.css'
document.getElementById('foo').className = classes.red
```

يمكن ضبط سلوك CSS modules عبر [الخيار `css.modules`](/config/shared-options.md#css-modules).

إذا ضُبط `css.modules.localsConvention` لتفعيل الأسماء المحلية بصيغة camelCase (مثل `localsConvention: 'camelCaseOnly'`)، فيمكنك أيضًا استخدام الـ named imports:

```js twoslash
import 'vite/client'
// ---cut---
// .apply-color -> applyColor
import { applyColor } from './example.module.css'
document.getElementById('foo').className = applyColor
```

### الـ pre-processors في CSS {#css-pre-processors}

بما أن Vite يستهدف المتصفحات الحديثة فقط، يُنصح باستخدام متغيرات (variable) CSS native مع plugins لـ PostCSS تنفّذ مسودات CSSWG (مثل [postcss-nesting](https://github.com/csstools/postcss-plugins/tree/main/plugins/postcss-nesting))، وكتابة CSS عادي متوافق مع المعايير المستقبلية.

ومع ذلك، يوفّر Vite دعمًا مدمجًا لملفات `.scss` و`.sass` و`.less` و`.styl` و`.stylus`. لا حاجة إلى تثبيت plugins خاصة بـ Vite لها، لكن يجب تثبيت الـ pre-processor نفسه:

```bash
# .scss and .sass
npm add -D sass-embedded # recommended for performance
npm add -D sass # if the platform is not supported

# .less
npm add -D less

# .styl and .stylus
npm add -D stylus
```

إذا كنت تستخدم Vue single file components، فهذا يفعّل تلقائيًا أيضًا `<style lang="sass">` وما شابهه.

يحسّن Vite الـ resolution لـ `@import` في Sass وLess بحيث تُحترم الـ aliases في Vite أيضًا. وإضافةً إلى ذلك، يعمل Vite تلقائيًا rebase لمراجع `url()` النسبية (relative) داخل ملفات Sass/Less المستوردة والموجودة في مجلدات مختلفة عن الملف الجذر لضمان سلامتها. أما الـ rebasing لمراجع `url()` التي تبدأ بمتغير أو بـ interpolation فغير مدعوم بسبب قيود الـ API في هذه الأدوات.

ولا يدعم Stylus الـ aliases في `@import` ولا الـ rebasing للـ URLs بسبب قيود الـ API فيه.

يمكنك أيضًا استخدام CSS modules مع الـ pre-processors بإضافة `.module` قبل امتداد الملف، مثل `style.module.scss`.

### تعطيل حقن CSS في الصفحة {#disabling-css-injection-into-the-page}

يمكن إيقاف الحقن التلقائي لمحتوى CSS عبر معامل (parameter) الـ query المسمّى `?inline`. وفي هذه الحالة تُرجَع سلسلة نصية (string) من CSS بعد معالجتها بوصفها الـ default export للـ module كالمعتاد، لكن الأنماط لا تُحقن في الصفحة.

```js twoslash
import 'vite/client'
// ---cut---
import './foo.css' // will be injected into the page
import otherStyles from './bar.css?inline' // will not be injected
```

::: tip ملاحظة
أُزيلت الـ default imports والـ named imports من ملفات CSS (مثل `import style from './foo.css'`) منذ Vite 5. استخدم الـ query المسمّى `?inline` بدلًا منها.
:::

### Lightning CSS {#lightning-css}

يستخدم Vite افتراضيًا [Lightning CSS](https://lightningcss.dev/) لعمل minify لـ CSS في عمليات البناء للإنتاج. لكن PostCSS ما زال مستخدمًا في بقية معالجات CSS.

وهناك دعم تجريبي (experimental) لاستخدام Lightning CSS في معالجة CSS بالكامل. يمكنك تفعيله صراحةً (opt in) بإضافة [`css.transformer: 'lightningcss'`](../config/shared-options.md#css-transformer).

ولضبطه، يمكنك تمرير خيارات Lightning CSS إلى خيار الإعدادات [`css.lightningcss`](../config/shared-options.md#css-lightningcss). ولضبط CSS Modules، ينبغي استخدام [`css.lightningcss.cssModules`](https://lightningcss.dev/css-modules.html) بدلًا من [`css.modules`](../config/shared-options.md#css-modules) (الذي يضبط طريقة تعامل PostCSS مع CSS modules).

## التعامل مع الـ assets الثابتة {#static-assets}

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq/~05pq?via=vite" title="Static Assets in Vite">شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية)</ScrimbaLink>

استيراد asset ثابت يُرجع الـ URL العام بعد الـ resolve عند تقديمه:

```js twoslash
import 'vite/client'
// ---cut---
import imgUrl from './img.png'
document.getElementById('hero-img').src = imgUrl
```

يمكن للـ queries الخاصة تعديل طريقة تحميل الـ assets:

```js twoslash
import 'vite/client'
// ---cut---
// Explicitly load assets as URL (automatically inlined depending on the file size)
import assetAsURL from './asset.js?url'
```

```js twoslash
import 'vite/client'
// ---cut---
// Load assets as strings
import assetAsString from './shader.glsl?raw'
```

```js twoslash
import 'vite/client'
// ---cut---
// Load Web Workers
import Worker from './worker.js?worker'
```

```js twoslash
import 'vite/client'
// ---cut---
// Web Workers inlined as base64 strings at build time
import InlineWorker from './worker.js?worker&inline'
```

لمزيد من التفاصيل، انظر [التعامل مع الـ assets الثابتة](./assets).

## JSON {#json}

يمكن استيراد ملفات JSON مباشرةً، والـ named imports مدعومة أيضًا:

```js twoslash
import 'vite/client'
// ---cut---
// import the entire object
import json from './example.json'
// import a root field as named exports - helps with tree-shaking!
import { field } from './example.json'
```

## الـ Glob Import {#glob-import}

يدعم Vite استيراد عدة modules من نظام الملفات عبر الدالة الخاصة `import.meta.glob`:

```js twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/*.js')
```

سيتحوّل ما سبق إلى ما يلي:

```js
// code produced by vite
const modules = {
  './dir/bar.js': () => import('./dir/bar.js'),
  './dir/foo.js': () => import('./dir/foo.js'),
}
```

يمكنك بعد ذلك المرور على مفاتيح (key) الكائن `modules` للوصول إلى الـ modules المقابلة:

```js
for (const path in modules) {
  modules[path]().then((mod) => {
    console.log(path, mod)
  })
}
```

تُحمَّل الملفات المطابقة افتراضيًا بـ lazy loading عبر dynamic import، وتُقسَّم إلى chunks منفصلة أثناء البناء. وإذا أردت استيراد جميع الـ modules مباشرةً (مثلًا لأنك تعتمد على تطبيق الـ side effects في هذه الـ modules أولًا)، فيمكنك تمرير `{ eager: true }` وسيطًا ثانيًا (argument):

```js twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/*.js', { eager: true })
```

سيتحوّل ما سبق إلى ما يلي:

```js
// code produced by vite
import * as __vite_glob_0_0 from './dir/bar.js'
import * as __vite_glob_0_1 from './dir/foo.js'
const modules = {
  './dir/bar.js': __vite_glob_0_0,
  './dir/foo.js': __vite_glob_0_1,
}
```

### أنماط متعددة {#multiple-patterns}

يمكن أن يكون الوسيط (argument) الأول مصفوفة (array) من أنماط (pattern) glob، مثل

```js twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob(['./dir/*.js', './another/*.js'])
```

### الأنماط السالبة {#negative-patterns}

الأنماط (pattern) السالبة في glob مدعومة أيضًا (وتبدأ بـ `!`). ولاستبعاد بعض الملفات من النتيجة، يمكنك إضافة أنماط استبعاد إلى الوسيط (argument) الأول:

```js twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob(['./dir/*.js', '!**/bar.js'])
```

```js
// code produced by vite
const modules = {
  './dir/foo.js': () => import('./dir/foo.js'),
}
```

#### الـ named imports {#named-imports}

يمكن استيراد أجزاء من الـ modules فقط باستخدام الخيار `import`.

```ts twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/*.js', { import: 'setup' })
```

```ts
// code produced by vite
const modules = {
  './dir/bar.js': () => import('./dir/bar.js').then((m) => m.setup),
  './dir/foo.js': () => import('./dir/foo.js').then((m) => m.setup),
}
```

وعند دمجه مع `eager` يمكن حتى تفعيل الـ tree-shaking لهذه الـ modules.

```ts twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/*.js', {
  import: 'setup',
  eager: true,
})
```

```ts
// code produced by vite:
import { setup as __vite_glob_0_0 } from './dir/bar.js'
import { setup as __vite_glob_0_1 } from './dir/foo.js'
const modules = {
  './dir/bar.js': __vite_glob_0_0,
  './dir/foo.js': __vite_glob_0_1,
}
```

اضبط `import` على `default` لاستيراد الـ default export.

```ts twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/*.js', {
  import: 'default',
  eager: true,
})
```

```ts
// code produced by vite:
import { default as __vite_glob_0_0 } from './dir/bar.js'
import { default as __vite_glob_0_1 } from './dir/foo.js'
const modules = {
  './dir/bar.js': __vite_glob_0_0,
  './dir/foo.js': __vite_glob_0_1,
}
```

#### الـ queries المخصصة {#custom-queries}

يمكنك أيضًا استخدام الخيار `query` لتمرير queries إلى الـ imports، مثلًا لاستيراد الـ assets [كسلسلة نصية (string)](/guide/assets.html#importing-asset-as-string) أو [كـ URL](/guide/assets.html#importing-asset-as-url):

```ts twoslash
import 'vite/client'
// ---cut---
const moduleStrings = import.meta.glob('./dir/*.svg', {
  query: '?raw',
  import: 'default',
})
const moduleUrls = import.meta.glob('./dir/*.svg', {
  query: '?url',
  import: 'default',
})
```

```ts
// code produced by vite:
const moduleStrings = {
  './dir/bar.svg': () => import('./dir/bar.svg?raw').then((m) => m['default']),
  './dir/foo.svg': () => import('./dir/foo.svg?raw').then((m) => m['default']),
}
const moduleUrls = {
  './dir/bar.svg': () => import('./dir/bar.svg?url').then((m) => m['default']),
  './dir/foo.svg': () => import('./dir/foo.svg?url').then((m) => m['default']),
}
```

ويمكنك أيضًا تمرير queries مخصصة لتستهلكها plugins أخرى:

```ts twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/*.js', {
  query: { foo: 'bar', bar: true },
})
```

#### المسار الأساسي {#base-path}

يمكنك أيضًا استخدام الخيار `base` لتحديد المسار الأساسي للـ imports:

```ts twoslash
import 'vite/client'
// ---cut---
const modulesWithBase = import.meta.glob('./**/*.js', {
  base: './base',
})
```

```ts
// code produced by vite:
const modulesWithBase = {
  './dir/foo.js': () => import('./base/dir/foo.js'),
  './dir/bar.js': () => import('./base/dir/bar.js'),
}
```

لا يمكن أن يكون الخيار base إلا مسار مجلد نسبيًا (relative) إلى الملف المستورِد، أو مطلقًا (absolute) بالنسبة إلى جذر المشروع. ولا تُدعم الـ aliases ولا الـ virtual modules.

ولا تُفسَّر على أنها نسبية إلى المسار الأساسي بعد الـ resolve إلا أنماط glob التي هي مسارات نسبية.

وتُعدَّل جميع مفاتيح الـ modules الناتجة لتكون نسبية إلى المسار الأساسي إن وُجد.

#### المطابقة الحساسة لحالة الأحرف {#case-sensitive-matching}

افتراضيًا، تكون مطابقة أنماط glob حساسة لحالة الأحرف. ويمكنك استخدام الخيار `caseSensitive` لتغيير هذا السلوك:

```ts twoslash
import 'vite/client'
// ---cut---
const modules = import.meta.glob('./dir/module*.js', {
  caseSensitive: false,
})
```

مع `caseSensitive: false`، سيطابق الـ glob الملفات بغض النظر عن حالة الأحرف (فمثلًا، سيطابق `module*.js` الملفات `Module.js` و`module.js` و`MODULE.js` جميعها).

### محاذير الـ Glob Import {#glob-import-caveats}

لاحظ ما يلي:

- هذه ميزة خاصة بـ Vite وليست من معايير الويب أو ES.
- تُعامل أنماط (pattern) glob معاملة الـ import specifiers: يجب أن تكون إما نسبية (relative) (تبدأ بـ `./`) أو مطلقة (absolute) (تبدأ بـ `/` ويعمل Vite resolve لها نسبةً إلى جذر المشروع) أو مسارًا يستخدم alias (انظر [الخيار `resolve.alias`](/config/shared-options.md#resolve-alias)).
- يجري Vite مطابقة glob عبر [`tinyglobby`](https://github.com/SuperchupuDev/tinyglobby)، فاطلع على توثيقه لمعرفة [أنماط glob المدعومة](https://superchupu.dev/tinyglobby/comparison).
- ويجب أن تنتبه أيضًا إلى أن جميع الوسائط (argument) في `import.meta.glob` يجب أن **تُمرَّر كقيم حرفية (literal)**. فلا يمكنك استخدام متغيرات (variable) أو تعبيرات فيها.

## الـ Dynamic Import {#dynamic-import}

على غرار [الـ glob import](#glob-import)، يدعم Vite أيضًا الـ dynamic import مع المتغيرات (variable).

```ts
const module = await import(`./dir/${file}.js`)
```

لاحظ أن المتغيرات تمثّل أسماء ملفات بعمق مستوى واحد فقط. فإذا كانت قيمة `file` هي `'foo/bar'`، فسيفشل الـ import. وللاستخدامات الأكثر تقدمًا، يمكنك الاستعانة بميزة [الـ glob import](#glob-import).

ولاحظ أيضًا أن الـ dynamic import يجب أن يطابق القواعد التالية لكي يدخل في الـ bundle:

- يجب أن تبدأ الـ imports بـ `./` أو `../` أو `#`: فـ ``import(`./dir/${foo}.js`)`` صالح،
  أما ``import(`${foo}.js`)`` فغير صالح.
- يجب أن تنتهي الـ imports بامتداد ملف: فـ ``import(`./dir/${foo}.js`)`` صالح،
  أما ``import(`./dir/${foo}`)`` فغير صالح.
- يجب أن تحدد الـ imports إلى المجلد نفسه نمطًا (pattern) لاسم الملف: فـ ``import(`./prefix-${foo}.js`)`` صالح،
  أما ``import(`./${foo}.js`)`` فغير صالح.

تُفرض هذه القواعد لمنع استيراد ملفات لم يُقصد تضمينها في الـ bundle بالخطأ. فمثلًا، لولا هذه القواعد لأدخل `import(foo)` في الـ bundle كل ما في نظام الملفات.

## WebAssembly {#webassembly}

يدعم Vite استيراد ملفات `.wasm` المصرَّفة مسبقًا بطريقتين: مباشرةً بوصفها [ES module](#esm-integration) عندما تحتاج فقط إلى الـ exports الخاصة بالـ module، أو عبر [`?init`](#manual-initialization) عندما تحتاج إلى تحكم صريح في الإنشاء (instantiation).

### الـ ESM Integration {#esm-integration}

يمكن استيراد ملف `.wasm` مباشرةً. يقرأ Vite الـ imports والـ exports الخاصة بالـ module من الملف الثنائي، وينشئ نسخة (instance) منه، ثم يعيد إتاحة الـ exports الخاصة به بوصفها named exports في ES module:

```js
import { add } from './add.wasm'

console.log(add(1, 2)) // 3
```

إذا كان الـ module في WebAssembly يعلن عن imports خاصة به، فيعمل Vite resolve لها من modules JavaScript. يُعامل اسم الـ module في كل import بوصفه import specifier (يعمل Vite resolve له نسبةً إلى ملف `.wasm`)، وتُوصَّل الأعضاء المطلوبة بالنسخة تلقائيًا.

يتبع هذا [مقترح WebAssembly/ES Module Integration](https://github.com/WebAssembly/esm-integration). ولأن الـ module في WebAssembly يُنشأ بصورة غير متزامنة (asynchronous)، فإن ملف `.wasm` المستورَد مباشرةً يتصرف كـ module غير متزامن ويتطلب دعم `await` على المستوى الأعلى (top-level).

تُصرَّف الـ modules مع تفعيل مقترحي [JS String Builtins](https://github.com/WebAssembly/js-string-builtins) و[Imported String Constants](https://github.com/WebAssembly/js-string-builtins)، بما يطابق loader الخاص بـ WebAssembly/ES Module Integration.

::: tip دعم TypeScript

بما أن أنواع (type) ملفات `.wasm` غير معروفة، سيعرض TypeScript أخطاء مثل `Module '"*.wasm"' has no exported member 'add'`. ولإصلاح ذلك، فعّل [`allowArbitraryExtensions`](https://www.typescriptlang.org/tsconfig/#allowArbitraryExtensions) في `tsconfig.json` وأنشئ ملف تصريح بجوار ملف `.wasm`. وعند تفعيل `allowArbitraryExtensions`، سيبحث TypeScript عن ملف تصريح باسم `{filename}.d.wasm.ts` عند عمل resolve لـ import من ملف `.wasm`. فمثلًا، للملف `add.wasm` أنشئ `add.d.wasm.ts`:

```ts [add.d.wasm.ts]
export function add(a: number, b: number): number
```

:::

::: details دعم الـ Source Phase Imports

#### الـ Source Phase Imports {#source-phase-imports}

يعرّف مقترح الـ ESM Integration أيضًا [source phase imports](https://github.com/tc39/proposal-source-phase-imports) لملفات `.wasm`، وتمنحك [`WebAssembly.Module`](https://developer.mozilla.org/en-US/docs/WebAssembly/JavaScript_interface/Module) المصرَّفة دون إنشاء نسخة (instance) منها، وتترك الإنشاء كله لك. وهذه هي الطريقة القياسية للتحكم في الإنشاء، وستكون البديل الموصى به لـ [`?init`](#manual-initialization) بعد إصدار [TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-beta/#source-phase-imports) بصورة مستقرة:

```js
import source mod from './example.wasm'

// `mod` is a `WebAssembly.Module`; instantiate it whenever (and however) you like
const instance = await WebAssembly.instantiate(mod)
instance.exports.test()
```

ولأنك أنت من يملك `WebAssembly.Instance`، يمكنك تلبية الـ imports الخاصة بالـ module وإنشاء نسخ منه بعدد ما تحتاج:

```js
import source mod from './example.wasm'

const instance = await WebAssembly.instantiate(mod, {
  './imports.js': {
    someFunc: () => {
      /* ... */
    },
  },
})
```

وتُحَلّ الصيغة الديناميكية (dynamic) إلى `WebAssembly.Module` أيضًا:

```js
const mod = await import.source('./example.wasm')
```

:::

### التهيئة اليدوية {#manual-initialization}

عندما تحتاج إلى التحكم في وقت إنشاء الـ module وطريقته، استورده باستخدام `?init`. سيكون الـ default export دالة (function) تهيئة تُرجع Promise يحمل الـ [`WebAssembly.Instance`](https://developer.mozilla.org/en-US/docs/WebAssembly/JavaScript_interface/Instance):

```js twoslash
import 'vite/client'
// ---cut---
import init from './example.wasm?init'

init().then((instance) => {
  instance.exports.test()
})
```

ويمكن لدالة التهيئة أن تأخذ أيضًا importObject يُمرَّر إلى [`WebAssembly.instantiate`](https://developer.mozilla.org/en-US/docs/WebAssembly/JavaScript_interface/instantiate) وسيطًا (argument) ثانيًا:

```js twoslash
import 'vite/client'
import init from './example.wasm?init'
// ---cut---
init({
  imports: {
    someFunc: () => {
      /* ... */
    },
  },
}).then(() => {
  /* ... */
})
```

في البناء للإنتاج، تُضمَّن (inline) ملفات `.wasm` الأصغر من `assetsInlineLimit` على شكل سلاسل نصية (string) بصيغة base64. أما غير ذلك فتُعامل بوصفها [asset ثابت](./assets) وتُجلب عند الطلب.

::: warning في البناء للـ SSR، لا تُدعم إلا بيئات التشغيل المتوافقة مع Node.js

لعدم وجود طريقة عامة لتحميل ملف، يعتمد التنفيذ الداخلي للـ imports المباشرة لملفات `.wasm` والـ source phase imports و`.wasm?init` على الـ module المسمّى `node:fs`. وهذا يعني أن هذه الميزات لن تعمل في البناء للـ SSR إلا في بيئات التشغيل (runtime) المتوافقة مع Node.js.

:::

### الوصول إلى الـ WebAssembly Module {#accessing-the-webassembly-module}

إذا احتجت إلى الوصول إلى الكائن `Module`، مثلًا لإنشاء عدة نسخ (instance) منه، فاستخدم [الـ explicit URL import](./assets#explicit-url-imports) لعمل resolve للـ asset، ثم نفّذ الإنشاء:

```js twoslash
import 'vite/client'
// ---cut---
import wasmUrl from 'foo.wasm?url'

const main = async () => {
  const responsePromise = fetch(wasmUrl)
  const { module, instance } =
    await WebAssembly.instantiateStreaming(responsePromise)
  /* ... */
}

main()
```

## الـ Web Workers {#web-workers}

### الاستيراد باستخدام الـ constructors {#import-with-constructors}

يمكن استيراد سكربت web worker باستخدام [`new Worker()`](https://developer.mozilla.org/en-US/docs/Web/API/Worker/Worker) و[`new SharedWorker()`](https://developer.mozilla.org/en-US/docs/Web/API/SharedWorker/SharedWorker). وبالمقارنة مع اللواحق (suffix) الخاصة بالـ worker، فإن هذه الصياغة (syntax) أقرب إلى المعايير وهي الطريقة **الموصى بها** لإنشاء الـ workers.

```ts
const worker = new Worker(new URL('./worker.js', import.meta.url))
```

يقبل الـ constructor الخاص بالـ worker خيارات أيضًا، ويمكن استخدامها لإنشاء workers من نوع "module":

```ts
const worker = new Worker(new URL('./worker.js', import.meta.url), {
  type: 'module',
})
```

لن يعمل اكتشاف الـ worker إلا إذا استُخدم الـ constructor المسمّى `new URL()` مباشرةً داخل تصريح `new Worker()`. وإلا فسيُعامل بوصفه [URL لـ asset ثابت](./assets#new-url-url-import-meta-url). وإضافةً إلى ذلك، يجب أن تكون جميع معاملات (parameter) الخيارات قيمًا ثابتة (static)، أي سلاسل نصية (string) حرفية.

### الاستيراد باستخدام لواحق الـ query {#import-with-query-suffixes}

يمكن استيراد سكربت web worker مباشرةً بإلحاق `?worker` أو `?sharedworker` بطلب (request) الـ import. وسيكون الـ default export هو constructor مخصصًا للـ worker:

```js twoslash
import 'vite/client'
// ---cut---
import MyWorker from './worker?worker'

const worker = new MyWorker()
```

ويمكن لسكربت الـ worker أيضًا استخدام عبارات `import` الخاصة بـ ESM بدلًا من `importScripts()`. **ملاحظة**: أثناء التطوير يعتمد هذا على [دعم المتصفح المباشر](https://caniuse.com/?search=module%20worker)، أما في البناء للإنتاج فيُزال أثناء التصريف (compile).

افتراضيًا، يُصدَر سكربت الـ worker بوصفه chunk منفصلًا في البناء للإنتاج. وإذا أردت تضمين الـ worker على شكل سلاسل نصية (string) بصيغة base64، فأضف الـ query المسمّى `inline`:

```js twoslash
import 'vite/client'
// ---cut---
import MyWorker from './worker?worker&inline'
```

وإذا أردت الحصول على الـ worker بوصفه URL، فأضف الـ query المسمّى `url`:

```js twoslash
import 'vite/client'
// ---cut---
import MyWorker from './worker?worker&url'
```

انظر [خيارات الـ worker](/config/worker-options.md) للتفاصيل حول ضبط الـ bundling لجميع الـ workers.

## سياسة أمان المحتوى (CSP) {#content-security-policy-csp}

لنشر CSP، يجب ضبط توجيهات (directive) أو إعدادات معينة بسبب الآلية الداخلية في Vite.

### [`'nonce-{RANDOM}'`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/Sources#nonce-base64-value) {#nonce-random}

عندما يُضبط [`html.cspNonce`](/config/shared-options#html-cspnonce)، يضيف Vite السمة nonce بالقيمة المحددة إلى أي وسم `<script>` و`<style>`، وكذلك إلى وسوم `<link>` الخاصة بملفات الأنماط (stylesheet) والتحميل المسبق للـ modules. وإضافةً إلى ذلك، يحقن Vite عند ضبط هذا الخيار وسم meta (`<meta property="csp-nonce" nonce="PLACEHOLDER" />`).

وسيستخدم Vite قيمة الـ nonce في وسم meta الذي يحمل `property="csp-nonce"` كلما لزم ذلك، أثناء التطوير وبعد البناء على السواء.

:::warning
احرص على استبدال العنصر النائب (placeholder) بقيمة فريدة لكل طلب (request). فهذا مهم لمنع تجاوز سياسة المورد، وهو أمر يسهل تنفيذه بخلاف ذلك.
:::

### [`data:`](<https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/Sources#scheme-source:~:text=schemes%20(not%20recommended).-,data%3A,-Allows%20data%3A>) {#data}

افتراضيًا، يضمّن Vite (inline) الـ assets الصغيرة بصيغة data URIs أثناء البناء. ولذلك يلزم إما السماح بـ `data:` في التوجيهات (directive) المرتبطة (مثل [`img-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/img-src) و[`font-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/font-src))، أو تعطيل ذلك بضبط [`build.assetsInlineLimit: 0`](/config/build-options#build-assetsinlinelimit).

:::warning
لا تسمح بـ `data:` في [`script-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/script-src). فذلك سيسمح بحقن سكربتات عشوائية.
:::

## الترخيص {#license}

يمكن لـ Vite توليد ملف يضم تراخيص جميع الـ dependencies المستخدمة في البناء عبر الخيار [`build.license`](/config/build-options.md#build-license). ويمكن استضافة هذا الملف لعرض الـ dependencies التي يستخدمها التطبيق والإقرار بها.

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    license: true,
  },
})
```

سيولّد هذا ملف `.vite/license.md` بمحتوى قد يبدو كما يلي:

```md
# Licenses

The app bundles dependencies which contain the following licenses:

## dep-1 - 1.2.3 (CC0-1.0)

CC0 1.0 Universal

...

## dep-2 - 4.5.6 (MIT)

MIT License

...
```

ولتقديم الملف من مسار مختلف، يمكنك تمرير `{ fileName: 'license.md' }` مثلًا، فيُقدَّم عندئذٍ على `https://example.com/license.md`. انظر توثيق [`build.license`](/config/build-options.md#build-license) لمزيد من المعلومات.

## تحسينات البناء {#build-optimizations}

> تُطبَّق التحسينات المذكورة أدناه تلقائيًا ضمن عملية البناء، باستثناء ميزة chunk import map التجريبية (experimental)، ولا حاجة إلى إعداد صريح لها ما لم ترد تعطيلها.

### الـ code splitting لملفات CSS {#css-code-splitting}

يستخرج Vite تلقائيًا ملفات CSS التي تستخدمها الـ modules في chunk غير متزامن (async)، ويولّد لها ملفًا منفصلًا. ويُحمَّل ملف CSS تلقائيًا عبر وسم `<link>` عند تحميل الـ async chunk المرتبط به، ويُضمن ألا يُنفَّذ (evaluate) الـ async chunk إلا بعد تحميل CSS، لتفادي [FOUC](https://en.wikipedia.org/wiki/Flash_of_unstyled_content#:~:text=A%20flash%20of%20unstyled%20content,before%20all%20information%20is%20retrieved.).

وإذا فضّلت استخراج كل CSS في ملف واحد، فيمكنك تعطيل الـ code splitting لملفات CSS بضبط [`build.cssCodeSplit`](/config/build-options.md#build-csscodesplit) على `false`.

### توليد توجيهات الـ preload {#preload-directives-generation}

يولّد Vite تلقائيًا توجيهات (directive) `<link rel="modulepreload">` للـ entry chunks وللـ imports المباشرة فيها داخل ملف HTML الناتج عن البناء.

### تحسين تحميل الـ async chunks {#async-chunk-loading-optimization}

في التطبيقات الواقعية، كثيرًا ما يولّد Rollup chunks "مشتركة"، أي شيفرة مشتركة بين اثنتين أو أكثر من الـ chunks الأخرى. ومع الـ dynamic imports، من الشائع جدًا أن ينشأ السيناريو التالي:

<script setup>
import graphSvg from '../images/graph.svg?raw'
</script>
<svg-image :svg="graphSvg" />

في السيناريوهات غير المحسّنة، عند استيراد الـ async chunk المسمّى `A`، سيضطر المتصفح إلى طلب `A` وتحليله قبل أن يعرف أنه يحتاج أيضًا إلى الـ chunk المشترك `C`. وينتج عن ذلك round trip إضافي على الشبكة:

```
Entry ---> A ---> C
```

يعيد Vite تلقائيًا كتابة استدعاءات الـ dynamic import المقسّمة (code-split) بإضافة خطوة preload، بحيث يُجلب `C` **بالتوازي** عند طلب `A`:

```
Entry ---> (A + C)
```

وقد يحتوي `C` على imports أخرى، مما ينتج عنه round trips أكثر في السيناريو غير المحسّن. ويتتبع تحسين Vite جميع الـ imports المباشرة ليلغي الـ round trips كليًا مهما بلغ عمق الـ imports.

### تحسين الـ Chunk Import Map {#chunk-import-map-optimization}

لتحسين نسبة إصابة الـ cache للـ chunks، يمكن لـ Vite إنشاء import map للـ chunks. وهذا يمنع مشكلة إبطال الـ cache المتتالي، وهي مشكلة في ES Modules.

فمثلًا، لنفترض السيناريو التالي:

```
Entry --> A ---> C
```

إذا تحدّث `C`، فإن الـ chunk الوحيد الذي يلزم إبطاله بطبيعة الحال هو `C`. لكن إذا كان `A` يشير إلى `C` عبر URL عادي في static import (أي أن الـ hash الخاص بـ `C` مضمّن في الـ URL)، فإن محتوى `A` يتغير، ولذلك يلزم إبطال `A` أيضًا. وينطبق الأمر نفسه على `Entry`.

وباستخدام ميزة import maps يمكن تفادي هذه المشكلة. فعند تفعيل هذا التحسين، ينشئ Vite import map يربط معرّف (ID) كل chunk بالـ URL الخاص به، ويستخدم معرّف الـ chunk في عبارات الـ import بدلًا من الـ URL. وبهذه الطريقة، عند تحديث chunk لا يلزم إبطال سوى الـ chunk المحدَّث، بينما لا تُبطَل الـ chunks التي تشير إليها.

لاحظ أن هذا التحسين لا ينطبق حاليًا على CSS والـ assets. فإذا حدّثت asset، فستُبطَل الـ chunks التي تشير إليه. ومع ذلك، لن يكون الإبطال متتاليًا، ولن يُبطَل الـ chunk الذي يستورد الـ chunk المُبطَل.

لتفعيل هذه الميزة، اضبط [`build.chunkImportMap`](/config/build-options.md#build-chunkimportmap) على `true`.
