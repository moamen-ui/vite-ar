---
title: صدر Vite 5.0!
author:
  name: فريق Vite
date: 2023-11-16
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 5
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite5.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite5
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 5
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 5.0! {#vite-5-0-is-out}

_16 نوفمبر 2023_

![صورة غلاف الإعلان عن Vite 5](/og-image-announcing-vite5.webp)

[صدر](./announcing-vite4.md) Vite 4 قبل نحو عام، وكان أساسًا متينًا للمنظومة. فقد قفزت تنزيلات npm الأسبوعية من 2.5 مليون إلى 7.5 مليون، مع استمرار المشاريع في البناء على بنية تحتية مشتركة. وواصلت أطر العمل (framework) الابتكار؛ فإلى جانب [Astro](https://astro.build/) و[Nuxt](https://nuxt.com/) و[SvelteKit](https://kit.svelte.dev/) و[Solid Start](https://www.solidjs.com/blog/introducing-solidstart) و[Qwik City](https://qwik.builder.io/qwikcity/overview/) وغيرها، رأينا أطر عمل جديدة تنضم إلى المنظومة وتقوّيها. وانتقال [RedwoodJS](https://redwoodjs.com/) و[Remix](https://remix.run/) إلى Vite يمهّد الطريق لمزيد من الانتشار في منظومة React. أما [Vitest](https://vitest.dev) فظل ينمو بوتيرة أسرع من Vite نفسه، ويعمل فريقه بجد، وسيُصدر قريبًا [Vitest 1.0](https://github.com/vitest-dev/vitest/issues/3596). وتواصل تجربة استخدام Vite مع أدوات أخرى مثل [Storybook](https://storybook.js.org) و[Nx](https://nx.dev) و[Playwright](https://playwright.dev) التحسن، وكذلك الحال مع بيئات التشغيل (runtime)، إذ يعمل الـ dev server في Vite على [Deno](https://deno.com) و[Bun](https://bun.sh) معًا.

أقمنا قبل شهر النسخة الثانية من [ViteConf](https://viteconf.org/23/replay)، التي استضافتها [StackBlitz](https://stackblitz.com). وكما في العام الماضي، اجتمعت معظم مشاريع المنظومة لتتبادل الأفكار وتتواصل من أجل مواصلة توسيع المشترك بينها. ونرى أيضًا قطعًا جديدة تكمل عدّة الـ metaframework، مثل [Volar](https://volarjs.dev/) و[Nitro](https://nitro.build/). وأصدر فريق Rollup الإصدار [Rollup 4](https://rollupjs.org) في اليوم نفسه، وهو تقليد بدأه Lukas في العام الماضي.

صدر [Vite 4.3](./announcing-vite4.md) قبل ستة أشهر، وقد حسّن أداء الـ dev server تحسينًا كبيرًا. ومع ذلك ما زال هناك مجال واسع للتحسين. وفي ViteConf، [كشف Evan You عن خطة Vite الطويلة الأمد للعمل على Rolldown](https://www.youtube.com/watch?v=hrdwQHoAp0M)، وهو نسخة من Rollup مكتوبة بلغة Rust وبـ APIs متوافقة معه. وعندما يصبح جاهزًا، ننوي استخدامه في Vite Core ليتولى مهام Rollup وesbuild معًا. وهذا يعني تحسنًا في أداء البناء (ثم في أداء التطوير أيضًا عندما ننقل إلى Rust الأجزاء الحساسة للأداء في Vite نفسه)، وتقليلًا كبيرًا للتباينات بين التطوير والبناء. ولا يزال Rolldown في مراحله الأولى، ويستعد فريقه لفتح شيفرته المصدرية قبل نهاية العام. ترقبوا ذلك!

نضع اليوم علامة فارقة أخرى في مسيرة Vite. ويسعد [فريق](/team) Vite و[المساهمين](https://github.com/vitejs/vite/graphs/contributors) وشركاء المنظومة أن يعلنوا عن صدور Vite 5. يستخدم Vite الآن [Rollup 4](https://github.com/vitejs/vite/pull/14508)، وهذا وحده يمثل تحسنًا كبيرًا في أداء البناء. كما توجد خيارات جديدة لتحسين أداء الـ dev server.

يركّز Vite 5 على تنظيف الـ API (بإزالة الميزات المهملة (deprecated)) وتبسيط عدة ميزات وإغلاق issues قديمة، ومن ذلك مثلًا تحويل `define` إلى استبدالات AST صحيحة بدلًا من الـ regexes. ونواصل أيضًا اتخاذ خطوات تجعل Vite جاهزًا للمستقبل (إذ صار Node.js 18 أو أحدث مطلوبًا الآن، و[أُهمل الـ CJS Node API](https://v5.vite.dev/guide/migration#deprecate-cjs-node-api)).

روابط سريعة:

- [التوثيق](/)
- [دليل الـ migration](/guide/migration)
- [سجل التغييرات](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#500-2023-11-16)

التوثيق بلغات أخرى:

- [简体中文](https://cn.vite.dev/)
- [日本語](https://ja.vite.dev/)
- [Español](https://es.vite.dev/)
- [Português](https://pt.vite.dev/)
- [한국어](https://ko.vite.dev/)
- [Deutsch](https://de.vite.dev/) (ترجمة جديدة!)

إذا كنت جديدًا على Vite، فننصحك بقراءة دليلي [البدء](/guide/) و[الميزات](/guide/features) أولًا.

نشكر أكثر من [850 مساهمًا في Vite Core](https://github.com/vitejs/vite/graphs/contributors)، والقائمين على الـ plugins والتكاملات والأدوات والترجمات في منظومة Vite ومساهميها، فقد ساعدونا في الوصول إلى هنا. وندعوك إلى المشاركة ومواصلة تحسين Vite معنا. وللمزيد، اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md). وللبدء، نقترح أن تساعد في [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، وإرسال PRs لاختبارات فاشلة بناءً على الـ issues المفتوحة، ودعم الآخرين في [Discussions](https://github.com/vitejs/vite/discussions) وفي [منتدى المساعدة](https://discord.com/channels/804011606160703521/1019670660856942652) على Vite Land. ستتعلم الكثير في الطريق، وسيكون مسارك إلى مزيد من المساهمات في المشروع سلسًا. وإن ساورتك شكوك، فانضم إلى [مجتمعنا على Discord](https://chat.vite.dev) وألقِ التحية في [قناة #contributing](https://discord.com/channels/804011606160703521/804439875226173480).

ولمتابعة آخر الأخبار، تابعنا على [X](https://twitter.com/vite_js) أو [Mastodon](https://webtoo.ls/@vite).

## البدء السريع مع Vite 5 {#quick-start-with-vite-5}

يمكنك استخدام `pnpm create vite` لإنشاء هيكل مشروع Vite مع إطار العمل (framework) الذي تفضّله، أو فتح قالب (template) جاهز على الإنترنت لتجربة Vite 5 عبر [vite.new](https://vite.new). ويمكنك أيضًا تشغيل `pnpm create vite-extra` للوصول إلى قوالب من أطر عمل وبيئات تشغيل (runtime) أخرى (Solid وDeno وSSR وقوالب البدء للمكتبات). كما تتوفر قوالب `create vite-extra` عند تشغيل `create vite` ضمن الخيار `Others`.

وقوالب البدء في Vite مخصصة لتكون playground لتجربة Vite مع أطر عمل مختلفة. أما عند بناء مشروعك القادم، فننصحك بالرجوع إلى قوالب البدء التي يوصي بها كل إطار عمل. وتحيل بعض أطر العمل الآن في `create vite` إلى قوالب البدء الخاصة بها أيضًا (`create-vue` و`Nuxt 3` لـ Vue، و`SvelteKit` لـ Svelte).

## دعم Node.js {#node-js-support}

لم يعد Vite يدعم Node.js 14 / 16 / 17 / 19، فقد بلغت نهاية عمرها (EOL). والمطلوب الآن Node.js 18 / 20 أو أحدث.

## الأداء {#performance}

إضافةً إلى تحسينات أداء البناء في Rollup 4، يوجد دليل جديد يساعدك على اكتشاف مشكلات الأداء الشائعة وإصلاحها في [https://vite.dev/guide/performance](/guide/performance).

ويقدّم Vite 5 كذلك [server.warmup](/guide/performance.html#warm-up-frequently-used-files)، وهي ميزة جديدة لتحسين وقت بدء التشغيل. فهي تتيح لك تحديد قائمة من الـ modules التي ينبغي تحويلها مسبقًا بمجرد بدء تشغيل الخادم (server). وعند استخدام [`--open` أو `server.open`](/config/server-options.html#server-open)، يعمل Vite أيضًا warmup تلقائيًا للـ entry point الخاص بتطبيقك أو للـ URL المحدد لفتحه.

## أهم التغييرات {#main-changes}

- [يعمل Vite الآن بـ Rollup 4](https://v5.vite.dev/guide/migration#rollup-4)
- [إهمال الـ CJS Node API](https://v5.vite.dev/guide/migration#deprecate-cjs-node-api)
- [إعادة صياغة آلية استبدال `define` و`import.meta.env.*`](https://v5.vite.dev/guide/migration#rework-define-and-import-meta-env-replacement-strategy)
- [قيمة الـ modules التي يعمل Vite externalize لها في الـ SSR تطابق الإنتاج الآن](https://v5.vite.dev/guide/migration#ssr-externalized-modules-value-now-matches-production)
- [صار الخيار `worker.plugins` دالة (function)](https://v5.vite.dev/guide/migration#worker-plugins-is-now-a-function)
- [السماح للمسارات التي تحتوي على `.` بالرجوع إلى index.html كبديل احتياطي (fallback)](https://v5.vite.dev/guide/migration#allow-path-containing-to-fallback-to-index-html)
- [مواءمة سلوك تقديم HTML بين التطوير والمعاينة](https://v5.vite.dev/guide/migration#align-dev-and-preview-html-serving-behaviour)
- [تُولَّد ملفات الـ manifest الآن في المجلد `.vite` افتراضيًا](https://v5.vite.dev/guide/migration#manifest-files-are-now-generated-in-vite-directory-by-default)
- [تتطلب اختصارات الـ CLI ضغطة `Enter` إضافية](https://v5.vite.dev/guide/migration#cli-shortcuts-require-an-additional-enter-press)
- [تحديث سلوك TypeScript للخيارين `experimentalDecorators` و`useDefineForClassFields`](https://v5.vite.dev/guide/migration#update-experimentaldecorators-and-usedefineforclassfields-typescript-behaviour)
- [إزالة الخيار `--https` و`https: true`](https://v5.vite.dev/guide/migration#remove-https-flag-and-https-true)
- [إزالة الـ APIs المسمّاة `resolvePackageEntry` و`resolvePackageData`](https://v5.vite.dev/guide/migration#remove-resolvepackageentry-and-resolvepackagedata-apis)
- [إزالة الـ APIs التي أُهملت سابقًا](https://v5.vite.dev/guide/migration#removed-deprecated-apis)
- [اقرأ المزيد عن التغييرات المتقدمة التي تؤثر في كتّاب الـ plugins والأدوات](https://v5.vite.dev/guide/migration#advanced)

## الانتقال إلى Vite 5 {#migrating-to-vite-5}

عملنا مع شركاء المنظومة لضمان انتقال سلس إلى هذا الإصدار major الجديد. وقد كان [vite-ecosystem-ci](https://www.youtube.com/watch?v=7L4I4lDzO48) حاسمًا مرة أخرى في مساعدتنا على إجراء تغييرات أجرأ مع تفادي التراجعات. ويسعدنا أن نرى منظومات أخرى تعتمد أساليب مشابهة لتحسين التعاون بين مشاريعها والقائمين على المشاريع الـ downstream.

وفي معظم المشاريع، ينبغي أن تكون الترقية إلى Vite 5 سهلة. لكننا ننصحك بمراجعة [دليل الـ migration المفصّل](/guide/migration) قبل الترقية.

ويمكنك الاطلاع على تفصيل منخفض المستوى (low-level) بالقائمة الكاملة للتغييرات في نواة Vite في [سجل التغييرات الخاص بـ Vite 5](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#500-2023-11-16).

## شكر وتقدير {#acknowledgments}

Vite 5 ثمرة ساعات طويلة من العمل بذلها مجتمع المساهمين والقائمين على المشاريع الـ downstream وكتّاب الـ plugins و[فريق Vite](/team). وتحية كبيرة إلى [Bjorn Lu](https://twitter.com/bluwyoo) لقيادته عملية إصدار هذا الإصدار major.

ونشكر كذلك الأفراد والشركات الذين يرعون تطوير Vite. فما زالت [StackBlitz](https://stackblitz.com/) و[Nuxt Labs](https://nuxtlabs.com/) و[Astro](https://astro.build) تستثمر في Vite بتوظيف أعضاء من فريقه. وتحية إلى الرعاة على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite) و[GitHub Sponsors الخاص بـ Evan You](https://github.com/sponsors/yyx990803). ونخص بالذكر [Remix](https://remix.run/) لانضمامها راعيًا ذهبيًا (Gold) ولمساهمتها في المشروع بعد انتقالها إلى Vite.
