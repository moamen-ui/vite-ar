---
title: صدر Vite 6.0!
author:
  name: فريق Vite
date: 2024-11-26
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 6
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite6.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite6
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 6
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 6.0! {#vite-6-0-is-out}

_26 نوفمبر 2024_

![صورة غلاف الإعلان عن Vite 6](/og-image-announcing-vite6.webp)

نخطو اليوم خطوة كبيرة أخرى في قصة Vite. ويسعد [فريق](/team) Vite و[المساهمين](https://github.com/vitejs/vite/graphs/contributors) وشركاء المنظومة أن يعلنوا عن صدور Vite 6.

لقد كان عامًا حافلًا. فما زال انتشار Vite يتسع، إذ قفزت التنزيلات الأسبوعية على npm من 7.5 مليون إلى 17 مليونًا منذ صدور Vite 5 قبل عام. ولا يحظى [Vitest](https://vitest.dev) بتفضيل متزايد من المستخدمين فحسب، بل بدأ يكوّن منظومة خاصة به أيضًا. فمثلًا، صارت لدى [Storybook](https://storybook.js.org) إمكانات اختبار جديدة تعمل بـ Vitest.

وانضمت أطر عمل (framework) جديدة إلى منظومة Vite، منها [TanStack Start](https://tanstack.com/start) و[One](https://onestack.dev/) و[Ember](https://emberjs.com/) وغيرها. وتتسارع وتيرة الابتكار في أطر عمل الويب. ويمكنك الاطلاع على التحسينات التي يعمل عليها القائمون على [Astro](https://astro.build/) و[Nuxt](https://nuxt.com/) و[SvelteKit](https://kit.svelte.dev/) و[Solid Start](https://www.solidjs.com/blog/introducing-solidstart) و[Qwik City](https://qwik.builder.io/qwikcity/overview/) و[RedwoodJS](https://redwoodjs.com/) و[React Router](https://reactrouter.com/)، والقائمة تطول.

ويستخدم Vite كلٌّ من OpenAI وGoogle وApple وMicrosoft وNASA وShopify وCloudflare وGitLab وReddit وLinear، وغيرها كثير. وقبل شهرين بدأنا قائمة بـ[الشركات التي تستخدم Vite](https://github.com/vitejs/companies-using-vite). ويسعدنا أن نرى كثيرًا من المطورين يرسلون إلينا PRs لإضافة شركاتهم إلى القائمة. ومن الصعب تصديق كم نمت المنظومة التي بنيناها معًا منذ خطا Vite خطواته الأولى.

![التنزيلات الأسبوعية لـ Vite على npm](../images/vite6-npm-weekly-downloads.webp)

## تسريع منظومة Vite {#speeding-up-the-vite-ecosystem}

في الشهر الماضي اجتمع المجتمع في النسخة الثالثة من [ViteConf](https://viteconf.org/24/replay)، التي استضافتها [StackBlitz](https://stackblitz.com) مرة أخرى. وكانت أكبر مؤتمرات Vite، بحضور واسع من البنّائين في المنظومة. ومن بين الإعلانات، أعلن Evan You عن [VoidZero](https://voidzero.dev/posts/announcing-voidzero-inc)، وهي شركة تتفرغ لبناء toolchain تطوير مفتوح المصدر وعالي الأداء وموحّد لمنظومة JavaScript. وتقف VoidZero وراء [Rolldown](https://rolldown.rs) و[Oxc](https://oxc.rs)، ويحقق فريقها تقدمًا كبيرًا يجعلهما جاهزين بسرعة ليعتمد Vite عليهما. شاهد كلمة Evan الرئيسية لتعرف المزيد عن الخطوات القادمة نحو مستقبل Vite القائم على Rust.

<YouTubeVideo videoId="EKvvptbTx6k?si=EZ-rFJn4pDW3tUvp" />

وكشفت [Stackblitz](https://stackblitz.com) عن [bolt.new](https://bolt.new)، وهو تطبيق Remix يجمع بين Claude وWebContainers ويتيح لك أن تكتب الأوامر النصية وتحرّر وتشغّل وتنشر تطبيقات full-stack. وأعلن Nate Weiner عن [One](https://onestack.dev/)، وهو إطار عمل (framework) جديد لـ React يعمل بـ Vite للويب والتطبيقات الأصلية. وعرضت Storybook أحدث [ميزات الاختبار](https://youtu.be/8t5wxrFpCQY?si=PYZoWKf-45goQYDt) لديها المعتمدة على Vitest. وغير ذلك كثير. وننصحك بمشاهدة [الكلمات الثلاث والأربعين كلها](https://www.youtube.com/playlist?list=PLqGQbXn_GDmnObDzgjUF4Krsfl6OUKxtp). فقد بذل المتحدثون جهدًا كبيرًا ليطلعونا على ما يعمل عليه كل مشروع.

وحصل Vite كذلك على صفحة رئيسية جديدة ونطاق نظيف. وينبغي أن تحدّث الـ URLs لديك لتشير إلى النطاق الجديد [vite.dev](https://vite.dev) من الآن فصاعدًا. وقد أنجزت VoidZero التصميم والتنفيذ الجديدين، على يد الفريق نفسه الذي صنع موقعها. ونوجّه تحية إلى [Vicente Rodriguez](https://bento.me/rmoon) و[Simon Le Marchant](https://marchantweb.com/).

## وصل الإصدار major التالي من Vite {#the-next-vite-major-is-here}

يُعدّ Vite 6 أهم إصدار major منذ Vite 2. ونتطلع إلى الشراكة مع المنظومة لمواصلة توسيع ما نتشاركه عبر APIs جديدة، ومن خلال أساس أكثر إتقانًا نبني عليه كالمعتاد.

روابط سريعة:

- [التوثيق](/)
- الترجمات: [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [Português](https://pt.vite.dev/)، [한국어](https://ko.vite.dev/)، [Deutsch](https://de.vite.dev/)
- [دليل الـ migration](/guide/migration)
- [سجل التغييرات على GitHub](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#600-2024-11-26)

إذا كنت جديدًا على Vite، فننصحك بقراءة دليلي [البدء](/guide/) و[الميزات](/guide/features) أولًا.

نشكر أكثر من [ألف مساهم في Vite Core](https://github.com/vitejs/vite/graphs/contributors)، والقائمين على الـ plugins والتكاملات والأدوات والترجمات في منظومة Vite وكل من ساهم فيها، فقد ساعدونا في صياغة هذا الإصدار major الجديد. وندعوك إلى المشاركة ومساعدتنا في تحسين Vite للمنظومة كلها. وللمزيد، اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md).

وللبدء، نقترح أن تساعد في [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، وإرسال PRs لاختبارات فاشلة بناءً على الـ issues المفتوحة، ودعم الآخرين في [Discussions](https://github.com/vitejs/vite/discussions) وفي [منتدى المساعدة](https://discord.com/channels/804011606160703521/1019670660856942652) على Vite Land. وإن أردت التحدث إلينا، فانضم إلى [مجتمعنا على Discord](https://chat.vite.dev) وألقِ التحية في [قناة #contributing](https://discord.com/channels/804011606160703521/804439875226173480).

ولمتابعة آخر أخبار منظومة Vite ونواته، تابعنا على [Bluesky](https://bsky.app/profile/vite.dev) أو [X](https://twitter.com/vite_js) أو [Mastodon](https://webtoo.ls/@vite).

## البدء مع Vite 6 {#getting-started-with-vite-6}

يمكنك استخدام `pnpm create vite` لإنشاء هيكل تطبيق Vite سريعًا مع إطار العمل (framework) الذي تفضّله، أو تجربة Vite 6 على الإنترنت عبر [vite.new](https://vite.new). ويمكنك أيضًا تشغيل `pnpm create vite-extra` للوصول إلى قوالب (template) من أطر عمل وبيئات تشغيل (runtime) أخرى (Solid وDeno وSSR وقوالب البدء للمكتبات). كما تتوفر قوالب `create vite-extra` عند تشغيل `create vite` ضمن الخيار `Others`.

وقوالب البدء في Vite مخصصة لتكون playground لتجربة Vite مع أطر عمل مختلفة. أما عند بناء مشروعك القادم، فينبغي أن تعتمد على قالب البدء الذي يوصي به كل إطار عمل. ويوفّر `create vite` أيضًا اختصارًا لإعداد قوالب البدء الصحيحة لدى بعض أطر العمل، مثل `create-vue` و`Nuxt 3` و`SvelteKit` و`Remix` و`Analog` و`Angular`.

## دعم Node.js {#node-js-support}

يدعم Vite 6 الإصدارات 18 و20 و22 فما فوق من Node.js، على غرار Vite 5. وقد أُسقط دعم Node.js 21. ويُسقط Vite دعم الإصدارات الأقدم من Node.js بعد وصولها إلى [نهاية عمرها (EOL)](https://endoflife.date/nodejs). وتنتهي صلاحية Node.js 18 في نهاية أبريل 2025، وبعدها قد نصدر إصدارًا major جديدًا لرفع الحد الأدنى المطلوب من Node.js.

## الـ Environment API التجريبي {#experimental-environment-api}

يزداد Vite مرونة مع الـ Environment API الجديد. وستتيح هذه الـ APIs الجديدة لمؤلفي أطر العمل (framework) أن يقدموا تجربة تطوير أقرب إلى الإنتاج، وللمنظومة أن تتشارك لبنات بناء جديدة. ولا يتغير شيء إن كنت تبني SPA؛ فعند استخدام Vite مع بيئة (environment) واحدة للعميل (client) تعمل الأمور كما كانت. وحتى تطبيقات الـ SSR المخصصة يظل Vite 6 متوافقًا معها من الإصدارات السابقة. والجمهور المستهدف الرئيسي للـ Environment API هم مؤلفو أطر العمل.

وللمستخدمين النهائيين الفضوليين، كتب [Sapphi](https://github.com/sapphi-red) دليلًا ممتازًا هو [مقدمة إلى الـ Environment API](https://green.sapphi.red/blog/increasing-vites-potential-with-the-environment-api). وهو نقطة بداية رائعة لفهم سبب سعينا إلى جعل Vite أكثر مرونة.

وإذا كنت مؤلف إطار عمل أو قائمًا على أحد الـ plugins في Vite وتريد الاستفادة من الـ APIs الجديدة، فيمكنك معرفة المزيد في [أدلة الـ Environment API](https://main.vite.dev/guide/api-environment).

ونشكر كل من شارك في تحديد الـ APIs الجديدة وتنفيذها. تبدأ القصة مع Vite 2 الذي تبنّى نموذج تطوير الـ SSR دون bundling الذي ابتكره [Rich Harris](https://github.com/Rich-Harris) وفريق [SvelteKit](https://svelte.dev/docs/kit). ثم فتح تحويل الـ SSR في Vite الباب أمام [Anthony Fu](https://github.com/antfu/) و[Pooya Parsa](https://github.com/pi0) لإنشاء vite-node وتحسين [تجربة الـ SSR أثناء التطوير في Nuxt](https://antfu.me/posts/dev-ssr-on-nuxt). واستخدم Anthony الأداة vite-node لتشغيل [Vitest](https://vitest.dev)، وواصل [Vladimir Sheremet](https://github.com/sheremet-va) تحسينها ضمن العمل على صيانة Vitest. وفي بداية 2023 بدأ Vladimir العمل على نقل vite-node إلى Vite Core، وأصدرناه بعد عام باسم Runtime API في Vite 5.1. ودفعتنا ملاحظات شركاء المنظومة (وتحية خاصة لفريق Cloudflare) إلى إعادة بناء بيئات Vite بصورة أكثر طموحًا. ويمكنك معرفة المزيد عن القصة في [كلمة Patak في ViteConf 24](https://www.youtube.com/watch?v=WImor3HDyqU?si=EZ-rFJn4pDW3tUvp).

وشارك كل أعضاء فريق Vite في تحديد الـ API الجديد، وصُمّم بالتعاون مع ملاحظات من مشاريع كثيرة في المنظومة. شكرًا لكل من شارك! وندعوك إلى المشاركة إن كنت تبني إطار عمل أو plugin أو أداة فوق Vite. فالـ APIs الجديدة تجريبية. وسنعمل مع المنظومة لمراجعة كيفية استخدام هذه الـ APIs ثم نثبّتها في الإصدار major القادم. وإن أردت طرح أسئلة أو تقديم ملاحظات، فهناك [نقاش مفتوح على GitHub هنا](https://github.com/vitejs/vite/discussions/16358).

## أهم التغييرات {#main-changes}

- [القيمة الافتراضية للخيار `resolve.conditions`](https://v6.vite.dev/guide/migration#default-value-for-resolve-conditions)
- [JSON stringify](https://v6.vite.dev/guide/migration#json-stringify)
- [دعم أوسع للإشارات إلى الـ assets في عناصر HTML](https://v6.vite.dev/guide/migration#extended-support-of-asset-references-in-html-elements)
- [postcss-load-config](https://v6.vite.dev/guide/migration#postcss-load-config)
- [يستخدم Sass الآن الـ API الحديث افتراضيًا](https://v6.vite.dev/guide/migration#sass-now-uses-modern-api-by-default)
- [تخصيص اسم ملف ناتج CSS في الـ library mode](https://v6.vite.dev/guide/migration#customize-css-output-file-name-in-library-mode)
- [وتغييرات أخرى لا يُتوقع أن تؤثر إلا في قلة من المستخدمين](https://v6.vite.dev/guide/migration#advanced)

وهناك أيضًا صفحة جديدة هي [التغييرات الكاسرة](/changes/) تسرد كل التغييرات المخطط لها والمدروسة والسابقة في Vite.

## الـ migration إلى Vite 6 {#migrating-to-vite-6}

في معظم المشاريع ينبغي أن يكون الترقّي إلى Vite 6 مباشرًا، لكننا ننصح بمراجعة [دليل الـ migration المفصّل](/guide/migration) قبل الترقّي.

القائمة الكاملة للتغييرات موجودة في [سجل تغييرات Vite 6](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#500-2024-11-26).

## شكر وتقدير {#acknowledgments}

جاء Vite 6 ثمرة ساعات عمل طويلة من مجتمع المساهمين، والقائمين على المشاريع التي تعتمد على Vite، ومؤلفي الـ plugins، و[فريق Vite](/team). ونقدّر الأفراد والشركات الذين يرعون تطوير Vite. ويأتيكم Vite من [VoidZero](https://voidzero.dev) بالشراكة مع [StackBlitz](https://stackblitz.com/) و[Nuxt Labs](https://nuxtlabs.com/) و[Astro](https://astro.build). وتحية للرعاة على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite).
