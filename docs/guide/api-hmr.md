# الـ HMR API {#hmr-api}

:::tip ملاحظة
هذا هو الـ HMR API في جهة العميل (client). أما لمعالجة تحديثات الـ HMR داخل الـ plugins، فانظر [handleHotUpdate](./api-plugin#handlehotupdate).

الـ HMR API اليدوي موجّه أساسًا إلى مطوري أطر العمل (framework) والأدوات. أما إذا كنت مستخدمًا نهائيًا، فمن المرجح أن الـ HMR مُعالَج لك أصلًا في القوالب (template) الجاهزة الخاصة بكل إطار عمل.
:::

يوفّر Vite الـ HMR API اليدوي عبر الكائن (object) الخاص `import.meta.hot`:

```ts twoslash
import type {
  CustomEventName,
  InferCustomEventPayload,
} from 'vite/types/customEvent.d.ts'
import type { ModuleNamespace } from 'vite/types/hot.d.ts'

// ---cut---
interface ImportMeta {
  readonly hot?: ViteHotContext
}

interface ViteHotContext {
  readonly data: any

  accept(): void
  accept(cb: (mod: ModuleNamespace | undefined) => void): void
  accept(dep: string, cb: (mod: ModuleNamespace | undefined) => void): void
  accept(
    deps: readonly string[],
    cb: (mods: Array<ModuleNamespace | undefined>) => void,
  ): void

  dispose(cb: (data: any) => void): void
  prune(cb: (data: any) => void): void
  invalidate(message?: string): void

  on<T extends CustomEventName>(
    event: T,
    cb: (payload: InferCustomEventPayload<T>) => void,
  ): void
  off<T extends CustomEventName>(
    event: T,
    cb: (payload: InferCustomEventPayload<T>) => void,
  ): void
  send<T extends CustomEventName>(
    event: T,
    data?: InferCustomEventPayload<T>,
  ): void
}
```

## حارس شرطي مطلوب {#required-conditional-guard}

احرص أولًا على حماية كل استخدام للـ HMR API بكتلة شرطية، حتى تتمكن أداة الـ tree-shaking من حذف هذه الشيفرة في الإنتاج:

```js
if (import.meta.hot) {
  // HMR code
}
```

## الإكمال التلقائي (IntelliSense) لـ TypeScript {#intellisense-for-typescript}

يوفّر Vite تعريفات الأنواع (type definitions) لـ `import.meta.hot` في الملف [`vite/client.d.ts`](https://github.com/vitejs/vite/blob/main/packages/vite/client.d.ts). ويمكنك إضافة "vite/client" إلى ملف `tsconfig.json` ليلتقط TypeScript هذه التعريفات:

```json [tsconfig.json]
{
  "compilerOptions": {
    "types": ["vite/client"]
  }
}
```

## `hot.accept(cb)` {#hot-accept-cb}

لكي يقبل الـ module التحديث بنفسه (self-accept)، استخدم `import.meta.hot.accept` مع callback يستقبل الـ module المحدَّث:

```js twoslash
import 'vite/client'
// ---cut---
export const count = 1

if (import.meta.hot) {
  import.meta.hot.accept((newModule) => {
    if (newModule) {
      // newModule is undefined when SyntaxError happened
      console.log('updated: count is now ', newModule.count)
    }
  })
}
```

يُعدّ الـ module الذي «يقبل» الـ hot updates **HMR boundary**.

```dot
digraph hmr_boundary {
  rankdir=RL
  ranksep=0.3
  node [shape=box style="rounded,filled" fontname="Arial" fontsize=11 margin="0.2,0.1" fontcolor="${#3c3c43|#ffffff}" color="${#c2c2c4|#3c3f44}"]
  edge [color="${#67676c|#98989f}" fontname="Arial" fontsize=10 fontcolor="${#67676c|#98989f}"]
  bgcolor="transparent"

  root [label="main.js" fillcolor="${#f6f6f7|#2e2e32}"]
  parent [label="App.vue" fillcolor="${#f6f6f7|#2e2e32}"]
  boundary [label="Component.vue\n(HMR boundary)\nhot.accept()" fillcolor="${#def5ed|#15312d}" color="${#18794e|#3dd68c}" penwidth=2]
  edited [label="utils.js\n(edited)" fillcolor="${#fcf4dc|#38301a}" color="${#915930|#f9b44e}" penwidth=2]

  boundary -> edited [label="imports" color="${#915930|#f9b44e}" style=bold]
  parent -> boundary [label="imports" style=dashed]
  root -> parent [label="imports" style=dashed]
}
```

لا يستبدل الـ HMR في Vite فعليًا الـ module الذي استُورد في الأصل. فإذا كان الـ module الذي يمثّل HMR boundary يعمل re-export لـ imports من dependency، فهو المسؤول عن تحديث هذه الـ re-exports (ويجب أن تستخدم هذه الـ exports الكلمة `let`). وبالإضافة إلى ذلك، لا يُبلَّغ الـ importers الأعلى في السلسلة من الـ module الذي يمثّل الـ boundary بهذا التغيير. وهذا التنفيذ المبسّط للـ HMR كافٍ لمعظم حالات التطوير، ويتيح لنا في الوقت نفسه تجنّب العمل المكلف المتمثل في توليد proxy modules.

يشترط Vite أن يظهر استدعاء هذه الدالة (function) في الشيفرة المصدرية على الصورة `import.meta.hot.accept(` (مع الحساسية للمسافات) حتى يقبل الـ module التحديث. وهذا شرط ناتج عن التحليل الثابت (static analysis) الذي يجريه Vite لتفعيل دعم الـ HMR لـ module ما.

## `hot.accept(deps, cb)` {#hot-accept-deps-cb}

يمكن للـ module أيضًا أن يقبل التحديثات القادمة من الـ dependencies المباشرة دون أن يعيد تحميل نفسه:

```js twoslash
// @filename: /foo.d.ts
export declare const foo: () => void

// @filename: /example.js
import 'vite/client'
// ---cut---
import { foo } from './foo.js'

foo()

if (import.meta.hot) {
  import.meta.hot.accept('./foo.js', (newFoo) => {
    // the callback receives the updated './foo.js' module
    newFoo?.foo()
  })

  // Can also accept an array of dep modules:
  import.meta.hot.accept(
    ['./foo.js', './bar.js'],
    ([newFooModule, newBarModule]) => {
      // The callback receives an array where only the updated module is
      // non null. If the update was not successful (syntax error for ex.),
      // the array is empty
    },
  )
}
```

## `hot.dispose(cb)` {#hot-dispose-cb}

يمكن للـ module الذي يقبل التحديث بنفسه، أو الذي يتوقع أن تقبله modules أخرى، أن يستخدم `hot.dispose` لتنظيف أي side effects دائمة أنشأتها نسخته المحدَّثة:

```js twoslash
import 'vite/client'
// ---cut---
function setupSideEffect() {}

setupSideEffect()

if (import.meta.hot) {
  import.meta.hot.dispose((data) => {
    // cleanup side effect
  })
}
```

## `hot.prune(cb)` {#hot-prune-cb}

سجّل callback يُستدعى عندما لا يعود الـ module مستوردًا في الصفحة. وبالمقارنة مع `hot.dispose`، يناسب هذا الاستخدام الحالة التي تنظّف فيها الشيفرة المصدرية الـ side effects بنفسها عند كل تحديث، ولا تحتاج إلى التنظيف إلا عند إزالة الـ module من الصفحة. ويستخدم Vite هذا حاليًا مع imports الملفات `.css`.

```js twoslash
import 'vite/client'
// ---cut---
function setupOrReuseSideEffect() {}

setupOrReuseSideEffect()

if (import.meta.hot) {
  import.meta.hot.prune((data) => {
    // cleanup side effect
  })
}
```

## `hot.data` {#hot-data}

ينشئ Vite كائنًا (object) واحدًا اسمه `import.meta.hot.data` لكل مسار module. ويبقى هذا الكائن محفوظًا عبر النسخ المتتالية (instance) من الـ module نفسه أثناء الـ HMR. وتكون التعديلات التي تُجرى أثناء تنفيذ الـ module، أو عبر الوسيط (argument) `data` الممرَّر إلى `hot.dispose`، مرئية للنسخة التالية من الـ module.

وعندما يُحذف الـ module عبر الـ prune، تستقبل الـ callbacks الخاصة بـ `hot.dispose` و`hot.prune` كائن البيانات الحالي. ثم يمسح Vite هذه البيانات بعد اكتمال تلك الـ callbacks. وإذا استُورد الـ module مرة أخرى لاحقًا، فإنه يستقبل كائن بيانات جديدًا فارغًا.

لاحظ أن إعادة إسناد `data` نفسه غير مدعومة. بدلًا من ذلك، عدّل خصائص (property) الكائن `data` حتى تُحفظ المعلومات التي أضافتها معالجات (handler) أخرى:

```js twoslash
import 'vite/client'
// ---cut---
// ok
import.meta.hot.data.someValue = 'hello'

// not supported
import.meta.hot.data = { someValue: 'hello' }
```

## `hot.decline()` {#hot-decline}

هذه الدالة (function) لا تفعل شيئًا حاليًا (noop)، وهي موجودة للتوافق مع الإصدارات السابقة. وقد يتغير ذلك مستقبلًا إذا ظهر استخدام جديد لها. ولتوضيح أن الـ module لا يمكن تحديثه ساخنًا (hot-updatable)، استخدم `hot.invalidate()`.

## `hot.invalidate(message?: string)` {#hot-invalidate-message-string}

قد يكتشف الـ module الذي يقبل التحديث بنفسه أثناء التشغيل أنه لا يستطيع معالجة تحديث HMR، وأن التحديث يجب أن يُمرَّر قسرًا إلى الـ importers. وعند استدعاء `import.meta.hot.invalidate()`، يُبطل خادم الـ HMR صلاحية الـ importers الخاصة بالمستدعي، كما لو أنه لا يقبل التحديث بنفسه. وتُسجَّل رسالة في كل من الـ console في المتصفح والطرفية. ويمكنك تمرير رسالة لتوضيح سبب الإبطال.

لاحظ أنه ينبغي دائمًا استدعاء `import.meta.hot.accept` حتى لو كنت تنوي استدعاء `invalidate` مباشرةً بعده، وإلا فلن يستمع عميل الـ HMR إلى التغييرات المستقبلية في الـ module الذي يقبل التحديث بنفسه. ولإيضاح قصدك، نوصي باستدعاء `invalidate` داخل الـ callback الخاص بـ `accept` على النحو التالي:

```js twoslash
import 'vite/client'
// ---cut---
import.meta.hot.accept((module) => {
  // You may use the new module instance to decide whether to invalidate.
  if (cannotHandleUpdate(module)) {
    import.meta.hot.invalidate()
  }
})
```

## `hot.on(event, cb)` {#hot-on-event-cb}

استمع إلى حدث (event) من أحداث الـ HMR.

يُطلق Vite أحداث الـ HMR التالية تلقائيًا:

- `'vite:beforeUpdate'` عندما يوشك تطبيق تحديث (مثلًا: سيُستبدل module)
- `'vite:afterUpdate'` عندما طُبّق تحديث للتو (مثلًا: استُبدل module)
- `'vite:beforeFullReload'` عندما توشك إعادة تحميل الصفحة كاملة على الحدوث
- `'vite:beforePrune'` عندما توشك modules لم تعد مطلوبة على أن تُحذف عبر الـ prune
- `'vite:invalidate'` عندما يُبطَل module عبر `import.meta.hot.invalidate()`
- `'vite:error'` عند حدوث خطأ (مثلًا: خطأ في الصياغة)
- `'vite:ws:disconnect'` عند انقطاع اتصال الـ WebSocket
- `'vite:ws:connect'` عند إنشاء اتصال الـ WebSocket (أو إعادة إنشائه)

ويمكن أيضًا إرسال أحداث HMR مخصصة من الـ plugins. لمزيد من التفاصيل، انظر [handleHotUpdate](./api-plugin#handlehotupdate).

## `hot.off(event, cb)` {#hot-off-event-cb}

أزل الـ callback من مستمعي (listener) الحدث (event).

## `hot.send(event, data)` {#hot-send-event-data}

أرسل أحداثًا مخصصة إلى الـ dev server الخاص بـ Vite.

إذا استُدعيت هذه الدالة (function) قبل اكتمال الاتصال، فستُخزَّن البيانات مؤقتًا وتُرسل بمجرد إنشاء الاتصال.

لمزيد من التفاصيل، انظر [التواصل بين العميل والخادم](/guide/api-plugin.html#client-server-communication)، بما في ذلك قسم [تحديد أنواع الأحداث المخصصة](/guide/api-plugin.html#typescript-for-custom-events).

## قراءات إضافية {#further-reading}

إذا أردت معرفة المزيد عن كيفية استخدام الـ HMR API وطريقة عمله داخليًا، فاطّلع على هذه المصادر:

- [Hot Module Replacement is Easy](https://bjornlu.com/blog/hot-module-replacement-is-easy)
