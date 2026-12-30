# الأداء {#performance}

يتميز Vite بسرعته افتراضيًا، لكن قد تظهر مشكلات في الأداء مع نمو متطلبات المشروع. يهدف هذا الدليل إلى مساعدتك على تحديد المشكلات الشائعة وإصلاحها، مثل:

- بطء تشغيل الخادم (server)
- بطء تحميل الصفحات
- بطء البناء

## راجع إعدادات المتصفح {#review-your-browser-setup}

قد تتدخل بعض الـ extensions في المتصفح في الطلبات (request) وتبطّئ التشغيل وإعادة التحميل في التطبيقات الكبيرة، خصوصًا عند استخدام الـ devtools في المتصفح. ننصح في هذه الحالات بإنشاء profile للتطوير فقط دون extensions، أو بالتحويل إلى وضع التصفح المتخفي أثناء استخدام الـ dev server في Vite. ويُفترض أن يكون وضع التصفح المتخفي أسرع أيضًا من profile عادي دون extensions.

يحفظ الـ dev server في Vite الـ dependencies التي مرّت بالـ pre-bundling في الـ cache حفظًا صارمًا، ويرد بسرعة بالاستجابة 304 على طلبات الشيفرة المصدرية. وقد يؤثر تعطيل الـ cache أثناء فتح الـ devtools تأثيرًا كبيرًا في زمن التشغيل وزمن إعادة تحميل الصفحة كاملة. تأكد من أن خيار "Disable Cache" غير مفعّل أثناء عملك مع خادم Vite.

## افحص الـ plugins المضبوطة في Vite {#audit-configured-vite-plugins}

الـ plugins الداخلية والرسمية في Vite محسّنة لتؤدي أقل قدر ممكن من العمل مع الحفاظ على التوافق مع المنظومة الأوسع. فمثلًا تعتمد تحويلات الشيفرة على regex في التطوير، لكنها تجري parse كاملًا في البناء لضمان الدقة.

غير أن أداء الـ plugins المجتمعية خارج عن سيطرة Vite، وقد يؤثر ذلك في تجربة المطور. وفيما يلي بعض النقاط التي ينبغي الانتباه إليها عند استخدام plugins إضافية لـ Vite:

1. الـ dependencies الكبيرة التي تُستخدم في حالات معينة فقط ينبغي استيرادها باستخدام dynamic import لتقليل زمن تشغيل Node.js. ومن أمثلة هذه التعديلات: [vite-plugin-react#212](https://github.com/vitejs/vite-plugin-react/pull/212) و[vite-plugin-pwa#244](https://github.com/vite-pwa/vite-plugin-pwa/pull/244).

2. ينبغي ألا تنفّذ الـ hooks المسمّاة `buildStart` و`config` و`configResolved` عمليات طويلة وثقيلة. فالـ dev server ينتظر هذه الـ hooks عند تشغيله، مما يؤخر وقت وصولك إلى الموقع في المتصفح.

3. قد تتسبب الـ hooks المسمّاة `resolveId` و`load` و`transform` في تحميل بعض الملفات أبطأ من غيرها. وإن كان ذلك لا يمكن تجنبه أحيانًا، فمن المفيد دائمًا البحث عن مواضع يمكن تحسينها. فمثلًا، يمكنك التحقق مما إذا كانت `code` تحتوي على كلمة مفتاحية معينة، أو ما إذا كان `id` يطابق امتدادًا معينًا، قبل إجراء التحويل الكامل.

   وكلما طال الوقت الذي يستغرقه تحويل ملف، زاد تأثير الـ waterfall في الطلبات عند تحميل الموقع في المتصفح.

   يمكنك معرفة المدة التي يستغرقها تحويل ملف باستخدام `vite --debug plugin-transform` أو [vite-plugin-inspect](https://github.com/antfu/vite-plugin-inspect). لاحظ أن العمليات غير المتزامنة (asynchronous) تعطي في الغالب توقيتات غير دقيقة، لذا تعامل مع الأرقام على أنها تقدير تقريبي، وستكشف مع ذلك العمليات الأكثر كلفة.

::: tip التحليل (Profiling)
يمكنك تشغيل `vite --profile`، ثم زيارة الموقع، ثم الضغط على `p + enter` في الطرفية لتسجيل ملف `.cpuprofile`. بعد ذلك يمكن استخدام أداة مثل [speedscope](https://www.speedscope.app) لفحص ملف التحليل وتحديد عنق الزجاجة (bottleneck). ويمكنك أيضًا [مشاركة ملفات التحليل](https://chat.vite.dev) مع فريق Vite لمساعدتنا على تحديد مشكلات الأداء.
:::

## قلّل عمليات الـ resolve {#reduce-resolve-operations}

قد يكون الـ resolve لمسارات الـ import عملية مكلفة عندما تتكرر أسوأ حالاته. فمثلًا يدعم Vite «تخمين» مسارات الـ import عبر الخيار [`resolve.extensions`](/config/shared-options.md#resolve-extensions)، وقيمته الافتراضية `['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json']`.

عندما تحاول استيراد `./Component.jsx` بالعبارة `import './Component'`، ينفّذ Vite الخطوات التالية لعمل resolve له:

1. التحقق من وجود `./Component`: غير موجود.
2. التحقق من وجود `./Component.mjs`: غير موجود.
3. التحقق من وجود `./Component.js`: غير موجود.
4. التحقق من وجود `./Component.mts`: غير موجود.
5. التحقق من وجود `./Component.ts`: غير موجود.
6. التحقق من وجود `./Component.jsx`: موجود!

وكما نرى، يلزم ما مجموعه 6 فحوصات على نظام الملفات لعمل resolve لمسار import واحد. وكلما زاد عدد الـ imports الضمنية لديك، زاد الوقت المستغرق في عمل resolve للمسارات.

لذلك يكون من الأفضل عادةً أن تكتب مسارات الـ import صراحةً، مثل `import './Component.jsx'`. ويمكنك أيضًا تضييق قائمة `resolve.extensions` لتقليل الفحوصات العامة على نظام الملفات، لكن عليك التأكد من أنها تعمل مع الملفات داخل `node_modules` أيضًا.

وإذا كنت تكتب plugin، فاحرص على استدعاء [`this.resolve`](https://rollupjs.org/plugin-development/#this-resolve) عند الحاجة فقط لتقليل عدد الفحوصات المذكورة أعلاه.

::: tip TypeScript
إذا كنت تستخدم TypeScript، ففعّل `"moduleResolution": "bundler"` و`"allowImportingTsExtensions": true` ضمن `compilerOptions` في ملف `tsconfig.json` لاستخدام الامتدادين `.ts` و`.tsx` مباشرةً في شيفرتك.
:::

## تجنّب الـ barrel files {#avoid-barrel-files}

الـ barrel files هي ملفات تعمل re-export للـ APIs الخاصة بملفات أخرى في المجلد نفسه. مثال:

```js [src/utils/index.js]
export * from './color.js'
export * from './dom.js'
export * from './slash.js'
```

عندما تستورد API واحدًا فقط، مثل `import { slash } from './utils'`، يلزم جلب جميع الملفات في الـ barrel file وتحويلها، لأنها قد تحتوي على الـ API المسمّى `slash`، وقد تحتوي أيضًا على side effects تعمل عند التهيئة. وهذا يعني أنك تحمّل ملفات أكثر مما يلزم عند التحميل الأول للصفحة، فيصبح تحميلها أبطأ.

وإن أمكن، فتجنّب الـ barrel files واستورد كل API مباشرةً من ملفها، مثل `import { slash } from './utils/slash.js'`. ويمكنك قراءة [issue #8237](https://github.com/vitejs/vite/issues/8237) لمزيد من المعلومات.

## جهّز الملفات كثيرة الاستخدام مسبقًا {#warm-up-frequently-used-files}

لا يحوّل الـ dev server في Vite إلا الملفات التي يطلبها المتصفح، وهذا ما يتيح له التشغيل السريع وتطبيق التحويلات على الملفات المستخدمة فقط. ويمكنه أيضًا تحويل الملفات مسبقًا إذا توقع أنها ستُطلب قريبًا. ومع ذلك قد تحدث waterfalls في الطلبات إذا استغرق تحويل بعض الملفات وقتًا أطول من غيرها. مثال:

لنفترض رسمًا للـ imports يستورد فيه الملف الأيسر الملف الأيمن:

```
main.js -> BigComponent.vue -> big-utils.js -> large-data.json
```

لا يمكن معرفة علاقة الـ import إلا بعد تحويل الملف. فإذا استغرق تحويل `BigComponent.vue` بعض الوقت، فعلى `big-utils.js` أن ينتظر دوره، وهكذا. وهذا يسبب waterfall داخليًا حتى مع وجود التحويل المسبق المدمج.

يتيح لك Vite تجهيز الملفات التي تعرف أنها كثيرة الاستخدام، مثل `big-utils.js`، عبر الخيار [`server.warmup`](/config/server-options.md#server-warmup). وبهذا يكون `big-utils.js` جاهزًا ومحفوظًا في الـ cache ليُقدَّم فورًا عند طلبه.

يمكنك معرفة الملفات كثيرة الاستخدام بتشغيل `vite --debug transform` وفحص السجلات:

```bash
vite:transform 28.72ms /@vite/client +1ms
vite:transform 62.95ms /src/components/BigComponent.vue +1ms
vite:transform 102.54ms /src/utils/big-utils.js +1ms
```

```js [vite.config.js]
export default defineConfig({
  server: {
    warmup: {
      clientFiles: [
        './src/components/BigComponent.vue',
        './src/utils/big-utils.js',
      ],
    },
  },
})
```

لاحظ أن عليك تجهيز الملفات كثيرة الاستخدام فقط حتى لا تُثقل على الـ dev server عند تشغيله. راجع الخيار [`server.warmup`](/config/server-options.md#server-warmup) لمزيد من المعلومات.

كما أن استخدام [`--open` أو `server.open`](/config/server-options.html#server-open) يحسّن الأداء أيضًا، إذ يجهّز Vite تلقائيًا الـ entry point لتطبيقك أو الـ URL المحدد للفتح.

## استخدم أدوات أقل أو أدوات native {#use-lesser-or-native-tooling}

يعتمد الحفاظ على سرعة Vite مع نمو قاعدة الشيفرة على تقليل العمل المطلوب على الملفات المصدرية (JS/TS/CSS).

أمثلة على تقليل العمل:

- استخدم CSS بدلًا من Sass/Less/Stylus متى أمكن، إذ يمكن لـ PostCSS / Lightning CSS التعامل مع التداخل (nesting).
- لا تحوّل ملفات SVG إلى components خاصة بأطر العمل (framework) الموجّهة للواجهات (React وVue وغيرهما). استوردها بدلًا من ذلك على هيئة سلاسل نصية (string) أو URLs.

أمثلة على استخدام أدوات native:

مع أن نواة Vite مبنية على أدوات native، فإن بعض الميزات ما زالت تستخدم أدوات غير native افتراضيًا لتوفير توافق أفضل ومجموعة ميزات أوسع. لكن قد يستحق ذلك الكلفة في التطبيقات الأكبر.

- جرّب الدعم التجريبي (experimental) لـ [LightningCSS](https://github.com/vitejs/vite/discussions/13835)
