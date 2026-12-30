---
title: "Vite 8 Beta: إصدار Vite المبني على Rolldown"
author:
  name: فريق Vite
date: 2025-12-03
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 8 Beta
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite8-beta.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite8-beta
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 8 Beta
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# Vite 8 Beta: إصدار Vite المبني على Rolldown {#vite-8-beta-the-rolldown-powered-vite}

_3 ديسمبر 2025_

![صورة غلاف الإعلان عن Vite 8 Beta](/og-image-announcing-vite8-beta.webp)

باختصار: صدرت النسخة beta الأولى من Vite 8، المبنية على [Rolldown](https://rolldown.rs/). يقدّم Vite 8 عمليات بناء للإنتاج أسرع بكثير، ويفتح الباب أمام تحسينات مستقبلية. يمكنك تجربة الإصدار الجديد بترقية `vite` إلى النسخة `8.0.0-beta.0` وقراءة [دليل الـ migration](/guide/migration).

---

يسعدنا أن نصدر النسخة beta الأولى من Vite 8. يوحّد هذا الإصدار الـ toolchain الذي يقوم عليه Vite، ويجلب سلوكًا أكثر اتساقًا إلى جانب تحسينات كبيرة في أداء البناء. صار Vite يستخدم [Rolldown](https://rolldown.rs/) بوصفه الـ bundler، بدلًا من الجمع السابق بين esbuild وRollup.

## الـ bundler الجديد للويب {#a-new-bundler-for-the-web}

كان Vite يعتمد سابقًا على اثنين من الـ bundlers لتلبية متطلبات مختلفة للتطوير وللبناء للإنتاج:

1. التصريف السريع أثناء التطوير عبر esbuild
2. الـ bundling والـ chunking وتحسين البناء للإنتاج عبر Rollup

أتاح هذا النهج لـ Vite التركيز على تجربة المطور والتنسيق بدلًا من إعادة اختراع الـ parsing والـ bundling. لكن صيانة خطَّين (pipeline) منفصلين للـ bundling أدخلت حالات من عدم الاتساق: خطوط تحويل منفصلة، وأنظمة plugins مختلفة، وكمية متزايدة من شيفرة الربط للحفاظ على توافق سلوك الـ bundling بين التطوير والإنتاج.

ولحل ذلك، بنى [فريق VoidZero](https://voidzero.dev) **Rolldown**، وهو الـ bundler من الجيل التالي، وهدفه أن يُستخدم في Vite. وقد صُمّم لتحقيق ما يلي:

- **الأداء**: كُتب Rolldown بلغة Rust ويعمل بسرعة native. فهو يضاهي esbuild في مستوى الأداء، وهو [**أسرع من Rollup بما يتراوح بين 10 و30 ضعفًا**](https://github.com/rolldown/benchmarks).
- **التوافق**: يدعم Rolldown الـ plugin API نفسه الذي يدعمه Rollup وVite. وتعمل معظم الـ plugins في Vite دون إعداد مع Vite 8.
- **ميزات أكثر**: يتيح Rolldown لـ Vite ميزات أكثر تقدمًا، منها وضع الـ full bundle، وتحكم أكثر مرونة في تقسيم الـ chunks، وcache دائم على مستوى الـ module، وModule Federation، وغيرها.

## توحيد الـ toolchain {#unifying-the-toolchain}

لا يقتصر أثر تبديل الـ bundler في Vite على الأداء. فالـ bundlers تعتمد على الـ parsers والـ resolvers والـ transformers والـ minifiers. ويستخدم Rolldown لهذه الأغراض أداة Oxc، وهي مشروع آخر تقوده VoidZero.

**وهذا يجعل Vite نقطة الدخول إلى toolchain متكامل من البداية إلى النهاية يتولى صيانته الفريق نفسه: أداة البناء (Vite)، والـ bundler (Rolldown)، والمصرّف (compiler) (Oxc).**

يضمن هذا الانسجام اتساق السلوك في الـ toolchain كله، ويتيح لنا تبنّي مواصفات اللغة الجديدة ومواءمتها بسرعة مع استمرار تطور JavaScript. كما يفتح الباب أمام طيف واسع من التحسينات التي لم يكن بوسع Vite وحده تنفيذها سابقًا. فمثلًا، يمكننا الاستفادة من التحليل الدلالي (semantic analysis) في Oxc لتحسين الـ tree-shaking في Rolldown.

## كيف انتقل Vite إلى Rolldown {#how-vite-migrated-to-rolldown}

الانتقال إلى إصدار من Vite مبني على Rolldown تغيير جوهري. ولذلك اتخذ فريقنا خطوات مدروسة لتنفيذه دون التضحية بالاستقرار أو بالتوافق مع المنظومة.

في البداية، [صدر package منفصل](https://voidzero.dev/posts/announcing-rolldown-vite) اسمه `rolldown-vite` بوصفه نسخة تقنية تجريبية. وأتاح لنا ذلك العمل مع المتبنّين الأوائل دون التأثير في الإصدار المستقر من Vite. واستفاد هؤلاء المتبنّون من مكاسب الأداء في Rolldown، وقدّموا في المقابل ملاحظات قيّمة. ومن أبرز النتائج:

- انخفض وقت البناء للإنتاج في Linear من 46 ثانية إلى 6 ثوانٍ
- خفّضت Ramp وقت البناء بنسبة 57%
- خفّضت Mercedes-Benz.io وقت البناء بما يصل إلى 38%
- خفّضت Beehiiv وقت البناء بنسبة 64%

بعد ذلك، أعددنا مجموعة اختبارات للتحقق من أهم الـ plugins في Vite مقابل `rolldown-vite`. وساعدتنا مهمة الـ CI هذه على اكتشاف الـ regressions ومشكلات التوافق مبكرًا، خصوصًا في أطر العمل (framework) والـ metaframeworks مثل SvelteKit وreact-router وStorybook.

وأخيرًا، بنينا طبقة توافق تساعد المطورين على الانتقال من خيارات Rollup وesbuild إلى خيارات Rolldown المقابلة لها.

وبذلك يتوفر مسار migration سلس إلى Vite 8 للجميع.

## الـ migration إلى Vite 8 Beta {#migrating-to-vite-8-beta}

بما أن Vite 8 يمسّ سلوك البناء الأساسي، فقد حرصنا على إبقاء الـ API الخاص بالإعدادات والـ plugin hooks دون تغيير. وأنشأنا [دليل الـ migration](/guide/migration) لمساعدتك على الترقية.

يوجد مساران للترقية:

1. **الترقية المباشرة:** حدّث `vite` في `package.json` وشغّل أوامر التطوير والبناء المعتادة.
2. **الـ migration التدريجي:** انتقل من Vite 7 إلى الـ package المسمّى `rolldown-vite`، ثم إلى Vite 8. ويتيح لك ذلك تحديد حالات عدم التوافق أو المشكلات الخاصة بـ Rolldown وحده، دون أي تغييرات أخرى في Vite. (يُوصى به للمشاريع الأكبر أو الأكثر تعقيدًا)

> [!IMPORTANT]
> إذا كنت تعتمد على خيارات محددة من Rollup أو esbuild، فقد تحتاج إلى إجراء بعض التعديلات على إعدادات Vite لديك. يُرجى الرجوع إلى [دليل الـ migration](/guide/migration) للاطلاع على تعليمات مفصلة وأمثلة.
> وكما هو الحال مع كل إصدار major غير مستقر، يُوصى بإجراء اختبار شامل بعد الترقية للتأكد من أن كل شيء يعمل كما هو متوقع. ويُرجى الإبلاغ عن أي [issues](https://github.com/vitejs/rolldown-vite/issues).

وإذا كنت تستخدم إطار عمل (framework) أو أداة تعتمد على Vite بوصفه dependency، مثل Astro أو Nuxt أو Vitest، فعليك تجاوز الـ dependency المسمّى `vite` في ملف `package.json`، وتختلف طريقة ذلك قليلًا بحسب الـ package manager الذي تستخدمه:

:::code-group

```json [npm]
{
  "overrides": {
    "vite": "8.0.0-beta.0"
  }
}
```

```json [Yarn]
{
  "resolutions": {
    "vite": "8.0.0-beta.0"
  }
}
```

```json [pnpm]
{
  "pnpm": {
    "overrides": {
      "vite": "8.0.0-beta.0"
    }
  }
}
```

```json [Bun]
{
  "overrides": {
    "vite": "8.0.0-beta.0"
  }
}
```

:::

بعد إضافة هذه التجاوزات، أعد تثبيت الـ dependencies وشغّل الـ dev server أو ابنِ مشروعك كالمعتاد.

## ميزات إضافية في Vite 8 {#additional-features-in-vite-8}

إضافةً إلى اعتماده على Rolldown، يأتي Vite 8 بما يلي:

- **دعم مدمج لـ `paths` في ملف tsconfig:** يمكن للمطورين تفعيله بضبط الخيار [`resolve.tsconfigPaths`](/config/shared-options.md#resolve-tsconfigpaths) على `true`. وله كلفة أداء صغيرة، ولذلك لا يكون مفعّلًا افتراضيًا.
- **دعم `emitDecoratorMetadata`:** صار لدى Vite 8 دعم تلقائي مدمج [للخيار `emitDecoratorMetadata`](https://www.typescriptlang.org/tsconfig/#emitDecoratorMetadata) في TypeScript. لمزيد من التفاصيل، انظر صفحة [الميزات](/guide/features.md#emitdecoratormetadata).

## نظرة إلى المستقبل {#looking-ahead}

كانت السرعة دائمًا من الصفات المميزة لـ Vite. ويعني التكامل مع Rolldown، وبالتالي مع Oxc، أن مطوري JavaScript يستفيدون من سرعة Rust. ويُفترض أن تحقق الترقية إلى Vite 8 مكاسب في الأداء لمجرد استخدام Rust.

ويسعدنا كذلك أن نصدر قريبًا وضع الـ full bundle في Vite، الذي يحسّن سرعة الـ dev server تحسينًا كبيرًا في المشاريع الكبيرة. وتشير النتائج الأولية إلى بدء تشغيل الـ dev server أسرع بثلاثة أضعاف، وإعادة تحميل الصفحة كاملة أسرع بنسبة 40%، وطلبات (request) شبكة أقل بعشرة أضعاف.

ومن الصفات المميزة الأخرى لـ Vite منظومة الـ plugins. ونريد أن يواصل مطورو JavaScript توسيع Vite وتخصيصه بـ JavaScript، وهي اللغة التي يعرفونها، مع الاستفادة من مكاسب الأداء في Rust. ويتعاون فريقنا مع فريق VoidZero لتسريع استخدام الـ plugins المكتوبة بـ JavaScript في هذه الأنظمة المبنية على Rust.

وهذه التحسينات القادمة، وهي تجريبية حاليًا:

- [**نقل الـ AST الخام**](https://github.com/oxc-project/oxc/issues/2409) (Raw AST transfer). يتيح للـ plugins المكتوبة بـ JavaScript الوصول إلى الـ AST الذي تنتجه Rust بأقل عبء إضافي (overhead).
- [**تحويلات native لـ MagicString**](https://rolldown.rs/in-depth/native-magic-string#native-magicstring) (Native MagicString transforms). تحويلات مخصصة بسيطة يبقى منطقها في JavaScript بينما تُنفَّذ عملية المعالجة في Rust.

## **تواصل معنا** {#connect-with-us}

إذا جرّبت Vite 8 beta، فيسعدنا أن نسمع ملاحظاتك! يُرجى الإبلاغ عن أي issues أو مشاركة تجربتك:

- **Discord**: انضم إلى [خادم المجتمع](https://chat.vite.dev/) للنقاش الفوري
- **GitHub**: شارك ملاحظاتك في [GitHub discussions](https://github.com/vitejs/vite/discussions)
- **Issues**: أبلغ عن الأخطاء والـ regressions في [repository المسمّى rolldown-vite](https://github.com/vitejs/rolldown-vite/issues)
- **الإنجازات**: شارك تحسّن أوقات البناء لديك في [repository المسمّى rolldown-vite-perf-wins](https://github.com/vitejs/rolldown-vite-perf-wins)

نقدّر جميع التقارير وحالات إعادة الإنتاج، فهي ترشدنا نحو إصدار 8.0.0 المستقر.
