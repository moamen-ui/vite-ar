---
title: الإعلان عن Vite 2.0
author:
  - name: The Vite Team
sidebar: false
date: 2021-02-16
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 2.0
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite2
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 2
---

# الإعلان عن Vite 2.0 {#announcing-vite-2-0}

_16 فبراير 2021_ - اطّلع على [الإعلان عن Vite 3.0](./announcing-vite3.md)

<p style="text-align:center">
  <img src="/logo.svg" style="height:200px">
</p>

يسعدنا اليوم أن نعلن عن الإصدار الرسمي من Vite 2.0!

Vite (كلمة فرنسية تعني «سريع»، وتُنطق `/vit/`) نوع جديد من أدوات البناء لتطوير الـ frontend للويب. تخيّل مزيجًا جاهزًا من dev server وbundler، لكنه أخف وأسرع. فهو يستفيد من دعم المتصفح لـ [native ES modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) ومن أدوات مكتوبة بلغات تُصرَّف إلى شيفرة native مثل [esbuild](https://esbuild.github.io/) ليقدّم تجربة تطوير سريعة الاستجابة وحديثة.

لتكوّن فكرة عن سرعة Vite، شاهد [هذه المقارنة المصوّرة](https://twitter.com/amasad/status/1355379680275128321) لتشغيل تطبيق React على Repl.it باستخدام Vite مقابل `create-react-app` (CRA).

وإن لم تسمع بـ Vite من قبل وتريد معرفة المزيد عنه، فاطّلع على [المبررات وراء المشروع](https://vite.dev/guide/why.html). وإن كنت مهتمًا بما يميز Vite عن الأدوات المشابهة، فاطّلع على [المقارنات](https://v5.vite.dev/guide/comparisons.html).

## الجديد في 2.0 {#what-s-new-in-2-0}

بما أننا قررنا إعادة هيكلة الأجزاء الداخلية بالكامل قبل أن يخرج 1.0 من مرحلة الـ RC، فهذا في الحقيقة أول إصدار مستقر من Vite. ومع ذلك يحمل Vite 2.0 تحسينات كبيرة كثيرة مقارنةً بنسخته السابقة:

### نواة مستقلة عن أطر العمل {#framework-agnostic-core}

بدأت فكرة Vite الأولى [نموذجًا أوليًا مرتجلًا يقدّم single-file components في Vue عبر native ESM](https://github.com/vuejs/vue-dev-server). وكان Vite 1 امتدادًا لتلك الفكرة مع إضافة الـ HMR فوقها.

يستفيد Vite 2.0 مما تعلمناه في الطريق، وقد أُعيد تصميمه من الصفر ببنية داخلية أكثر متانة. وهو الآن مستقل تمامًا عن أطر العمل (framework)، ويُفوَّض كل دعم خاص بإطار عمل إلى الـ plugins. وتوجد الآن قوالب (template) رسمية [لـ Vue وReact وPreact وLit Element](https://github.com/vitejs/vite/tree/main/packages/create-vite)، وجهود جارية من المجتمع لدمج Svelte.

### صيغة جديدة للـ plugins وAPI جديد {#new-plugin-format-and-api}

استلهامًا من [WMR](https://github.com/preactjs/wmr)، يوسّع نظام الـ plugins الجديد واجهة (interface) الـ plugins في Rollup، وهو [متوافق مع كثير من plugins الخاصة بـ Rollup](https://vite-rollup-plugins.patak.dev/) دون إعداد. ويمكن للـ plugins استخدام hooks متوافقة مع Rollup، إضافةً إلى hooks وخصائص (property) خاصة بـ Vite لتعديل السلوك الخاص بـ Vite وحده (مثل التمييز بين التطوير والبناء أو المعالجة المخصصة للـ HMR).

وحُسّن [الـ API البرمجي](https://vite.dev/guide/api-javascript.html) كثيرًا أيضًا لتسهيل بناء أدوات وأطر عمل (framework) عالية المستوى فوق Vite.

### الـ pre-bundling للـ dependencies المدعوم بـ esbuild {#esbuild-powered-dep-pre-bundling}

بما أن Vite هو dev server يعتمد native ESM، فإنه يعمل pre-bundle للـ dependencies لتقليل عدد طلبات (request) المتصفح ولتحويل CommonJS إلى ESM. وكان Vite يفعل ذلك سابقًا باستخدام Rollup، أما في 2.0 فيستخدم `esbuild`، مما يجعل الـ pre-bundling للـ dependencies أسرع بما بين 10 و100 ضعف. وللمقارنة، كان تشغيل تطبيق تجريبي له dependencies ثقيلة مثل React Material UI من الصفر دون cache يستغرق 28 ثانية على MacBook Pro بمعالج M1، وصار يستغرق الآن نحو 1.5 ثانية. وتوقّع تحسينات مماثلة إذا كنت تنتقل من إعداد تقليدي قائم على bundler.

### دعم كامل لـ CSS {#first-class-css-support}

يتعامل Vite مع CSS بوصفه جزءًا أصيلًا من الـ module graph، ويدعم ما يلي دون إعداد:

- **تحسين الـ resolver**: تُحسَّن مسارات `@import` و`url()` في CSS بواسطة الـ resolver في Vite لتراعي الـ aliases والـ dependencies من npm.
- **الـ URL rebasing**: يعيد Vite تلقائيًا احتساب (rebase) مسارات `url()` بغض النظر عن المكان الذي يُستورد منه الملف.
- **الـ code splitting في CSS**: يُصدر الـ JS chunk المقسَّم (code-split) أيضًا ملف CSS مقابلًا له، يُحمَّل تلقائيًا بالتوازي (parallel) مع الـ JS chunk عند طلبه.

### دعم الـ SSR (Server-Side Rendering) {#server-side-rendering-ssr-support}

يأتي Vite 2.0 مع [دعم تجريبي (experimental) للـ SSR](https://vite.dev/guide/ssr.html). يوفّر Vite APIs لتحميل الشيفرة المصدرية القائمة على ESM وتحديثها بكفاءة في Node.js أثناء التطوير (أشبه بالـ HMR على جانب الخادم (server))، ويعمل تلقائيًا externalize للـ dependencies المتوافقة مع CommonJS لتحسين سرعة التطوير وسرعة بناء الـ SSR. ويمكن فصل خادم الإنتاج عن Vite فصلًا تامًا، ويمكن تكييف الإعداد نفسه بسهولة لإجراء prerender / SSG.

يُقدَّم الـ SSR في Vite ميزةً منخفضة المستوى، ونتوقع أن نرى أطر عمل (framework) عالية المستوى تستفيد منه داخليًا.

### دعم المتصفحات القديمة عند تفعيله صراحةً {#opt-in-legacy-browser-support}

يستهدف Vite افتراضيًا المتصفحات الحديثة التي تدعم native ESM، لكن يمكنك أيضًا تفعيل دعم المتصفحات القديمة (legacy) صراحةً (opt in) عبر [@vitejs/plugin-legacy](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy) الرسمي. يولّد الـ plugin تلقائيًا bundles مزدوجة حديثة وقديمة، ويقدّم الـ bundle المناسب بحسب اكتشاف ميزات المتصفح، مما يضمن شيفرة أكثر كفاءة في المتصفحات الحديثة التي تدعمها.

## جرّبه! {#give-it-a-try}

كانت تلك ميزات كثيرة، لكن البدء مع Vite بسيط! يمكنك تشغيل تطبيق يعمل بـ Vite في دقيقة واحدة حرفيًا، بدءًا بالأمر التالي (تأكد من توفر Node.js 12 أو أحدث):

```bash
npm init @vitejs/app
```

ثم اطّلع على [الدليل](https://vite.dev/guide/) لترى ما يوفّره Vite دون إعداد. ويمكنك أيضًا الاطلاع على الشيفرة المصدرية على [GitHub](https://github.com/vitejs/vite)، أو متابعة المستجدات على [Twitter](https://twitter.com/vite_js)، أو الانضمام إلى النقاشات مع مستخدمي Vite الآخرين على [مجتمع Discord للدردشة](https://chat.vite.dev).
