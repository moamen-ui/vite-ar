---
title: صدر Vite 4.3!
author:
  name: فريق Vite
date: 2023-04-20
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 4.3
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite4-3.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite4-3
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 4.3
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 4.3! {#vite-4-3-is-out}

_20 أبريل 2023_

![صورة غلاف الإعلان عن Vite 4.3](/og-image-announcing-vite4-3.webp)

روابط سريعة:

- التوثيق: [English](/)، [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [Português](https://pt.vite.dev/)
- [سجل التغييرات في Vite 4.3](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#430-2023-04-20)

## تحسينات الأداء {#performance-improvements}

ركّزنا في هذا الإصدار الـ minor على تحسين أداء الـ dev server. فقد بُسّط منطق الـ resolve، فتحسّنت المسارات كثيرة الاستخدام (hot paths)، وصار الـ caching أذكى عند البحث عن `package.json` وملفات إعدادات TS والـ URLs التي جرى resolve لها عمومًا.

يمكنك قراءة شرح مفصّل للعمل الذي أُنجز لتحسين الأداء في هذه المقالة لأحد المساهمين في Vite: [كيف جعلنا Vite 4.3 أسرع بكثير 🚀](https://sun0day.github.io/blog/vite/why-vite4_3-is-faster.html).

وقد أثمرت هذه الجولة من العمل تحسينات في السرعة على جميع المستويات مقارنةً بـ Vite 4.2.

وهذه تحسينات الأداء كما قاسها [sapphi-red/performance-compare](https://github.com/sapphi-red/performance-compare)، الذي يختبر تطبيقًا فيه 1000 component من React، ويقيس وقت بدء تشغيل الـ dev server من الصفر ومع الـ cache، إضافةً إلى أوقات الـ HMR لـ component جذري وآخر طرفي:

| **Vite (babel)**         |  Vite 4.2 | Vite 4.3 | التحسن |
| :----------------------- | --------: | -------: | -----: |
| **الـ cold start للتطوير** | 17249.0ms | 5132.4ms | -70.2% |
| **الـ warm start للتطوير** |  6027.8ms | 4536.1ms | -24.7% |
| **الـ HMR للجذر**        |    46.8ms |   26.7ms | -42.9% |
| **الـ HMR للطرف**        |    27.0ms |   12.9ms | -52.2% |

| **Vite (swc)**           |  Vite 4.2 | Vite 4.3 | التحسن |
| :----------------------- | --------: | -------: | -----: |
| **الـ cold start للتطوير** | 13552.5ms | 3201.0ms | -76.4% |
| **الـ warm start للتطوير** |  4625.5ms | 2834.4ms | -38.7% |
| **الـ HMR للجذر**        |    30.5ms |   24.0ms | -21.3% |
| **الـ HMR للطرف**        |    16.9ms |   10.0ms | -40.8% |

![مقارنة وقت بدء التشغيل بين Vite 4.3 وVite 4.2](../images/vite4-3-startup-time.webp)

![مقارنة وقت الـ HMR بين Vite 4.3 وVite 4.2](../images/vite4-3-hmr-time.webp)

يمكنك قراءة مزيد من المعلومات عن الـ benchmark [هنا](https://gist.github.com/sapphi-red/25be97327ee64a3c1dce793444afdf6e). وهذه مواصفات هذه التجربة وإصداراتها:

- المعالج (CPU): Ryzen 9 5900X، الذاكرة: DDR4-3600 32GB، القرص: WD Blue SN550 NVME SSD
- نظام Windows 10 Pro 21H2 19044.2846
- الإصدار 18.16.0 من Node.js
- إصدارات Vite والـ plugin الخاص بـ React
  - Vite 4.2 (babel): Vite 4.2.1 + plugin-react 3.1.0
  - Vite 4.3 (babel): Vite 4.3.0 + plugin-react 4.0.0-beta.1
  - Vite 4.2 (swc): Vite 4.2.1 + plugin-react-swc 3.2.0
  - Vite 4.3 (swc): Vite 4.3.0 + plugin-react-swc 3.3.0

وأفاد المتبنّون الأوائل أيضًا بأنهم لاحظوا تحسنًا بمقدار 1.5 إلى 2 ضعف في وقت بدء تشغيل الـ dev server على تطبيقات حقيقية أثناء اختبار الإصدار beta من Vite 4.3. ويسعدنا أن نعرف النتائج على تطبيقاتك.

## تحليل الأداء {#profiling}

سنواصل العمل على أداء Vite. ونعمل على [أداة benchmark](https://github.com/vitejs/vite-benchmark) رسمية لـ Vite تتيح لنا الحصول على مقاييس الأداء لكل pull request.

وصار لدى [vite-plugin-inspect](https://github.com/antfu/vite-plugin-inspect) الآن مزيد من الميزات المتعلقة بالأداء لمساعدتك على معرفة أي الـ plugins أو الـ middlewares تمثل عنق الزجاجة (bottleneck) في تطبيقاتك.

يؤدي استخدام `vite --profile` (ثم الضغط على `p`) بعد تحميل الصفحة إلى حفظ CPU profile لبدء تشغيل الـ dev server. ويمكنك فتحها في تطبيق مثل [speedscope](https://www.speedscope.app/) لاكتشاف مشكلات الأداء. ويمكنك مشاركة ما توصلت إليه مع فريق Vite في [Discussion](https://github.com/vitejs/vite/discussions) أو في [Discord الخاص بـ Vite](https://chat.vite.dev).

## الخطوات التالية {#next-steps}

قررنا إصدار major واحد فقط من Vite هذا العام، بالتزامن مع [نهاية عمر Node.js 16 (EOL)](https://endoflife.date/nodejs) في سبتمبر، وسنتوقف فيه عن دعم Node.js 14 و16 معًا. وإن أردت المشاركة، فقد بدأنا [Discussion عن Vite 5](https://github.com/vitejs/vite/discussions/12466) لجمع الملاحظات مبكرًا.
