# الـ pre-bundling للـ dependencies {#dependency-pre-bundling}

عند تشغيل `vite` للمرة الأولى، يعمل Vite pre-bundle للـ dependencies في مشروعك قبل تحميل موقعك محليًا. ويحدث ذلك تلقائيًا وبشفافية افتراضيًا.

## السبب {#the-why}

هذا ما يقوم به Vite فيما نسميه «الـ pre-bundling للـ dependencies». وتخدم هذه العملية غرضين:

1. **التوافق مع CommonJS وUMD:** أثناء التطوير، يقدّم Vite كل الشيفرة بصيغة native ESM. ولذلك يجب أن يحوّل Vite أولًا الـ dependencies المنشورة بصيغة CommonJS أو UMD إلى ESM.

   وعند تحويل الـ dependencies بصيغة CommonJS، يجري Vite تحليلًا ذكيًا للـ imports بحيث تعمل الـ named imports من modules بصيغة CommonJS كما هو متوقع حتى لو أُسندت الـ exports ديناميكيًا (مثل React):

   ```js
   // works as expected
   import React, { useState } from 'react'
   ```

2. **الأداء:** يحوّل Vite الـ dependencies بصيغة ESM التي تضم modules داخلية كثيرة إلى module واحد لتحسين أداء تحميل الصفحة لاحقًا.

   تنشر بعض الـ packages نسخها المبنية بصيغة ES modules في صورة ملفات منفصلة كثيرة يستورد بعضها بعضًا. فمثلًا، [تضم `lodash-es` أكثر من 600 module داخلي](https://unpkg.com/browse/lodash-es/)! وعندما ننفّذ `import { debounce } from 'lodash-es'`، يُطلق المتصفح أكثر من 600 طلب HTTP في الوقت نفسه! ورغم أن الخادم (server) يتعامل معها دون مشكلة، فإن العدد الكبير من الطلبات يسبب ازدحامًا في الشبكة من جهة المتصفح، فيصبح تحميل الصفحة أبطأ بوضوح.

   وبعمل pre-bundle لـ `lodash-es` في module واحد، لا نحتاج الآن إلا إلى طلب HTTP واحد!

::: tip ملاحظة
لا يُطبَّق الـ pre-bundling للـ dependencies إلا في وضع التطوير.
:::

## الاكتشاف التلقائي للـ dependencies {#automatic-dependency-discovery}

إذا لم يجد Vite cache موجودًا، فسيفحص شيفرتك المصدرية ويكتشف تلقائيًا الـ imports الخاصة بالـ dependencies (أي الـ «bare imports» التي يُنتظر أن يعمل Vite resolve لها من `node_modules`) ويستخدم هذه الـ imports المكتشفة بوصفها entry points للـ pre-bundle. ويجري الـ pre-bundling باستخدام [Rolldown](https://rolldown.rs/)، لذا يكون سريعًا جدًا عادةً.

وبعد أن يكون الخادم (server) قد بدأ بالفعل، إذا صادف Vite import لـ dependency جديد غير موجود في الـ cache، فسيعيد تشغيل عملية الـ bundling للـ dependencies ويعيد تحميل الصفحة عند الحاجة.

## الـ monorepos والـ dependencies المرتبطة {#monorepos-and-linked-dependencies}

في إعداد monorepo، قد يكون الـ dependency عبارة عن package مرتبط (linked) من المستودع نفسه. ويكتشف Vite تلقائيًا الـ dependencies التي لا يعمل resolve لها من `node_modules` ويتعامل مع الـ dependency المرتبط على أنه شيفرة مصدرية. فلا يحاول عمل bundle له، بل يحلل قائمة الـ dependencies الخاصة به.

لكن هذا يتطلب أن يُصدَّر الـ dependency المرتبط بصيغة ESM. وإن لم يكن كذلك، يمكنك إضافته إلى [`optimizeDeps.include`](/config/dep-optimization-options.md#optimizedeps-include) في إعداداتك.

```js twoslash [vite.config.js]
import { defineConfig } from 'vite'
// ---cut---
export default defineConfig({
  optimizeDeps: {
    include: ['linked-dep'],
  },
})
```

وعند إجراء تغييرات على الـ dependency المرتبط، أعد تشغيل الـ dev server بالخيار `--force` في سطر الأوامر كي تسري التغييرات.

## تخصيص السلوك {#customizing-the-behavior}

قد لا تكون الاستدلالات الافتراضية لاكتشاف الـ dependencies مناسبة دائمًا. وفي الحالات التي تريد فيها تضمين dependencies في القائمة أو استبعادها منها صراحةً، استخدم [خيارات الإعدادات `optimizeDeps`](/config/dep-optimization-options.md).

ومن الحالات المعتادة لاستخدام `optimizeDeps.include` أو `optimizeDeps.exclude` أن يكون لديك import لا يمكن اكتشافه مباشرةً في الشيفرة المصدرية. فمثلًا، قد يكون الـ import ناتجًا عن تحويل يجريه plugin. وهذا يعني أن Vite لن يستطيع اكتشاف الـ import في الفحص الأولي، ولن يكتشفه إلا بعد أن يطلب المتصفح الملف ويجري تحويله. وسيؤدي ذلك إلى أن يعيد الخادم (server) عمل bundle فورًا بعد بدء التشغيل.

ويمكن استخدام `include` و`exclude` كليهما لمعالجة ذلك. فإذا كان الـ dependency كبيرًا (يضم modules داخلية كثيرة) أو بصيغة CommonJS، فينبغي أن تضمّنه بـ `include`؛ أما إذا كان صغيرًا وبصيغة ESM صالحة أصلًا، فيمكنك استبعاده وترك المتصفح يحمّله مباشرةً.

ويمكنك أيضًا تخصيص Rolldown أكثر عبر [الخيار `optimizeDeps.rolldownOptions`](/config/dep-optimization-options.md#optimizedeps-rolldownoptions). فمثلًا، يمكنك إضافة plugin لـ Rolldown للتعامل مع ملفات خاصة داخل الـ dependencies، أو تغيير [الـ `target` الخاص بالبناء](https://rolldown.rs/reference/InputOptions.transform#target).

## الـ caching {#caching}

### الـ cache في نظام الملفات {#file-system-cache}

يحفظ Vite الـ dependencies بعد الـ pre-bundling في `node_modules/.vite`. ويحدد ما إذا كان يلزمه إعادة تشغيل خطوة الـ pre-bundling بالاعتماد على عدة مصادر:

- محتوى ملف الـ lockfile الخاص بالـ package manager، مثل `package-lock.json` أو `yarn.lock` أو `pnpm-lock.yaml` أو `bun.lock` أو `aube-lock.yaml` أو `nub.lock`.
- وقت تعديل مجلد الـ patches.
- الحقول ذات الصلة في ملف `vite.config.js`، إن وُجد.
- قيمة `NODE_ENV`.

ولا يلزم إعادة تشغيل خطوة الـ pre-bundling إلا عند تغيّر أحد ما سبق.

وإذا أردت لسبب ما أن تجبر Vite على إعادة عمل bundle للـ dependencies، فيمكنك إما تشغيل الـ dev server بالخيار `--force` في سطر الأوامر، أو حذف مجلد الـ cache المسمّى `node_modules/.vite` يدويًا.

### الـ cache في المتصفح {#browser-cache}

يحفظ المتصفح طلبات الـ dependencies بعد الـ resolve في الـ cache حفظًا قويًا عبر الـ HTTP headers التالية: `max-age=31536000,immutable`، لتحسين أداء إعادة تحميل الصفحة أثناء التطوير. وبعد تخزينها لن تصل هذه الطلبات إلى الـ dev server مرة أخرى. وتُبطَل تلقائيًا عبر الـ query الخاص بالإصدار المُلحَق إذا ثُبّت إصدار مختلف (بحسب ما يظهر في الـ lockfile الخاص بالـ package manager). وإذا أردت تصحيح أخطاء الـ dependencies بإجراء تعديلات محلية عليها، يمكنك:

1. تعطيل الـ cache مؤقتًا من تبويب Network في الـ devtools بالمتصفح.
2. إعادة تشغيل الـ dev server بالخيار `--force` لإعادة عمل bundle للـ dependencies.
3. إعادة تحميل الصفحة.
