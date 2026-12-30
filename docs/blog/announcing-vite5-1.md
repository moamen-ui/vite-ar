---
title: صدر Vite 5.1!
author:
  name: فريق Vite
date: 2024-02-08
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 5.1
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite5-1.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite5-1
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 5.1
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 5.1! {#vite-5-1-is-out}

_8 فبراير 2024_

![صورة غلاف الإعلان عن Vite 5.1](/og-image-announcing-vite5-1.webp)

[صدر](./announcing-vite5.md) Vite 5 في نوفمبر الماضي، وكان قفزة كبيرة أخرى لـ Vite وللمنظومة. وقبل أسابيع قليلة احتفلنا ببلوغ 10 ملايين تنزيل أسبوعي على npm و900 مساهم في مستودع Vite. واليوم يسعدنا أن نعلن عن صدور Vite 5.1.

روابط سريعة: [التوثيق](/)، [سجل التغييرات](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#510-2024-02-08)

التوثيق بلغات أخرى: [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [Português](https://pt.vite.dev/)، [한국어](https://ko.vite.dev/)، [Deutsch](https://de.vite.dev/)

جرّب Vite 5.1 على الإنترنت في StackBlitz: [vanilla](https://vite.new/vanilla-ts)، [vue](https://vite.new/vue-ts)، [react](https://vite.new/react-ts)، [preact](https://vite.new/preact-ts)، [lit](https://vite.new/lit-ts)، [svelte](https://vite.new/svelte-ts)، [solid](https://vite.new/solid-ts)، [qwik](https://vite.new/qwik-ts).

إذا كنت جديدًا على Vite، فننصحك بقراءة دليلي [البدء](/guide/) و[الميزات](/guide/features) أولًا.

ولمتابعة آخر الأخبار، تابعنا على [X](https://x.com/vite_js) أو [Mastodon](https://webtoo.ls/@vite).

## الـ Vite Runtime API {#vite-runtime-api}

يضيف Vite 5.1 دعمًا تجريبيًا (experimental) لـ API جديد باسم Vite Runtime API. وهو يتيح تشغيل أي شيفرة بعد معالجتها أولًا عبر الـ plugins في Vite. ويختلف عن `server.ssrLoadModule` لأن تنفيذ بيئة التشغيل (runtime) منفصل عن الخادم (server). وهذا يتيح لكتّاب المكتبات وأطر العمل (framework) تنفيذ طبقة الاتصال الخاصة بهم بين الخادم وبيئة التشغيل. ويُراد لهذا الـ API الجديد أن يحل محل اللبنات الأساسية الحالية للـ SSR في Vite عندما يستقر.

ويقدّم الـ API الجديد فوائد كثيرة:

- دعم الـ HMR أثناء الـ SSR.
- هو منفصل عن الخادم، فلا حد لعدد العملاء (client) الذين يمكنهم استخدام خادم واحد، إذ يملك كل عميل cache خاصًا به للـ modules (بل يمكنك التواصل معه بالطريقة التي تريدها: عبر message channel أو fetch call أو استدعاء دالة (function) مباشر أو websocket).
- لا يعتمد على أي APIs مدمجة في node أو bun أو deno، فيمكنه العمل في أي بيئة (environment).
- يسهل دمجه مع الأدوات التي لها آلية خاصة بها لتشغيل الشيفرة (فيمكنك مثلًا توفير runner يستخدم `eval` بدلًا من `new AsyncFunction`).

[اقترح Pooya Parsa](https://github.com/nuxt/vite/pull/201) الفكرة الأولى، ونفّذها [Anthony Fu](https://github.com/antfu) في الـ package المسمّى [vite-node](https://www.npmjs.com/package/vite-node) ليكون [محرك الـ Dev SSR في Nuxt 3](https://antfu.me/posts/dev-ssr-on-nuxt)، ثم استُخدم لاحقًا أساسًا لـ [Vitest](https://vitest.dev) أيضًا. فالفكرة العامة لـ vite-node اختُبرت في الاستخدام الفعلي منذ وقت طويل. وهذا إصدار جديد من الـ API أعدّه [Vladimir Sheremet](https://github.com/sheremet-va) بعد إعادة تنفيذ vite-node داخل Vitest، مع الاستفادة مما تعلّمه ذلك العمل لجعل الـ API أقوى وأكثر مرونة عند إضافته إلى Vite Core. وقد استغرق الـ PR عامًا كاملًا، ويمكنك الاطلاع على تطوره والنقاشات مع القائمين على مشاريع المنظومة [هنا](https://github.com/vitejs/vite/issues/12165).

::: info
تطوّر الـ Vite Runtime API إلى الـ Module Runner API، الذي صدر في Vite 6 ضمن [الـ Environment API](/guide/api-environment).
:::

## الميزات {#features}

### دعم محسّن لـ `.css?url` {#improved-support-for-css-url}

صار استيراد ملفات CSS بوصفها URLs يعمل الآن بصورة موثوقة وصحيحة. وكانت هذه آخر عقبة متبقية أمام انتقال Remix إلى Vite. انظر ([#15259](https://github.com/vitejs/vite/issues/15259)).

### يدعم الخيار `build.assetsInlineLimit` الآن callback {#build-assetsinlinelimit-now-supports-a-callback}

يمكن للمستخدمين الآن [تمرير callback](/config/build-options.html#build-assetsinlinelimit) يُرجع قيمة منطقية (boolean) لتفعيل تضمين assets محددة صراحةً (opt in) أو استثنائها منه (opt out). وإذا أُرجعت `undefined` فيُطبَّق المنطق الافتراضي. انظر ([#15366](https://github.com/vitejs/vite/issues/15366)).

### تحسين الـ HMR للـ imports الدائرية {#improved-hmr-for-circular-import}

في Vite 5.0، كانت الـ modules المقبولة (accepted) داخل imports دائرية تُسبب دائمًا إعادة تحميل الصفحة كاملة، حتى لو كان العميل (client) قادرًا على معالجتها دون مشكلة. وقد خُفّف هذا القيد الآن ليُطبَّق الـ HMR دون إعادة تحميل الصفحة كاملة، لكن إذا حدث أي خطأ أثناء الـ HMR فسيُعاد تحميل الصفحة. انظر ([#15118](https://github.com/vitejs/vite/issues/15118)).

### دعم `ssr.external: true` لعمل externalize لجميع packages الـ SSR {#support-ssr-external-true-to-externalize-all-ssr-packages}

جرت العادة أن يعمل Vite externalize لجميع الـ packages باستثناء الـ linked packages. ويمكن استخدام هذا الخيار الجديد لإجبار Vite على عمل externalize لجميع الـ packages بما فيها الـ linked packages. وهذا مفيد في الاختبارات داخل الـ monorepos حين نريد محاكاة الحالة المعتادة التي يعمل فيها Vite externalize لكل الـ packages، أو عند استخدام `ssrLoadModule` لتحميل أي ملف ونريد دائمًا عمل externalize للـ packages لأن الـ HMR لا يعنينا. انظر ([#10939](https://github.com/vitejs/vite/issues/10939)).

### إتاحة الدالة `close` في الـ preview server {#expose-close-method-in-the-preview-server}

يتيح الـ preview server الآن الدالة `close`، التي تُنهي تشغيل الخادم (server) على الوجه الصحيح بما في ذلك جميع اتصالات الـ socket المفتوحة. انظر ([#15630](https://github.com/vitejs/vite/issues/15630)).

## تحسينات الأداء {#performance-improvements}

يزداد Vite سرعةً مع كل إصدار، وقد جاء Vite 5.1 حافلًا بتحسينات الأداء. قِسنا وقت تحميل 10K modules (شجرة بعمق 25 مستوى) باستخدام [vite-dev-server-perf](https://github.com/yyx990803/vite-dev-server-perf) لكل الإصدارات الـ minor منذ Vite 4.0. وهذا benchmark جيد لقياس أثر نهج Vite القائم على غياب الـ bundling. كل module هو ملف TypeScript صغير فيه عدّاد وimports لملفات أخرى في الشجرة، فهو يقيس في الأساس الوقت اللازم لإجراء الطلبات (request) بوصفها modules منفصلة. في Vite 4.0 استغرق تحميل 10K modules نحو 8 ثوانٍ على M1 MAX. وحققنا نقلة في [Vite 4.3 الذي ركّزنا فيه على الأداء](./announcing-vite4-3.md)، فصرنا نحمّلها في 6.35 ثانية. وفي Vite 5.1 تمكّنا من تحقيق قفزة أخرى في الأداء، إذ يقدّم Vite الآن الـ 10K modules في 5.35 ثانية.

![تطور وقت تحميل 10K modules في Vite](../images/vite5-1-10K-modules-loading-time.webp)

تعمل نتائج هذا الـ benchmark على Headless Puppeteer، وهي طريقة جيدة لمقارنة الإصدارات، لكنها لا تمثل الوقت الذي يشعر به المستخدمون. وعند تشغيل الـ 10K modules نفسها في نافذة التصفح المتخفي (Incognito) في Chrome نحصل على:

| 10K modules                              | Vite 5.0 | Vite 5.1 |
| ---------------------------------------- | :------: | :------: |
| وقت التحميل                              |  2892ms  |  2765ms  |
| وقت التحميل (مع الـ cache)               |  2778ms  |  2477ms  |
| إعادة تحميل الصفحة كاملة                 |  2003ms  |  1878ms  |
| إعادة تحميل الصفحة كاملة (مع الـ cache)  |  1682ms  |  1604ms  |

### تشغيل الـ CSS preprocessors في threads {#run-css-preprocessors-in-threads}

صار لدى Vite دعم يُفعَّل صراحةً (opt in) لتشغيل الـ CSS preprocessors في threads. ويمكنك تفعيله عبر [`css.preprocessorMaxWorkers: true`](/config/shared-options.html#css-preprocessormaxworkers). وفي مشروع Vuetify 2 انخفض وقت بدء تشغيل الـ dev server بنسبة 40% مع تفعيل هذه الميزة. وتوجد [مقارنة أداء لإعدادات أخرى في الـ PR](https://github.com/vitejs/vite/pull/13584#issuecomment-1678827918). انظر ([#13584](https://github.com/vitejs/vite/issues/13584)). [أرسل ملاحظاتك](https://github.com/vitejs/vite/discussions/15835).

### خيارات جديدة لتحسين الـ cold starts للخادم {#new-options-to-improve-server-cold-starts}

يمكنك ضبط `optimizeDeps.holdUntilCrawlEnd: false` للانتقال إلى آلية جديدة لتحسين الـ dependencies قد تفيد في المشاريع الكبيرة. وننظر في جعل هذه الآلية الافتراضية مستقبلًا. [أرسل ملاحظاتك](https://github.com/vitejs/vite/discussions/15834). ([#15244](https://github.com/vitejs/vite/issues/15244))

### الـ resolve أسرع بفضل الفحوصات المخزّنة في الـ cache {#faster-resolving-with-cached-checks}

صار التحسين `fs.cachedChecks` مفعّلًا افتراضيًا. وعلى Windows صارت الدالة `tryFsResolve` أسرع بنحو 14 مرة معه، وتسارع عمل الـ resolve للـ ids عمومًا بنحو 5 مرات في الـ benchmark المسمّى triangle. ([#15704](https://github.com/vitejs/vite/issues/15704))

### تحسينات داخلية في الأداء {#internal-performance-improvements}

حقق الـ dev server عدة مكاسب تدريجية في الأداء. فأضفنا middleware جديدًا للاختصار عند الاستجابة 304 ([#15586](https://github.com/vitejs/vite/issues/15586)). وتجنّبنا استدعاء `parseRequest` في المسارات كثيرة الاستخدام ([#15617](https://github.com/vitejs/vite/issues/15617)). وصار Rollup يُحمَّل بالـ lazy loading على نحو صحيح ([#15621](https://github.com/vitejs/vite/issues/15621))

## الميزات المهملة {#deprecations}

نواصل تقليص سطح الـ API في Vite كلما أمكن، ليسهل الحفاظ على صيانة المشروع على المدى الطويل.

### إهمال الخيار `as` في `import.meta.glob` {#deprecated-as-option-in-import-meta-glob}

انتقل المعيار إلى [Import Attributes](https://github.com/tc39/proposal-import-attributes)، لكننا لا نخطط لاستبدال `as` بخيار جديد في الوقت الحالي. وبدلًا من ذلك ننصح المستخدم بالانتقال إلى `query`. انظر ([#14420](https://github.com/vitejs/vite/issues/14420)).

### إزالة الـ pre-bundling التجريبي وقت البناء {#removed-experimental-build-time-pre-bundling}

أُزيل الـ pre-bundling وقت البناء (build time)، وهو ميزة تجريبية (experimental) أُضيفت في Vite 3. فبعد أن حوّل Rollup 4 الـ parser لديه إلى native، مع العمل على Rolldown، لم تعد مبررات هذه الميزة قائمة، لا من حيث الأداء ولا من حيث التباين بين التطوير والبناء. ونريد مواصلة تحسين الاتساق بين التطوير والبناء، وقد خلصنا إلى أن استخدام Rolldown في «الـ pre-bundling أثناء التطوير» و«البناء للإنتاج» هو الرهان الأفضل مستقبلًا. وقد ينفّذ Rolldown الـ caching أيضًا بطريقة أكثر كفاءة بكثير أثناء البناء من الـ pre-bundling للـ dependencies. انظر ([#15184](https://github.com/vitejs/vite/issues/15184)).

## شارك معنا {#get-involved}

نحن ممتنون لـ[900 مساهم في Vite Core](https://github.com/vitejs/vite/graphs/contributors)، وللقائمين على الـ plugins والتكاملات والأدوات والترجمات الذين يواصلون دفع المنظومة إلى الأمام. وإذا كنت تستمتع بـ Vite، فندعوك إلى المشاركة ومساعدتنا. اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md)، وانضم إلى [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، والإجابة عن الأسئلة في [GitHub Discussions](https://github.com/vitejs/vite/discussions)، ومساعدة الآخرين في المجتمع عبر [Vite Land](https://chat.vite.dev).

## شكر وتقدير {#acknowledgments}

أصبح Vite 5.1 ممكنًا بفضل مجتمع المساهمين والقائمين على مشاريع المنظومة و[فريق Vite](/team). وتحية إلى الأفراد والشركات الذين يرعون تطوير Vite: [StackBlitz](https://stackblitz.com/) و[Nuxt Labs](https://nuxtlabs.com/) و[Astro](https://astro.build) لتوظيفهم أعضاء في فريق Vite. وتحية كذلك إلى الرعاة على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite) و[GitHub Sponsors الخاص بـ Evan You](https://github.com/sponsors/yyx990803).
