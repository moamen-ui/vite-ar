# متغيرات البيئة والأوضاع {#env-variables-and-modes}

يكشف Vite عن بعض الثوابت (constant) ضمن الكائن (object) الخاص `import.meta.env`. وتُعرَّف هذه الثوابت كمتغيرات (variable) عامة أثناء التطوير، وتُستبدل بقيمها بشكل ثابت وقت البناء (build time) ليكون الـ tree-shaking فعّالًا.

:::details مثال

```js
if (import.meta.env.DEV) {
  // code inside here will be tree-shaken in production builds
  console.log('Dev mode')
}
```

:::

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq/~05an?via=vite" title="متغيرات البيئة في Vite">شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية)</ScrimbaLink>

## الثوابت المدمجة {#built-in-constants}

تتوفر بعض الثوابت المدمجة في جميع الحالات:

- **`import.meta.env.MODE`**: {string} [الوضع](#modes) الذي يعمل به التطبيق.

- **`import.meta.env.BASE_URL`**: {string} الـ URL الأساسي الذي يُقدَّم منه التطبيق. ويُحدَّد بحسب [الخيار `base`](/config/shared-options.md#base).

- **`import.meta.env.PROD`**: {boolean} هل يعمل التطبيق في الإنتاج (أي تشغيل الـ dev server مع `NODE_ENV='production'`، أو تشغيل تطبيق بُني مع `NODE_ENV='production'`).

- **`import.meta.env.DEV`**: {boolean} هل يعمل التطبيق في التطوير (وهو دائمًا عكس `import.meta.env.PROD`)

- **`import.meta.env.SSR`**: {boolean} هل يعمل التطبيق على [الخادم](./ssr.md#conditional-logic).

## متغيرات البيئة {#env-variables}

يكشف Vite تلقائيًا عن متغيرات البيئة (environment variable) ضمن الكائن `import.meta.env` على هيئة سلاسل نصية (string).

وتُكشف المتغيرات التي تبدأ بالبادئة `VITE_` في الشيفرة المصدرية من جهة العميل (client) بعد الـ bundling بواسطة Vite. ولمنع تسريب متغيرات البيئة إلى العميل عن غير قصد، تجنّب استخدام هذه البادئة. فمثلًا، لنفترض الملف التالي:

```[.env]
VITE_SOME_KEY=123
DB_PASSWORD=foobar
```

ستُكشف على العميل القيمة المحلَّلة للمتغير `VITE_SOME_KEY` وهي `"123"`، أما قيمة `DB_PASSWORD` فلن تُكشف. ويمكنك اختبار ذلك بإضافة ما يلي إلى شيفرتك:

```js
console.log(import.meta.env.VITE_SOME_KEY) // "123"
console.log(import.meta.env.DB_PASSWORD) // undefined
```

وإذا أردت تخصيص بادئة متغيرات البيئة، فانظر الخيار [envPrefix](/config/shared-options.html#envprefix).

:::tip تحليل متغيرات البيئة
كما يظهر أعلاه، `VITE_SOME_KEY` رقم لكنه يُرجع سلسلة نصية عند تحليله. وينطبق الأمر نفسه على متغيرات البيئة المنطقية (boolean). احرص على التحويل إلى النوع (type) المطلوب عند استخدامه في شيفرتك.
:::

:::warning حماية الأسرار

لا ينبغي أن تحتوي المتغيرات `VITE_*` على معلومات حساسة مثل مفاتيح الـ API. فقيم هذه المتغيرات تُضمَّن في شيفرتك المصدرية وقت البناء (build time). وفي عمليات النشر للإنتاج، فكّر في استخدام خادم backend أو دوال (function) serverless/edge لحماية الأسرار بالشكل الصحيح.

:::

### ملفات `.env` {#env-files}

يستخدم Vite الأداة [dotenv](https://github.com/motdotla/dotenv) لتحميل متغيرات بيئة (environment variable) إضافية من الملفات التالية الموجودة في [مجلد البيئة](/config/shared-options.md#envdir):

```
.env                # loaded in all cases
.env.local          # loaded in all cases, ignored by git
.env.[mode]         # only loaded in specified mode
.env.[mode].local   # only loaded in specified mode, ignored by git
```

:::tip أولويات تحميل متغيرات البيئة

يتقدم ملف البيئة الخاص بوضع معيّن (مثل `.env.production`) في الأولوية على الملف العام (مثل `.env`).

يحمّل Vite دائمًا الملفين `.env` و`.env.local` إضافةً إلى الملف الخاص بالوضع `.env.[mode]`. وتتقدم المتغيرات المعرَّفة في الملفات الخاصة بالأوضاع على المعرَّفة في الملفات العامة، لكن المتغيرات المعرَّفة في `.env` أو `.env.local` فقط تبقى متاحة في البيئة.

وإضافةً إلى ذلك، فإن لمتغيرات البيئة الموجودة أصلًا عند تشغيل Vite أعلى أولوية، ولن تستبدلها ملفات `.env`. مثال ذلك تشغيل `VITE_SOME_KEY=123 vite build`.

تُحمَّل ملفات `.env` عند بدء تشغيل Vite. أعد تشغيل الخادم بعد إجراء أي تغييرات.

:::

:::warning لمستخدمي Bun

عند استخدام [Bun](https://bun.sh)، انتبه إلى أنه يحمّل ملفات `.env` تلقائيًا قبل تشغيل السكربت الخاص بك. ويحمّل هذا السلوك المدمج متغيرات البيئة مباشرةً في `process.env`، وقد يتعارض مع ميزة Vite لأنها تحترم قيم `process.env` الموجودة. انظر [oven-sh/bun#5515](https://github.com/oven-sh/bun/issues/5515) للاطلاع على حلول بديلة.

:::

كما يستخدم Vite الأداة [dotenv-expand](https://github.com/motdotla/dotenv-expand) لتوسيع المتغيرات المكتوبة في ملفات البيئة دون إعداد. ولمعرفة المزيد عن الصياغة (syntax)، راجع [توثيقها](https://github.com/motdotla/dotenv-expand#what-rules-does-the-expansion-engine-follow).

لاحظ أنك إذا أردت استخدام `$` داخل قيمة متغير البيئة، فعليك تهريبه باستخدام `\`.

```[.env]
KEY=123
NEW_KEY1=test$foo   # test
NEW_KEY2=test\$foo  # test$foo
NEW_KEY3=test$KEY   # test123
```

::: details توسيع المتغيرات بترتيب عكسي

يدعم Vite توسيع المتغيرات بترتيب عكسي.
فمثلًا، سيُقيَّم ملف `.env` أدناه على أن `VITE_FOO=foobar` و`VITE_BAR=bar`.

```[.env]
VITE_FOO=foo${VITE_BAR}
VITE_BAR=bar
```

ولا يعمل هذا في سكربتات shell ولا في أدوات أخرى مثل `docker compose`.
ومع ذلك يدعم Vite هذا السلوك لأن `dotenv-expand` يدعمه منذ زمن طويل، ولأن أدوات أخرى في منظومة JavaScript تستخدم إصدارات أقدم تدعمه.

ولتجنب مشكلات التوافق، يُنصح بعدم الاعتماد على هذا السلوك. وقد يبدأ Vite في إصدار تحذيرات بشأنه مستقبلًا.

:::

:::warning تجاهل ملفات `.env` المحلية

ملفات `.env.*.local` محلية فقط، وقد تحتوي على متغيرات حساسة. ينبغي أن تضيف `*.local` إلى ملف `.gitignore` لتجنب إضافتها إلى مستودع git.

:::

## الإكمال التلقائي (IntelliSense) في TypeScript {#intellisense-for-typescript}

يوفّر Vite افتراضيًا تعريفات الأنواع (type definitions) الخاصة بـ `import.meta.env` في [`vite/client.d.ts`](https://github.com/vitejs/vite/blob/main/packages/vite/client.d.ts). ورغم أنه يمكنك تعريف مزيد من متغيرات البيئة المخصصة في ملفات `.env.[mode]`، فقد ترغب في الحصول على الإكمال التلقائي في TypeScript لمتغيرات البيئة التي يعرّفها المستخدم وتبدأ بالبادئة `VITE_`.

ولتحقيق ذلك، يمكنك إنشاء ملف `vite-env.d.ts` في المجلد `src`، ثم توسيع `ImportMetaEnv` على النحو التالي:

```typescript [vite-env.d.ts]
interface ViteTypeOptions {
  // By adding this line, you can make the type of ImportMetaEnv strict
  // to disallow unknown keys.
  // strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

وإذا كانت شيفرتك تعتمد على أنواع (type) من بيئات المتصفح مثل [DOM](https://github.com/microsoft/TypeScript/blob/main/tsc/internal/bundled/libs/lib.dom.d.ts) و[WebWorker](https://github.com/microsoft/TypeScript/blob/main/tsc/internal/bundled/libs/lib.webworker.d.ts)، فيمكنك تحديث الحقل [lib](https://www.typescriptlang.org/tsconfig#lib) في `tsconfig.json`.

```json [tsconfig.json]
{
  "lib": ["WebWorker"]
}
```

:::warning الـ imports تكسر توسيع الأنواع

إذا لم يعمل توسيع `ImportMetaEnv`، فتأكد من أنه لا توجد أي عبارات `import` في `vite-env.d.ts`. وللمزيد من المعلومات، راجع [توثيق TypeScript](https://www.typescriptlang.org/docs/handbook/2/modules.html#how-javascript-modules-are-defined).

:::

## استبدال الثوابت في HTML {#html-constant-replacement}

يدعم Vite أيضًا استبدال الثوابت في ملفات HTML. ويمكن استخدام أي خاصية (property) من `import.meta.env` في ملفات HTML بالصياغة الخاصة `%CONST_NAME%`:

```html
<h1>Vite is running in %MODE%</h1>
<p>Using data from %VITE_API_URL%</p>
```

وإذا لم يكن المتغير (variable) موجودًا في `import.meta.env`، مثل `%NON_EXISTENT%`، فسيُتجاهل ولن يُستبدل، بخلاف `import.meta.env.NON_EXISTENT` في JS الذي يُستبدل بالقيمة `undefined`.

ولأن كثيرًا من أطر العمل (framework) تستخدم Vite، فإنه لا يفرض عن قصد رؤية محددة في الاستبدالات المعقدة مثل الشروط. ويمكن توسعة Vite باستخدام [plugin قائم من مجتمع المستخدمين](https://github.com/vitejs/awesome-vite#transformers)، أو plugin مخصص ينفّذ [الـ hook المسمّى `transformIndexHtml`](./api-plugin#transformindexhtml).

## الأوضاع {#modes}

يعمل الـ dev server (الأمر `dev`) افتراضيًا في الوضع `development`، ويعمل الأمر `build` في الوضع `production`.

وهذا يعني أنه عند تشغيل `vite build` سيحمّل متغيرات البيئة من الملف `.env.production` إن وُجد:

```[.env.production]
VITE_APP_TITLE=My App
```

ويمكنك في تطبيقك عرض العنوان باستخدام `import.meta.env.VITE_APP_TITLE`.

وفي بعض الحالات قد ترغب في تشغيل `vite build` بوضع مختلف لعرض عنوان مختلف. ويمكنك تغيير الوضع الافتراضي المستخدم لأمر ما بتمرير الخيار `--mode`. فمثلًا، إذا أردت بناء تطبيقك للوضع staging:

```bash
vite build --mode staging
```

وأنشئ ملف `.env.staging`:

```[.env.staging]
VITE_APP_TITLE=My App (staging)
```

ولأن `vite build` ينفّذ افتراضيًا بناءً للإنتاج، يمكنك أيضًا تغيير ذلك وتنفيذ بناء للتطوير باستخدام وضع مختلف وإعداد ملف `.env` مناسب:

```[.env.testing]
NODE_ENV=development
```

### المتغير NODE_ENV والأوضاع {#node-env-and-modes}

من المهم أن تلاحظ أن `NODE_ENV` (أي `process.env.NODE_ENV`) والأوضاع مفهومان مختلفان. وفيما يلي تأثير كل أمر في `NODE_ENV` وفي الوضع:

| الأمر                                                | NODE_ENV        | الوضع           |
| ---------------------------------------------------- | --------------- | --------------- |
| `vite build`                                         | `"production"`  | `"production"`  |
| `vite build --mode development`                      | `"production"`  | `"development"` |
| `NODE_ENV=development vite build`                    | `"development"` | `"production"`  |
| `NODE_ENV=development vite build --mode development` | `"development"` | `"development"` |

وتنعكس القيم المختلفة لـ `NODE_ENV` والوضع أيضًا على الخصائص (property) المقابلة في `import.meta.env`:

| الأمر                  | `import.meta.env.PROD` | `import.meta.env.DEV` |
| ---------------------- | ---------------------- | --------------------- |
| `NODE_ENV=production`  | `true`                 | `false`               |
| `NODE_ENV=development` | `false`                | `true`                |
| `NODE_ENV=other`       | `false`                | `true`                |

| الأمر                | `import.meta.env.MODE` |
| -------------------- | ---------------------- |
| `--mode production`  | `"production"`         |
| `--mode development` | `"development"`        |
| `--mode staging`     | `"staging"`            |

:::tip الخيار `NODE_ENV` في ملفات `.env`

يمكن ضبط `NODE_ENV=...` في الأمر، وكذلك في ملف `.env`. وإذا حُدِّد `NODE_ENV` في ملف `.env.[mode]`، فيمكن استخدام الوضع للتحكم في قيمته. ومع ذلك يبقى `NODE_ENV` والأوضاع مفهومين مختلفين.

والفائدة الرئيسية من `NODE_ENV=...` في الأمر أنه يتيح لـ Vite اكتشاف القيمة مبكرًا. كما يتيح لك قراءة `process.env.NODE_ENV` في إعدادات Vite، لأن Vite لا يستطيع تحميل ملفات البيئة إلا بعد تقييم ملف الإعدادات.
:::
