# التعامل مع الـ assets الثابتة {#static-asset-handling}

- ذو صلة: [المسار الأساسي العام](./build#public-base-path)
- ذو صلة: [الخيار `assetsInclude` في الإعدادات](/config/shared-options.md#assetsinclude)

## استيراد asset كـ URL {#importing-asset-as-url}

يُرجع استيراد asset ثابت (static) الـ URL العام بعد الـ resolve عند تقديمه:

```js twoslash
import 'vite/client'
// ---cut---
import imgUrl from './img.png'
document.getElementById('hero-img').src = imgUrl
```

فمثلًا، سيكون `imgUrl` هو `/src/img.png` أثناء التطوير، ويصبح `/assets/img.2d8efhg.png` في بناء الإنتاج.

ويشبه هذا السلوك `file-loader` في webpack. والفرق أن الـ import يمكن أن يستخدم إما مسارات عامة مطلقة (absolute) تعتمد على جذر المشروع أثناء التطوير، وإما مسارات نسبية (relative).

- تُعالَج مراجع `url()` في CSS بالطريقة نفسها.

- إذا كنت تستخدم الـ plugin الخاص بـ Vue، فإن مراجع الـ assets داخل قوالب Vue SFC تتحول تلقائيًا إلى imports.

- تُكتشف تلقائيًا أنواع ملفات الصور والوسائط والخطوط الشائعة بوصفها assets. ويمكنك توسيع القائمة الداخلية باستخدام [الخيار `assetsInclude`](/config/shared-options.md#assetsinclude).

- تُدرج الـ assets المشار إليها ضمن الـ asset graph الخاص بالبناء، وتحصل على أسماء ملفات تحتوي على hash، ويمكن للـ plugins معالجتها لتحسينها.

- الـ assets الأصغر حجمًا بالبايت من قيمة [الخيار `assetsInlineLimit`](/config/build-options.md#build-assetsinlinelimit) تُضمَّن (inline) على هيئة base64 data URLs.

- تُستثنى عناصر Git LFS النائبة (placeholder) تلقائيًا من التضمين (inlining)، لأنها لا تحتوي على محتوى الملف الذي تمثّله. وللحصول على التضمين، تأكد من تنزيل محتويات الملف عبر Git LFS قبل البناء.

- لا يتعرّف TypeScript افتراضيًا على استيراد الـ assets الثابتة بوصفها modules صالحة. ولمعالجة ذلك، أدرج [`vite/client`](./features#client-types).

::: tip تضمين ملفات SVG عبر `url()`
عند تمرير URL لملف SVG إلى `url()` يُبنى يدويًا بواسطة JS، ينبغي وضع المتغير (variable) بين علامتي اقتباس مزدوجتين.

```js twoslash
import 'vite/client'
// ---cut---
import imgUrl from './img.svg'
document.getElementById('hero-img').style.background = `url("${imgUrl}")`
```

:::

### استيراد URL صريح {#explicit-url-imports}

يمكن استيراد الـ assets غير المدرجة في القائمة الداخلية ولا في `assetsInclude` على هيئة URL صراحةً باستخدام اللاحقة (suffix) `?url`. وهذا مفيد مثلًا لاستيراد [Houdini Paint Worklets](https://developer.mozilla.org/en-US/docs/Web/API/CSS/paintWorklet_static).

```js twoslash
import 'vite/client'
// ---cut---
import workletURL from 'extra-scalloped-border/worklet.js?url'
CSS.paintWorklet.addModule(workletURL)
```

### التحكم الصريح في التضمين {#explicit-inline-handling}

يمكن استيراد الـ assets مع التضمين أو دونه صراحةً باستخدام اللاحقة `?inline` أو `?no-inline` على التوالي.

```js twoslash
import 'vite/client'
// ---cut---
// prettier-ignore
import imgUrl1 from './img.svg?no-inline'
import imgUrl2 from './img.png?inline'
```

### استيراد asset كسلسلة نصية {#importing-asset-as-string}

يمكن استيراد الـ assets كسلاسل نصية (string) باستخدام اللاحقة `?raw`.

```js twoslash
import 'vite/client'
// ---cut---
import shaderString from './shader.glsl?raw'
```

### استيراد سكربت كـ worker {#importing-script-as-a-worker}

يمكن استيراد السكربتات بوصفها Web Workers باستخدام اللاحقة `?worker` أو `?sharedworker`.

```js twoslash
import 'vite/client'
// ---cut---
// Separate chunk in the production build
import Worker from './shader.js?worker'
const worker = new Worker()
```

```js twoslash
import 'vite/client'
// ---cut---
// sharedworker
import SharedWorker from './shader.js?sharedworker'
const sharedWorker = new SharedWorker()
```

```js twoslash
import 'vite/client'
// ---cut---
// Inlined as base64 strings
import InlineWorker from './shader.js?worker&inline'
```

انظر [قسم الـ Web Worker](./features.md#web-workers) لمزيد من التفاصيل.

## المجلد `public` {#the-public-directory}

إذا كانت لديك assets:

- لا يُشار إليها أبدًا في الشيفرة المصدرية (مثل `robots.txt`)
- أو يجب أن تحتفظ باسم الملف نفسه تمامًا (دون hash)
- ...أو لا تريد ببساطة أن تضطر إلى استيراد asset أولًا لمجرد الحصول على الـ URL الخاص به

فيمكنك وضعها في مجلد خاص اسمه `public` ضمن جذر المشروع. وستُقدَّم الـ assets الموجودة في هذا المجلد عند المسار الجذر `/` أثناء التطوير، وتُنسخ إلى جذر مجلد dist كما هي.

والمجلد الافتراضي هو `<root>/public`، لكن يمكن ضبطه عبر [الخيار `publicDir`](/config/shared-options.md#publicdir).

لاحظ أنه ينبغي دائمًا الإشارة إلى الـ assets الموجودة في المجلد `public` باستخدام المسار المطلق من الجذر؛ فمثلًا يُشار في الشيفرة المصدرية إلى `public/icon.png` بالمسار `/icon.png`.

::: tip الاختيار بين الـ imports والمجلد `public`

بوجه عام، فضّل **استيراد الـ assets** ما لم تكن بحاجة تحديدًا إلى الضمانات التي يوفرها المجلد `public`.

:::

## استخدام new URL(url, import.meta.url) {#new-url-url-import-meta-url}

تُعد [import.meta.url](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import.meta) ميزة في native ESM تكشف عن الـ URL الخاص بالـ module الحالي. وبدمجها مع [مُنشئ URL (URL constructor)](https://developer.mozilla.org/en-US/docs/Web/API/URL) الذي يدعمه المتصفح مباشرةً، يمكننا الحصول على الـ URL الكامل بعد الـ resolve لأي asset ثابت، انطلاقًا من مسار نسبي داخل module بلغة JavaScript:

```js
const imgUrl = new URL('./img.png', import.meta.url).href

document.getElementById('hero-img').src = imgUrl
```

ويعمل هذا مباشرةً في المتصفحات الحديثة، بل إن Vite لا يحتاج إلى معالجة هذه الشيفرة إطلاقًا أثناء التطوير!

كما يدعم هذا النمط (pattern) الـ URLs الديناميكية (dynamic) عبر template literals:

```js
function getImageUrl(name) {
  // note that this does not include files in subdirectories
  return new URL(`./dir/${name}.png`, import.meta.url).href
}
```

وأثناء بناء الإنتاج، ينفّذ Vite التحويلات اللازمة بحيث تظل الـ URLs تشير إلى الموقع الصحيح حتى بعد الـ bundling وإضافة الـ hash إلى أسماء الـ assets. لكن يجب أن تكون سلسلة الـ URL ثابتة (static) كي يمكن تحليلها، وإلا تُترك الشيفرة كما هي، وقد يؤدي ذلك إلى أخطاء وقت التشغيل (runtime) إذا كان `build.target` لا يدعم `import.meta.url`.

```js
// Vite will not transform this
const imgUrl = new URL(imagePath, import.meta.url).href
```

::: details كيف يعمل

سيحوّل Vite الدالة `getImageUrl` إلى:

```js
import __img0png from './dir/img0.png'
import __img1png from './dir/img1.png'

function getImageUrl(name) {
  const modules = {
    './dir/img0.png': __img0png,
    './dir/img1.png': __img1png,
  }
  return new URL(modules[`./dir/${name}.png`], import.meta.url).href
}
```

:::

::: warning لا يعمل مع الـ SSR
لا يعمل هذا النمط إذا كنت تستخدم Vite مع الـ Server-Side Rendering، لأن `import.meta.url` له دلالات مختلفة في المتصفحات عنها في Node.js. كما لا يستطيع server bundle تحديد الـ URL الخاص بمضيف العميل (client) مسبقًا.
:::
