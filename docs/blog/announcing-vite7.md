---
title: صدر Vite 7.0!
author:
  name: فريق Vite
date: 2025-06-24
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 7
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite7.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite7
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 7
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 7.0! {#vite-7-0-is-out}

_24 يونيو 2025_

![صورة غلاف الإعلان عن Vite 7](/og-image-announcing-vite7.webp)

يسعدنا أن نعلن عن صدور Vite 7! لقد مرّت 5 سنوات منذ أرسل Evan You أول commit إلى مستودع Vite، ولم يكن أحد يستطيع أن يتوقع كم ستتغير منظومة الـ frontend منذ ذلك الحين. فمعظم أطر العمل (framework) والأدوات الحديثة في الـ frontend تعمل الآن معًا، وتبني على البنية المشتركة التي يوفرها Vite. وهي تستطيع الابتكار بوتيرة أسرع لأنها تتشارك على مستوى أعلى. ويُنزَّل Vite الآن 31 مليون مرة في الأسبوع، بزيادة قدرها 14 مليونًا خلال الأشهر السبعة الماضية منذ الإصدار major السابق.

نخطو هذا العام عدة خطوات كبيرة. فلنبدأ بأن [ViteConf](https://viteconf.org) سيُقام حضوريًا! ستجتمع منظومة Vite في أمستردام يومي 9 و10 أكتوبر! تنظّمه [JSWorld](https://jsworldconference.com/) بالشراكة مع [Bolt](https://bolt.new) و[VoidZero](https://voidzero.dev) وفريق Vite Core! لقد أقمنا ثلاث نسخ رائعة من [ViteConf عبر الإنترنت](https://www.youtube.com/@viteconf/playlists)، ونتطلع بشوق إلى اللقاء وجهًا لوجه. اطّلع على المتحدثين واحصل على تذكرتك من [موقع ViteConf](https://viteconf.org)!

وتواصل [VoidZero](https://voidzero.dev/posts/announcing-voidzero-inc) إحراز تقدم كبير في مهمتها لبناء toolchain تطوير موحّد ومفتوح المصدر لمنظومة JavaScript. وعلى مدى العام الماضي عمل فريق VoidZero على [Rolldown](https://rolldown.rs/)، وهو bundler من الجيل التالي مكتوب بلغة Rust، ضمن جهد أوسع لتحديث نواة Vite. ويمكنك تجربة Vite المعتمد على Rolldown اليوم باستخدام الـ package المسمّى `rolldown-vite` بدلًا من الـ package الافتراضي `vite`. وهو بديل مباشر، إذ سيصبح Rolldown الـ bundler الافتراضي لـ Vite مستقبلًا. ومن المتوقع أن يقلل التحويل إليه وقت البناء (build time)، خصوصًا في المشاريع الكبيرة. اقرأ المزيد في [المقال الإعلاني عن Rolldown-vite](https://voidzero.dev/posts/announcing-rolldown-vite) وفي [دليل الـ migration](https://vite.dev/rolldown) لدينا.

وبفضل شراكة بين VoidZero و[NuxtLabs](https://nuxtlabs.com/)، يعمل Anthony Fu على إنشاء Vite DevTools. وسيتيح تصحيحًا للأخطاء وتحليلًا أعمق وأكثر إفادة لكل المشاريع وأطر العمل القائمة على Vite. ويمكنك قراءة المزيد في مقال [VoidZero وNuxtLabs توحدان جهودهما في Vite Devtools](https://voidzero.dev/posts/voidzero-nuxtlabs-vite-devtools).

روابط سريعة:

- [التوثيق](/)
- ترجمة جديدة: [فارسی](https://fa.vite.dev/)
- ترجمات أخرى: [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [Português](https://pt.vite.dev/)، [한국어](https://ko.vite.dev/)، [Deutsch](https://de.vite.dev/)
- [دليل الـ migration](/guide/migration)
- [سجل التغييرات على GitHub](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

جرّب Vite 7 على الإنترنت عبر [vite.new](https://vite.new)، أو أنشئ تطبيق Vite محليًا مع إطار العمل الذي تفضّله بتشغيل الأمر `pnpm create vite`. وللمزيد من المعلومات، راجع [دليل البدء](/guide/).

ندعوك إلى مساعدتنا في تحسين Vite (لتنضم إلى أكثر من [1.1 ألف مساهم في Vite Core](https://github.com/vitejs/vite/graphs/contributors))، أو تحسين الـ dependencies التي يعتمد عليها، أو الـ plugins والمشاريع في المنظومة. وللمزيد، اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md). وخير طريقة للبدء هي [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، وإرسال PRs للاختبارات بناءً على الـ issues المفتوحة، ودعم الآخرين في [Discussions](https://github.com/vitejs/vite/discussions) أو في [منتدى المساعدة](https://discord.com/channels/804011606160703521/1019670660856942652) على Vite Land. وإن كانت لديك أسئلة، فانضم إلى [مجتمعنا على Discord](https://chat.vite.dev) وتحدّث معنا في [قناة #contributing](https://discord.com/channels/804011606160703521/804439875226173480).

وللبقاء على اطلاع والتواصل مع الآخرين الذين يبنون على Vite، تابعنا على [Bluesky](https://bsky.app/profile/vite.dev) أو [X](https://twitter.com/vite_js) أو [Mastodon](https://webtoo.ls/@vite).

## دعم Node.js {#node-js-support}

يتطلب Vite الآن Node.js بالإصدارين 20.19+ و22.12+. وقد أسقطنا دعم Node.js 18 بعد وصوله إلى [نهاية عمره (EOL)](https://endoflife.date/nodejs) في نهاية أبريل 2025.

نشترط هذين النطاقين الجديدين لأن Node.js يدعم فيهما `require(esm)` دون خيار إضافي. وهذا يتيح لنا توزيع Vite 7.0 بصيغة ESM فقط دون أن نمنع الـ modules بصيغة CJS من استدعاء الـ JavaScript API الخاص بـ Vite باستخدام require. اطّلع على مقال Anthony Fu [Move on to ESM-only](https://antfu.me/posts/move-on-to-esm-only) لمراجعة مفصلة لحال الـ ESM في المنظومة اليوم.

## تغيير الـ target الافتراضي للمتصفحات إلى Baseline Widely Available {#default-browser-target-changed-to-baseline-widely-available}

يمنحنا [Baseline](https://web-platform-dx.github.io/baseline/) معلومات واضحة عن ميزات منصة الويب التي تعمل اليوم عبر مجموعة المتصفحات الأساسية. ويعني Baseline Widely Available أن الميزة راسخة وتعمل على أجهزة وإصدارات متصفحات كثيرة، إذ تتوفر في المتصفحات منذ 30 شهرًا على الأقل.

في Vite 7 يتغير الـ target الافتراضي للمتصفحات من `'modules'` إلى قيمة افتراضية جديدة هي `'baseline-widely-available'`. وستُحدَّث مجموعة المتصفحات في كل إصدار major لتطابق قائمة الحد الأدنى من إصدارات المتصفحات المتوافقة مع ميزات Baseline Widely Available. وتتغير القيمة الافتراضية للمتصفحات في الخيار `build.target` في Vite 7.0 كما يلي:

- Chrome 87 ← 107
- Edge 88 ← 107
- Firefox 78 ← 104
- Safari 14.0 ← 16.0

ويضيف هذا التغيير قدرًا من القابلية للتنبؤ بالـ target الافتراضي للمتصفحات في الإصدارات القادمة.

## Vitest {#vitest}

لمستخدمي Vitest، يتوفر دعم Vite 7.0 ابتداءً من Vitest 3.2. ويمكنك قراءة المزيد عن كيفية مواصلة فريق Vitest تحسين تجربة اختبار Vite في [مقال إصدار Vitest 3.2](https://vitest.dev/blog/vitest-3-2.html).

## الـ Environment API {#environment-api}

كان Vite 6 أهم إصدار major منذ Vite 2، وأضاف إمكانات جديدة عبر [الـ Environment API التجريبي الجديد](https://vite.dev/blog/announcing-vite6.html#experimental-environment-api). ونُبقي هذه الـ APIs الجديدة تجريبية بينما تراجع المنظومة كيف تناسب مشاريعها وتقدّم ملاحظاتها. وإذا كنت تبني فوق Vite، فنشجعك على تجربة الـ APIs الجديدة والتواصل معنا في [نقاش الملاحظات المفتوح هنا](https://github.com/vitejs/vite/discussions/16358).

أضفنا في Vite 7 الـ hook الجديد المسمّى `buildApp` ليتيح للـ plugins تنسيق بناء البيئات (environment). اقرأ المزيد في [دليل الـ Environment API لأطر العمل](/guide/api-environment-frameworks.html#environments-during-build).

ونشكر الفرق التي اختبرت الـ APIs الجديدة وساعدتنا في الوصول بالميزات الجديدة إلى الاستقرار. فمثلًا أعلن فريق Cloudflare عن الإصدار 1.0 من الـ plugin الخاص بهم لـ Vite، إلى جانب دعم رسمي لـ React Router v7. ويُظهر هذا الـ plugin ما يمكن أن يحققه الـ Environment API لمزوّدي بيئات التشغيل (runtime). وللاطلاع على نهجهم وخطواتهم القادمة، اقرأ مقال ["Just use Vite”… with the Workers runtime](https://blog.cloudflare.com/introducing-the-cloudflare-vite-plugin/).

## الـ migration إلى Vite 7 {#migrating-to-vite-7}

ينبغي أن يكون الانتقال إلى Vite 7 سلسًا لمن يستخدم Vite 6. فنحن نزيل ميزات مهملة (deprecated) أصلًا، مثل دعم الـ API القديم (legacy) في Sass والـ plugin المسمّى `splitVendorChunkPlugin`، ولا يُتوقع أن تؤثر في مشاريعك. ومع ذلك نوصي بمراجعة [دليل الـ migration المفصّل](/guide/migration) قبل الترقّي.

القائمة الكاملة للتغييرات موجودة في [سجل تغييرات Vite 7](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md).

## شكر وتقدير {#acknowledgments}

صاغ [فريق Vite](/team) إصدار Vite 7 بمساعدة مجتمع واسع من المساهمين، والقائمين على المشاريع التي تعتمد على Vite، ومؤلفي الـ plugins. وتحية خاصة إلى [sapphi-red](https://github.com/sapphi-red) على العمل الرائع في `rolldown-vite` وفي هذا الإصدار. ويأتيكم Vite من [VoidZero](https://voidzero.dev) بالشراكة مع [Bolt](https://bolt.new/) و[Nuxt Labs](https://nuxtlabs.com/). ونود أيضًا أن نشكر رعاتنا على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite).
