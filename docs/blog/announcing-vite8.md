---
title: صدر Vite 8.0!
author:
  name: فريق Vite
date: 2026-03-12
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 8
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite8.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite8
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 8
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 8.0! {#vite-8-0-is-out}

_12 مارس 2026_

![صورة غلاف الإعلان عن Vite 8](/og-image-announcing-vite8.webp)

يسعدنا أن نعلن عن الإصدار المستقر من Vite 8! عندما أُطلق Vite أول مرة، راهنّا رهانًا عمليًا على اثنين من الـ bundlers: esbuild للسرعة أثناء التطوير، وRollup لعمليات البناء المحسّنة للإنتاج. وقد أفادنا هذا الرهان سنوات طويلة. ونحن ممتنون جدًا للقائمين على Rollup وesbuild، فلولاهم ما نجح Vite. واليوم يصبح الاثنان واحدًا: يأتي Vite 8 مع [Rolldown](https://rolldown.rs/) بوصفه الـ bundler الوحيد الموحّد، المبني بلغة Rust، ويوفّر عمليات بناء أسرع بما يصل إلى 10-30 ضعفًا مع الحفاظ على التوافق الكامل مع الـ plugins. وهذا أهم تغيير معماري منذ Vite 2.

يُنزَّل Vite الآن 65 مليون مرة في الأسبوع، وتواصل المنظومة نموها مع كل إصدار. ولمساعدة المطورين على التنقل بين الـ plugins المتزايدة باستمرار، أطلقنا أيضًا [registry.vite.dev](https://registry.vite.dev)، وهو دليل يمكن البحث فيه عن الـ plugins الخاصة بـ Vite وRolldown وRollup، ويجمع بيانات الـ plugins من npm يوميًا.

روابط سريعة:

- [التوثيق](/)
- الترجمات: [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [Português](https://pt.vite.dev/)، [한국어](https://ko.vite.dev/)، [Deutsch](https://de.vite.dev/)، [فارسی](https://fa.vite.dev/)
- [دليل الـ migration](/guide/migration)
- [سجل التغييرات على GitHub](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

جرّب Vite 8 على الإنترنت عبر [vite.new](https://vite.new)، أو أنشئ هيكل تطبيق Vite محليًا مع إطار العمل (framework) الذي تفضّله بتشغيل الأمر `pnpm create vite`. وللمزيد من المعلومات، راجع [دليل البدء](/guide/).

ندعوك إلى مساعدتنا في تحسين Vite (لتنضم إلى أكثر من [1.2 ألف مساهم في Vite Core](https://github.com/vitejs/vite/graphs/contributors))، أو تحسين الـ dependencies التي يعتمد عليها، أو الـ plugins والمشاريع في المنظومة. وللمزيد، اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md). ومن الطرق الجيدة للبدء [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، وإرسال PRs للاختبارات بناءً على الـ issues المفتوحة، ودعم الآخرين في [Discussions](https://github.com/vitejs/vite/discussions) أو في [منتدى المساعدة](https://discord.com/channels/804011606160703521/1019670660856942652) على Vite Land. وإن كانت لديك أسئلة، فانضم إلى [مجتمعنا على Discord](https://chat.vite.dev) وتحدّث معنا في [قناة #contributing](https://discord.com/channels/804011606160703521/804439875226173480).

وللبقاء على اطلاع والتواصل مع الآخرين الذين يبنون على Vite، تابعنا على [Bluesky](https://bsky.app/profile/vite.dev) أو [X](https://twitter.com/vite_js) أو [Mastodon](https://webtoo.ls/@vite).

## إصدار Vite المبني على Rolldown {#the-rolldown-powered-vite}

### المشكلة {#the-problem}

اعتمد Vite منذ إصداراته الأولى على اثنين من الـ bundlers المنفصلة لتلبية احتياجات مختلفة. تولّى [esbuild](https://esbuild.github.io/) التصريف السريع أثناء التطوير (الـ pre-bundling للـ dependencies وتحويلات TypeScript وJSX)، فبدت تجربة التطوير فورية. وتولّى [Rollup](https://rollupjs.org/) الـ bundling للإنتاج والـ chunking والتحسين، وكان الـ plugin API الغني فيه أساسًا لمنظومة الـ plugins في Vite كلها.

وقد أفاد هذا النهج القائم على استخدام اثنين من الـ bundlers مشروع Vite سنوات طويلة. فقد أتاح لنا التركيز على تجربة المطور والتنسيق بدلًا من إعادة اختراع الـ parsing والـ bundling من الصفر. لكنه جاء مع مقايضات (trade-off). فوجود خطَّي تحويل (pipeline) منفصلين يعني نظامين منفصلين للـ plugins، ويعني كمية متزايدة من شيفرة الربط اللازمة للحفاظ على تزامن الخطين. وتراكمت مع الوقت حالات نادرة (edge case) تتعلق بعدم اتساق التعامل مع الـ modules، وكان كل إصلاح للمواءمة في أحد الخطين يخاطر بإحداث فروق في الخط الآخر.

### الحل {#the-solution}

[Rolldown](https://rolldown.rs/) هو bundler مبني بلغة Rust طوّره فريق [VoidZero](https://voidzero.dev) لمعالجة هذه التحديات مباشرةً. وقد صُمّم لتحقيق ثلاثة أهداف:

- **الأداء:** يعمل Rolldown بسرعة native لأنه مكتوب بلغة Rust. وفي اختبارات الأداء (benchmark) يكون [أسرع من Rollup بما يتراوح بين 10 و30 ضعفًا](https://github.com/rolldown/benchmarks)، ويضاهي esbuild في مستوى الأداء.
- **التوافق:** يدعم Rolldown الـ plugin API نفسه الذي يدعمه Rollup وVite. وتعمل معظم الـ plugins الحالية الخاصة بـ Vite دون إعداد مع Vite 8.
- **ميزات متقدمة:** يتيح الـ bundler الموحّد الواحد إمكانات كان تحقيقها صعبًا أو مستحيلًا مع الاعتماد على اثنين من الـ bundlers، ومنها وضع الـ full bundle، وتقسيم أكثر مرونة للـ chunks، وcache دائم على مستوى الـ module، ودعم Module Federation.

### الطريق إلى الإصدار المستقر {#the-journey-to-stable}

جاء الـ migration إلى Rolldown مدروسًا ومدفوعًا بالمجتمع. ففي البداية صدر الـ package المنفصل [`rolldown-vite`](https://voidzero.dev/posts/announcing-rolldown-vite) بوصفه نسخة تقنية تجريبية، ليتمكن المتبنّون الأوائل من اختبار تكامل Rolldown دون التأثير في الإصدار المستقر من Vite. وكانت ملاحظات هؤلاء المتبنّين الأوائل ذات قيمة كبيرة، فقد اختبروا التكامل على مشاريع حقيقية بمختلف الأشكال والأحجام، وكشفوا حالات نادرة (edge case) ومشكلات توافق تمكّنا من معالجتها قبل الإصدار الأوسع. وأعددنا أيضًا مجموعة CI مخصصة تتحقق من أهم الـ plugins وأطر العمل (framework) الخاصة بـ Vite مقابل الـ bundler الجديد، فاكتشفنا الـ regressions مبكرًا وعزّزنا الثقة في مسار الـ migration.

وفي ديسمبر 2025 أصدرنا [النسخة التجريبية beta من Vite 8](/blog/announcing-vite8-beta) مع تكامل كامل مع Rolldown. وخلال فترة الـ beta، انتقل Rolldown نفسه من مرحلة الـ beta إلى مرحلة الـ release candidate، مع تحسينات متواصلة بفضل اختبارات مجتمع Vite وملاحظاته.

### الأداء في الواقع {#real-world-performance}

خلال مرحلتي المعاينة والـ beta من `rolldown-vite`، أبلغت عدة شركات عن انخفاض ملموس في أوقات البناء (build time) للإنتاج:

- **Linear:** انخفض وقت البناء للإنتاج من 46 ثانية إلى 6 ثوانٍ
- **Ramp:** انخفاض بنسبة 57% في وقت البناء
- **Mercedes-Benz.io:** انخفاض يصل إلى 38% في وقت البناء
- **Beehiiv:** انخفاض بنسبة 64% في وقت البناء

وقد يكون الأثر ملحوظًا بصورة خاصة في المشاريع الكبيرة، ونتوقع مزيدًا من التحسينات مع استمرار تطور Rolldown.

### الـ toolchain الموحّد {#a-unified-toolchain}

مع Vite 8 يصبح Vite نقطة الدخول إلى toolchain متكامل من البداية إلى النهاية، تتعاون فرقه تعاونًا وثيقًا: أداة البناء (Vite)، والـ bundler (Rolldown)، والمصرّف (compiler) ([Oxc](https://oxc.rs/)). ويضمن هذا الانسجام سلوكًا متسقًا في طبقات الـ toolchain كلها، من الـ parsing والـ resolving إلى التحويل والـ minification. ويعني أيضًا أننا نستطيع تبنّي مواصفات اللغة الجديدة بسرعة مع تطور JavaScript. وبفضل التكامل العميق بين الطبقات، يمكننا السعي إلى تحسينات كانت بعيدة المنال سابقًا، مثل الاستفادة من التحليل الدلالي (semantic analysis) في Oxc لتحسين الـ tree-shaking في Rolldown.

### شكرًا للمجتمع {#thank-you-to-the-community}

لم يكن أي من هذا ليتحقق لولا المجتمع الأوسع. ونودّ أن نعبّر عن شكرنا العميق لفرق أطر العمل (framework) ([SvelteKit](https://svelte.dev/docs/kit/introduction) و[React Router](https://reactrouter.com/) و[Storybook](https://storybook.js.org/) و[Astro](https://astro.build/) و[Nuxt](https://nuxt.com/) وغيرها كثير) التي اختبرت `rolldown-vite` مبكرًا، وفتحت تقارير أخطاء مفصلة، وعملت معنا على حل مشكلات التوافق. ونحن ممتنون بالقدر نفسه لكل مطور جرّب الـ beta، وشاركنا ما حققه من تحسن في أوقات البناء (build time)، وأبلغ عن الجوانب غير المصقولة التي ساعدتنا في إتقان هذا الإصدار. وقد جعلت رغبتكم في اختبار الـ migration على مشاريع حقيقية الانتقال إلى Rolldown أكثر سلاسة وموثوقية.

## دعم Node.js {#node-js-support}

يتطلب Vite 8 إصدار Node.js 20.19+ أو 22.12+، وهما المتطلبان نفسهما اللذان يشترطهما Vite 7. وتضمن هاتان النسختان أن يدعم Node.js الاستدعاء `require(esm)` دون خيار إضافي، ما يتيح توزيع Vite بصيغة ESM فقط.

## ميزات إضافية {#additional-features}

إلى جانب التكامل مع Rolldown، يتضمن Vite 8 عدة ميزات جديرة بالذكر:

- **الـ Devtools المدمجة:** يأتي Vite 8 بالخيار [`devtools`](/config/shared-options#devtools) لتفعيل [Vite Devtools](https://devtools.vite.dev/)، وهو مجموعة أدوات للمطورين لتصحيح الأخطاء والتحليل. ويوفّر Vite Devtools رؤية أعمق لمشاريعك القائمة على Vite مباشرةً من الـ dev server.

- **دعم مدمج لـ `paths` في ملف tsconfig:** يمكن للمطورين تفعيل الـ resolution للـ aliases المعرَّفة عبر `paths` في TypeScript بضبط الخيار [`resolve.tsconfigPaths`](/config/shared-options.md#resolve-tsconfigpaths) على `true`. وله كلفة أداء صغيرة، ولذلك لا يكون مفعّلًا افتراضيًا.

- **دعم `emitDecoratorMetadata`:** صار لدى Vite 8 دعم تلقائي مدمج للخيار `emitDecoratorMetadata` في TypeScript، فلم تعد هناك حاجة إلى plugins خارجية. لمزيد من التفاصيل، انظر صفحة [الميزات](/guide/features.md#emitdecoratormetadata).

- **دعم Wasm في الـ SSR:** صارت [imports من النوع `.wasm?init`](/guide/features#webassembly) تعمل في بيئات (environment) الـ SSR، فتتسع ميزة WebAssembly في Vite لتشمل الـ server-side rendering.

- **تمرير سجل console الخاص بالمتصفح:** يستطيع Vite 8 تمرير سجلات console وأخطاء المتصفح إلى طرفية الـ dev server. وهذا مفيد خصوصًا عند العمل مع الـ coding agents، إذ تظهر أخطاء العميل (client) أثناء التشغيل في ناتج الـ CLI. فعّله بالخيار [`server.forwardConsole`](/config/server-options.md#server-forwardconsole) الذي يُفعَّل تلقائيًا عند اكتشاف الـ coding agent.

## الـ plugin المسمّى `@vitejs/plugin-react` في الإصدار 6 {#vitejs-plugin-react-v6}

بالتزامن مع Vite 8، نصدر الإصدار 6 من `@vitejs/plugin-react`. يستخدم الـ plugin الآن Oxc لتحويل React Refresh. ولم يعد Babel من الـ dependencies، فصار حجم التثبيت أصغر.

وللمشاريع التي تحتاج إلى [React Compiler](https://react.dev/learn/react-compiler)، يوفّر الإصدار 6 الـ helper المسمّى `reactCompilerPreset` الذي يعمل مع `@rolldown/plugin-babel`، فيمنحك مسارًا صريحًا للتفعيل (opt-in) دون تحميل الإعداد الافتراضي أي عبء.

لمزيد من التفاصيل، انظر [ملاحظات الإصدار](https://github.com/vitejs/vite-plugin-react/releases/tag/plugin-react%406.0.0).

لاحظ أن الإصدار 5 ما زال يعمل مع Vite 8، فيمكنك ترقية الـ plugin بعد ترقية Vite.

## نظرة إلى المستقبل {#looking-ahead}

يفتح التكامل مع Rolldown الباب أمام تطويرات وتحسينات. وهذا ما نعمل عليه لاحقًا:

- **وضع الـ full bundle** (تجريبي): يعمل هذا الوضع bundle للـ modules أثناء التطوير، على غرار البناء للإنتاج. وتشير النتائج الأولية إلى بدء تشغيل الـ dev server أسرع بثلاثة أضعاف، وإعادة تحميل الصفحة كاملة أسرع بنسبة 40%، وطلبات (request) شبكة أقل بعشرة أضعاف. ويكون الأثر كبيرًا خصوصًا في المشاريع الكبيرة التي يبلغ فيها أسلوب التطوير دون bundling حدود قدرته على التوسع.

- [**نقل الـ AST الخام**](https://github.com/oxc-project/oxc/issues/2409) (Raw AST transfer): يتيح للـ plugins المكتوبة بلغة JavaScript الوصول إلى الـ AST الذي تنتجه Rust بأقل عبء إضافي (overhead) للتسلسل (serialization)، فيسدّ فجوة الأداء بين الأجزاء الداخلية المكتوبة بلغة Rust وشيفرة الـ plugins المكتوبة بلغة JavaScript.

- [**تحويلات native لـ MagicString**](https://rolldown.rs/in-depth/native-magic-string#native-magicstring) (Native MagicString transforms): تتيح تحويلات مخصصة يبقى منطقها في JavaScript بينما تُنفَّذ عملية معالجة السلاسل النصية (string) في Rust.

- **تحقيق استقرار الـ Environment API:** نعمل على جعل الـ Environment API مستقرًا. وقد بدأت المنظومة اجتماعات دورية لتتعاون بصورة أفضل.

## حجم التثبيت {#install-size}

نريد أن نكون شفافين بشأن التغيّر في حجم تثبيت Vite. فحجم Vite 8 وحده أكبر بنحو 15 ميغابايت من Vite 7. ويأتي ذلك من مصدرين رئيسيين:

- **نحو 10 ميغابايت من lightningcss:** كان في السابق peer dependency اختياريًا، وصار الآن dependency عاديًا لتوفير minification أفضل للـ CSS دون إعداد.
- **نحو 5 ميغابايت من Rolldown:** الملف التنفيذي (binary) لـ Rolldown أكبر من esbuild مع Rollup، وذلك أساسًا بسبب تحسينات الأداء التي تفضّل السرعة على حجم الـ binary.

وسنواصل المراقبة والعمل على تقليل حجم التثبيت مع نضج Rolldown.

## الـ migration إلى Vite 8 {#migrating-to-vite-8}

يُفترض أن تكون الترقية إلى Vite 8 سلسة لمعظم المشاريع. فقد بنينا طبقة توافق تحوّل تلقائيًا إعدادات `esbuild` و`rollupOptions` الحالية إلى ما يقابلها في Rolldown وOxc، ولذلك ستعمل مشاريع كثيرة دون أي تغيير في الإعدادات.

وللمشاريع الأكبر أو الأكثر تعقيدًا، نوصي بمسار الـ migration التدريجي: بدّل أولًا الـ package المسمّى `vite` بالـ package المسمّى `rolldown-vite` على Vite 7 لعزل أي مشكلات خاصة بـ Rolldown، ثم رقِّ إلى Vite 8. ويسهّل هذا النهج ذو الخطوتين معرفة ما إذا كانت أي مشكلة ناتجة عن تغيير الـ bundler أو عن تغييرات أخرى في Vite 8.

يُرجى مراجعة [دليل الـ migration](/guide/migration) المفصّل قبل الترقية. والقائمة الكاملة بالتغييرات موجودة في [سجل تغييرات Vite 8](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md).

## شكرًا لـ Rollup وesbuild {#thank-you-rollup-and-esbuild}

مع انتقال Vite إلى Rolldown، نريد أن نتوقف لحظة لنعبّر عن امتناننا العميق للمشروعين اللذين جعلا Vite ممكنًا.

كان Rollup الـ bundler الذي يعتمد عليه Vite للإنتاج منذ البداية. وقد ثبت أن تصميم الـ plugin API الأنيق فيه محكم إلى حد جعل Rolldown يتبنّاه، ولم تقم منظومة الـ plugins في Vite كلها إلا بفضل الأساس الذي وضعه Rollup. وأثّرت جودة بنية Rollup وعنايتها بالتفاصيل في نظرة Vite إلى قابلية التوسعة. شكرًا لك يا [Rich Harris](https://github.com/Rich-Harris) على إنشاء Rollup، ولـ [Lukas Taegert-Atkinson](https://github.com/lukastaegert) وفريق Rollup على صيانته وتطويره حتى صار له هذا الأثر الدائم في منظومة أدوات الويب.

وقد قدّم esbuild تجربة التطوير السريعة بصورة لافتة في Vite منذ أيامه الأولى: الـ pre-bundling للـ dependencies، وتحويلات TypeScript وJSX التي تكتمل في ميلي ثوانٍ قليلة لا في مئات منها. وأثبت esbuild أن أدوات البناء قادرة على أن تكون أسرع بأضعاف مضاعفة، وكانت سرعته المعيار الذي ألهم جيلًا كاملًا من الأدوات المكتوبة بلغتي Rust وGo. شكرًا لك يا [Evan Wallace](https://github.com/evanw) لأنك أريتنا جميعًا ما هو ممكن.

ولولا هذين المشروعين، لما كان Vite على ما هو عليه اليوم. وحتى ونحن نمضي قدمًا مع Rolldown، يبقى أثر Rollup وesbuild راسخًا في جوهر Vite، ونحن ممتنون لكل ما قدّماه للمنظومة. يمكنك معرفة المزيد عن جميع المشاريع والأشخاص الذين يعتمد عليهم Vite في صفحة [شكر وتقدير](/acknowledgements).

## شكر وتقدير {#acknowledgments}

قاد [sapphi-red](https://github.com/sapphi-red) و[فريق Vite](/team) العمل على Vite 8 بمساعدة المجتمع الواسع من المساهمين، والقائمين على المشاريع الـ downstream، ومؤلفي الـ plugins. ونودّ أن نشكر [فريق Rolldown](https://rolldown.rs/team) على تعاونه الوثيق الذي جعل Vite 8 المبني على Rolldown ممكنًا. ونحن ممتنون بصورة خاصة لكل من شارك في معاينة `rolldown-vite` وفي فترة الـ beta من Vite 8. فقد جعلت اختباراتكم وتقارير الأخطاء وملاحظاتكم الـ migration إلى Rolldown ممكنًا، وصاغت هذا الإصدار على نحو نفخر به.

يأتيكم Vite من [VoidZero](https://voidzero.dev)، بالشراكة مع [Bolt](https://bolt.new/) و[NuxtLabs](https://nuxtlabs.com/). ونشكر أيضًا الرعاة على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite).
