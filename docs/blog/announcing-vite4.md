---
title: صدر Vite 4.0!
author:
  name: فريق Vite
date: 2022-12-09
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 4
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite4.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite4
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 4
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 4.0! {#vite-4-0-is-out}

_9 ديسمبر 2022_ - اطّلع على [الإعلان عن Vite 5.0](./announcing-vite5.md)

مرّت خمسة أشهر على [صدور](./announcing-vite3.md) Vite 3، وارتفع خلالها عدد مرات التنزيل الأسبوعية من npm من مليون إلى 2.5 مليون. ونضجت المنظومة أيضًا وما زالت تنمو. ففي [استطلاع Jamstack Conf](https://twitter.com/vite_js/status/1589665610119585793) لهذا العام قفزت نسبة الاستخدام بين المجتمع من 14% إلى 32%، مع الحفاظ على درجة رضا عالية بلغت 9.7. وشهدنا الإصدارات المستقرة من [Astro 1.0](https://astro.build/) و[Nuxt 3](https://v3.nuxtjs.org/) وغيرهما من أطر العمل (framework) المبنية على Vite، وهي أطر تبتكر وتتعاون فيما بينها: [SvelteKit](https://kit.svelte.dev/) و[Solid Start](https://www.solidjs.com/blog/introducing-solidstart) و[Qwik City](https://qwik.builder.io/qwikcity/overview/). وأعلن Storybook أن الدعم الكامل لـ Vite ميزة رئيسية في [Storybook 7.0](https://storybook.js.org/blog/first-class-vite-support-in-storybook/). كما أصبح Deno [يدعم Vite](https://www.youtube.com/watch?v=Zjojo9wdvmY). وينتشر استخدام [Vitest](https://vitest.dev) انتشارًا كبيرًا، وسيمثّل قريبًا نصف عمليات التنزيل التي يحصل عليها Vite من npm. وتستثمر Nx أيضًا في المنظومة، و[تدعم Vite رسميًا](https://nx.dev/packages/vite).

[![منظومة Vite 4](../images/ecosystem-vite4.webp)](https://viteconf.org/2022/replay)

وللتعبير عن النمو الذي شهده Vite والمشاريع المرتبطة به، اجتمعت منظومة Vite في 11 أكتوبر في [ViteConf 2022](https://viteconf.org/2022/replay). وقد حضر ممثلون عن أبرز أطر الويب والأدوات، وروَوا قصص الابتكار والتعاون. وفي لفتة رمزية، اختار فريق Rollup هذا اليوم بالذات لإصدار [Rollup 3](https://rollupjs.org).

واليوم يسعد [فريق](https://vite.dev/team) Vite، بمساعدة شركائنا في المنظومة، أن يعلن عن إصدار Vite 4، الذي يعتمد في وقت البناء (build time) على Rollup 3. وقد عملنا مع المنظومة لنضمن مسار ترقية سلسًا إلى هذا الإصدار الـ major الجديد. يستخدم Vite الآن [Rollup 3](https://github.com/vitejs/vite/issues/9870)، وهو ما سمح لنا بتبسيط تعامل Vite الداخلي مع الـ assets، ويحمل تحسينات كثيرة. اطّلع على [ملاحظات إصدار Rollup 3 هنا](https://github.com/rollup/rollup/releases/tag/v3.0.0).

![صورة غلاف الإعلان عن Vite 4](/og-image-announcing-vite4.webp)

روابط سريعة:

- [التوثيق](/)
- [دليل الـ migration](https://v4.vite.dev/guide/migration.html)
- [سجل التغييرات](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#400-2022-12-09)

التوثيق بلغات أخرى:

- [简体中文](https://cn.vite.dev/)
- [日本語](https://ja.vite.dev/)
- [Español](https://es.vite.dev/)

إذا بدأت استخدام Vite حديثًا، فننصحك بقراءة [لماذا Vite؟](https://vite.dev/guide/why.html) وبالاطلاع على [البدء](https://vite.dev/guide/) و[الميزات](https://vite.dev/guide/features). وإذا أردت المشاركة، فالمساهمات مرحّب بها على [GitHub](https://github.com/vitejs/vite). وقد ساهم في Vite قرابة [700 متعاون](https://github.com/vitejs/vite/graphs/contributors). تابع آخر الأخبار على [Twitter](https://twitter.com/vite_js) و[Mastodon](https://webtoo.ls/@vite)، أو تعاون مع الآخرين في [مجتمعنا على Discord](https://chat.vite.dev).

## ابدأ تجربة Vite 4 {#start-playing-with-vite-4}

استخدم `pnpm create vite` لإنشاء هيكل مشروع Vite بإطار العمل (framework) الذي تفضّله، أو افتح قالبًا (template) على الإنترنت لتجرّب Vite 4 عبر [vite.new](https://vite.new).

ويمكنك أيضًا تشغيل `pnpm create vite-extra` للوصول إلى قوالب أطر عمل وبيئات تشغيل (runtime) أخرى (Solid وDeno وSSR وقوالب المكتبات). وقوالب `create vite-extra` متاحة أيضًا عند تشغيل `create vite` ضمن الخيار `Others`.

لاحظ أن قوالب Vite الأولية مخصصة لتُستخدم كـ playground لاختبار Vite مع أطر عمل مختلفة. وعند بناء مشروعك القادم ننصحك بالرجوع إلى القوالب التي يوصي بها كل إطار. وبعض الأطر صارت تحوّل الآن من `create vite` إلى قوالبها أيضًا (`create-vue` و`Nuxt 3` لـ Vue، و`SvelteKit` لـ Svelte).

## الـ plugin الجديد لـ React الذي يستخدم SWC أثناء التطوير {#new-react-plugin-using-swc-during-development}

أصبح [SWC](https://swc.rs/) الآن بديلًا ناضجًا لـ [Babel](https://babeljs.io/)، خصوصًا في مشاريع React. وتنفيذ SWC لميزة React Fast Refresh أسرع بكثير من Babel، وهو الآن خيار أفضل لبعض المشاريع. ابتداءً من Vite 4 يتوفر اثنان من الـ plugins لمشاريع React، ولكل منهما مقايضة (trade-off) مختلفة. ونرى أن دعم الأسلوبين كليهما يستحق العناء في هذه المرحلة، وسنواصل استكشاف تحسينات لكلا الـ plugins مستقبلًا.

### @vitejs/plugin-react {#vitejs-plugin-react}

[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) هو plugin يستخدم esbuild وBabel، ويحقق HMR سريعًا بحجم package صغير، ويمنحك مرونة استخدام خط تحويل Babel.

### @vitejs/plugin-react-swc (جديد) {#vitejs-plugin-react-swc-new}

[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) هو plugin جديد يستخدم esbuild أثناء البناء، لكنه يستبدل Babel بـ SWC أثناء التطوير. وفي المشاريع الكبيرة التي لا تحتاج إلى الـ extensions غير القياسية الخاصة بـ React، قد يصبح الـ cold start والـ Hot Module Replacement (HMR) أسرع بكثير.

## توافق المتصفحات {#browser-compatibility}

يستهدف البناء للمتصفحات الحديثة الآن `safari14` افتراضيًا، لتوافق أوسع مع ES2020. وهذا يعني أن البناء الحديث يستطيع الآن استخدام [`BigInt`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)، وأن Vite لم يعد يعمل transpile لـ [عامل الدمج الصفري (nullish coalescing)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing). وإذا احتجت إلى دعم متصفحات أقدم، فيمكنك إضافة [`@vitejs/plugin-legacy`](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy) كالمعتاد.

## استيراد CSS كسلسلة نصية {#importing-css-as-a-string}

في Vite 3 كان استيراد الـ default export من ملف `.css` قد يؤدي إلى تحميل الـ CSS مرتين.

```ts
import cssString from './global.css'
```

وقد يحدث هذا التحميل المزدوج لأن ملف `.css` يُصدَر، ومن المرجح أن تُستخدم سلسلة الـ CSS النصية أيضًا في شيفرة التطبيق، كأن تحقنها بيئة تشغيل (runtime) إطار العمل (framework). وابتداءً من Vite 4 صار الـ default export لملفات `.css` [مهملًا (deprecated)](https://github.com/vitejs/vite/issues/11094). ويجب في هذه الحالة استخدام لاحقة (suffix) الـ query المسماة `?inline`، لأنها لا تُصدر أنماط ملفات `.css` المستوردة.

```ts
import stuff from './global.css?inline'
```

لمزيد من التفاصيل، انظر [دليل الـ migration](https://v4.vite.dev/guide/migration.html).

## متغيرات البيئة {#environment-variables}

يستخدم Vite الآن `dotenv` 16 و`dotenv-expand` 9 (بدلًا من `dotenv` 14 و`dotenv-expand` 5). وإذا كانت لديك قيمة تتضمن `#` أو `` ` ``، فعليك وضعها بين علامتي اقتباس.

```diff
-VITE_APP=ab#cd`ef
+VITE_APP="ab#cd`ef"
```

لمزيد من التفاصيل، انظر [`dotenv`](https://github.com/motdotla/dotenv/blob/master/CHANGELOG.md) و[سجل تغييرات `dotenv-expand`](https://github.com/motdotla/dotenv-expand/blob/master/CHANGELOG.md).

## ميزات أخرى {#other-features}

- اختصارات الـ CLI (اضغط `h` أثناء التطوير لعرضها كلها) ([#11228](https://github.com/vitejs/vite/pull/11228))
- دعم patch-package عند عمل pre-bundle للـ dependencies ([#10286](https://github.com/vitejs/vite/issues/10286))
- مخرجات سجلات بناء أنظف ([#10895](https://github.com/vitejs/vite/issues/10895)) والتحول إلى استخدام `kB` لتتوافق مع أدوات المطورين في المتصفح ([#10982](https://github.com/vitejs/vite/issues/10982))
- رسائل خطأ محسّنة أثناء الـ SSR ([#11156](https://github.com/vitejs/vite/issues/11156))

## تقليص حجم الـ package {#reduced-package-size}

يهتم Vite بحجمه ليسرّع التثبيت، خصوصًا في حالات استخدام الـ playgrounds للتوثيق ولإعادة إنتاج المشكلات. ومرة أخرى يحمل هذا الإصدار الـ major تحسينات في حجم package الخاص بـ Vite. فحجم تثبيت Vite 4 أقل بنسبة 23% مقارنةً بـ vite 3.2.5 (14.1 ميغابايت مقابل 18.3 ميغابايت).

## تحسينات في Vite Core {#upgrades-to-vite-core}

يواصل [Vite Core](https://github.com/vitejs/vite) و[vite-ecosystem-ci](https://github.com/vitejs/vite-ecosystem-ci) تطورهما ليوفّرا تجربة أفضل للقائمين على المشروع والمساهمين، ولنضمن أن تطوير Vite يواكب نمو المنظومة.

### إخراج plugins الأطر من النواة {#framework-plugins-out-of-core}

كان [`@vitejs/plugin-vue`](https://github.com/vitejs/vite-plugin-vue) و[`@vitejs/plugin-react`](https://github.com/vitejs/vite-plugin-react) جزءًا من الـ monorepo الخاص بنواة Vite منذ الإصدارات الأولى. وقد ساعدنا ذلك على الحصول على ملاحظات سريعة عند إجراء التغييرات، إذ كنا نختبر النواة والـ plugins ونصدرها معًا. أما الآن، ومع [vite-ecosystem-ci](https://github.com/vitejs/vite-ecosystem-ci)، فنستطيع الحصول على هذه الملاحظات والـ plugins مطوَّرة في مستودعات مستقلة. لذلك ابتداءً من Vite 4 [نُقلت خارج الـ monorepo الخاص بنواة Vite](https://github.com/vitejs/vite/pull/11158). ولهذا أهمية لتوجّه Vite المحايد تجاه أطر العمل (framework)، وسيتيح لنا بناء فرق مستقلة تتولى صيانة كل plugin. وإذا أردت الإبلاغ عن أخطاء أو طلب ميزات، فأنشئ الـ issues من الآن فصاعدًا في المستودعين الجديدين: [`vitejs/vite-plugin-vue`](https://github.com/vitejs/vite-plugin-vue) و[`vitejs/vite-plugin-react`](https://github.com/vitejs/vite-plugin-react).

### تحسينات في vite-ecosystem-ci {#vite-ecosystem-ci-improvements}

يوسّع [vite-ecosystem-ci](https://github.com/vitejs/vite-ecosystem-ci) نطاق الـ CI الخاص بـ Vite، إذ يوفّر عند الطلب تقارير عن حالة الـ CI في [معظم المشاريع الرئيسية الـ downstream](https://github.com/vitejs/vite-ecosystem-ci/tree/main/tests). ونشغّل vite-ecosystem-ci ثلاث مرات في الأسبوع على الفرع الرئيسي لـ Vite، فنتلقى تقارير في وقتها قبل أن نُدخل أي regression. وسيصبح Vite 4 قريبًا متوافقًا مع معظم المشاريع التي تستخدم Vite، وقد جهّزت هذه المشاريع فروعًا فيها التغييرات اللازمة وستصدرها خلال الأيام القليلة القادمة. ونستطيع أيضًا تشغيل vite-ecosystem-ci عند الطلب على الـ PRs بكتابة `/ecosystem-ci run` في تعليق، فنعرف [أثر التغييرات](https://github.com/vitejs/vite/pull/11269#issuecomment-1343365064) قبل أن تصل إلى الفرع الرئيسي.

## شكر وتقدير {#acknowledgments}

ما كان Vite 4 ليصدر لولا ساعات العمل التي لا تُحصى من مساهمي Vite، وكثير منهم من القائمين على مشاريع وplugins تابعة، ولولا جهود [فريق Vite](/team). فقد عملنا جميعًا معًا لتحسين تجربة المطور (DX) في Vite مرة أخرى، لكل إطار عمل (framework) وتطبيق يستخدمه. ونحن ممتنون لأننا نستطيع تطوير أساس مشترك لمنظومة بهذه الحيوية.

ونشكر أيضًا الأفراد والشركات الذين يرعون فريق Vite، والشركات التي تستثمر مباشرةً في مستقبله: فعمل [@antfu7](https://twitter.com/antfu7) على Vite والمنظومة يندرج ضمن الوظيفة في [Nuxt Labs](https://nuxtlabs.com/)، وتموّل [Astro](https://astro.build) عمل [@bluwyoo](https://twitter.com/bluwyoo) على نواة Vite، وتوظّف [StackBlitz](https://stackblitz.com/) [@patak_dev](https://twitter.com/patak_dev) للعمل بدوام كامل على Vite.

## الخطوات التالية {#next-steps}

سيكون تركيزنا العاجل على فرز الـ issues المفتوحة حديثًا لتفادي أي اضطراب بسبب أي regressions محتملة. وإذا أردت المشاركة ومساعدتنا في تحسين Vite، فنقترح أن تبدأ بفرز الـ issues. انضم إلى [Discord الخاص بنا](https://chat.vite.dev) وتواصل معنا في قناة `#contributing`. وساهم في تحسين `#docs`، و`#help` الآخرين. علينا أن نواصل بناء مجتمع مفيد ومرحِّب للموجة القادمة من المستخدمين مع استمرار نمو اعتماد Vite.

هناك جبهات كثيرة مفتوحة لمواصلة تحسين تجربة المطور لكل من اختار Vite لتشغيل أطر عمله (framework) وتطوير تطبيقاته. إلى الأمام!
