---
title: صدر Vite 3.0!
author:
  name: فريق Vite
date: 2022-07-23
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 3
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite3.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite3
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 3
  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 3.0! {#vite-3-0-is-out}

_23 يوليو 2022_ - اطّلع على [الإعلان عن Vite 4.0](./announcing-vite4.md)

في فبراير من العام الماضي أصدر [Evan You](https://twitter.com/youyuxi) الإصدار Vite 2. ومنذ ذلك الحين لم يتوقف انتشاره عن النمو، حتى تجاوز مليون عملية تنزيل أسبوعيًا من npm. وتشكّلت منظومة واسعة بسرعة بعد الإصدار. يحرّك Vite اليوم سباق ابتكار متجددًا بين أطر عمل الويب (framework). يستخدم [Nuxt 3](https://v3.nuxtjs.org/) الإصدار Vite افتراضيًا. وكل من [SvelteKit](https://kit.svelte.dev/) و[Astro](https://astro.build/) و[Hydrogen](https://hydrogen.shopify.dev/) و[SolidStart](https://docs.solidjs.com/quick-start) مبني بـ Vite. و[قررت Laravel الآن استخدام Vite افتراضيًا](https://laravel.com/docs/9.x/vite). ويُظهر [Vite Ruby](https://vite-ruby.netlify.app/) كيف يستطيع Vite تحسين تجربة المطور (DX) في Rails. ويحرز [Vitest](https://vitest.dev) تقدمًا بوصفه بديلًا لـ Jest مبنيًا على Vite. ويقف Vite وراء ميزات اختبار الـ components (Component Testing) الجديدة في [Cypress](https://docs.cypress.io/guides/component-testing/writing-your-first-component-test) و[Playwright](https://playwright.dev/docs/test-components)، ويعتمد Storybook على [Vite بوصفه أداة البناء الرسمية](https://github.com/storybookjs/builder-vite). و[القائمة تطول](https://patak.cat/vite/ecosystem.html). وقد شارك القائمون على معظم هذه المشاريع في تحسين نواة Vite نفسها، وعملوا عن قرب مع [فريق](https://vite.dev/team) Vite وغيرهم من المساهمين.

![صورة غلاف الإعلان عن Vite 3](/og-image-announcing-vite3.webp)

واليوم، بعد 16 شهرًا من إطلاق الإصدار 2، يسعدنا أن نعلن عن إصدار Vite 3. قررنا أن نصدر إصدارًا major جديدًا من Vite مرة في السنة على الأقل ليتوافق مع [نهاية دعم Node.js (EOL)](https://nodejs.org/en/about/releases/)، وأن نغتنم الفرصة لمراجعة الـ API الخاص بـ Vite بانتظام، مع مسار migration قصير للمشاريع في المنظومة.

روابط سريعة:

- [التوثيق](/)
- [دليل الـ migration](https://v3.vite.dev/guide/migration.html)
- [سجل التغييرات](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md#300-2022-07-13)

إذا كنت جديدًا على Vite، فننصحك بقراءة [لماذا Vite؟](https://vite.dev/guide/why.html). ثم اطّلع على [البدء](https://vite.dev/guide/) و[الميزات](https://vite.dev/guide/features) لترى ما يوفّره Vite دون إعداد. وكما هي العادة، المساهمات مرحّب بها على [GitHub](https://github.com/vitejs/vite). وقد ساعد أكثر من [600 متعاون](https://github.com/vitejs/vite/graphs/contributors) في تحسين Vite حتى الآن. تابع آخر الأخبار على [Twitter](https://twitter.com/vite_js)، أو شارك في النقاشات مع مستخدمي Vite الآخرين على [خادم الدردشة في Discord](https://chat.vite.dev).

## توثيق جديد {#new-documentation}

انتقل إلى [vite.dev](https://vite.dev) لتستمتع بتوثيق الإصدار 3 الجديد. يستخدم Vite الآن الـ theme الافتراضي الجديد من [VitePress](https://vitepress.vuejs.org)، وفيها وضع داكن مذهل إلى جانب ميزات أخرى.

[![الصفحة الرئيسية لتوثيق Vite](../images/v3-docs.webp)](https://vite.dev)

وقد انتقلت إليها بالفعل عدة مشاريع في المنظومة (انظر [Vitest](https://vitest.dev) و[vite-plugin-pwa](https://vite-plugin-pwa.netlify.app/) و[VitePress](https://vitepress.vuejs.org/) نفسه).

وإذا احتجت إلى توثيق الإصدار 2 من Vite، فسيبقى متاحًا على الإنترنت في [v2.vite.dev](https://v2.vite.dev). وهناك أيضًا نطاق فرعي جديد هو [main.vite.dev](https://main.vite.dev)، يُنشر عليه تلقائيًا كل commit يُرسل إلى الفرع الرئيسي لـ Vite. وهذا مفيد عند اختبار إصدارات beta أو المساهمة في تطوير النواة.

وصارت هناك الآن ترجمة إسبانية رسمية، أُضيفت إلى الترجمتين الصينية واليابانية السابقتين:

- [简体中文](https://cn.vite.dev/)
- [日本語](https://ja.vite.dev/)
- [Español](https://es.vite.dev/)

## قوالب Vite الأولية في create-vite {#create-vite-starter-templates}

كانت قوالب (template) [create-vite](/guide/#trying-vite-online) أداة رائعة لتجربة Vite بسرعة مع إطار العمل (framework) المفضل لديك. وفي Vite 3 حصلت جميع القوالب على theme جديد ينسجم مع التوثيق الجديد. افتحها على الإنترنت وابدأ تجربة Vite 3 الآن:

<div class="stackblitz-links">
<a target="_blank" href="https://vite.new"><img width="75" height="75" src="../images/vite.svg" alt="شعار Vite"></a>
<a target="_blank" href="https://vite.new/vue"><img width="75" height="75" src="../images/vue.svg" alt="شعار Vue"></a>
<a target="_blank" href="https://vite.new/svelte"><img width="60" height="60" src="../images/svelte.svg" alt="شعار Svelte"></a>
<a target="_blank" href="https://vite.new/react"><img width="75" height="75" src="../images/react.svg" alt="شعار React"></a>
<a target="_blank" href="https://vite.new/preact"><img width="65" height="65" src="../images/preact.svg" alt="شعار Preact"></a>
<a target="_blank" href="https://vite.new/lit"><img width="60" height="60" src="../images/lit.svg" alt="شعار Lit"></a>
</div>

<style>
.stackblitz-links {
  display: flex;
  width: 100%;
  justify-content: space-around;
  align-items: center;
}
@media screen and (max-width: 550px) {
  .stackblitz-links {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    width: 100%;
    gap: 2rem;
    padding-left: 3rem;
    padding-right: 3rem;
  }
}
.stackblitz-links > a {
  width: 70px;
  height: 70px;
  display: grid;
  align-items: center;
  justify-items: center;
}
.stackblitz-links > a:hover {
  filter: drop-shadow(0 0 0.5em #646cffaa);
}
</style>

صار الـ theme مشتركًا بين جميع القوالب. وهذا يساعد على إيضاح نطاق هذه القوالب الأولية بوصفها قوالب بسيطة للبدء مع Vite. أما للحصول على حلول أكمل تشمل الـ linting وإعداد الاختبارات وميزات أخرى، فتوجد قوالب رسمية مبنية على Vite لبعض الأطر، مثل [create-vue](https://github.com/vuejs/create-vue) و[create-svelte](https://github.com/sveltejs/kit). وهناك قائمة يصونها المجتمع للقوالب في [Awesome Vite](https://github.com/vitejs/awesome-vite#templates).

## تحسينات التطوير {#dev-improvements}

### Vite CLI {#vite-cli}

<pre style="background-color: var(--vp-code-block-bg);padding:2em;border-radius:8px;max-width:100%;overflow-x:auto;">
  <span style="color:lightgreen"><b>VITE</b></span> <span style="color:lightgreen">v3.0.0</span>  <span style="color:gray">ready in <b>320</b> ms</span>

  <span style="color:lightgreen"><b>➜</b></span>  <span style="color:white"><b>Local</b>:</span>   <span style="color:cyan">http://127.0.0.1:5173/</span>
  <span style="color:green"><b>➜</b></span>  <span style="color:gray"><b>Network</b>: use --host to expose</span>
</pre>

إلى جانب تحسينات مظهر الـ CLI، ستلاحظ أن منفذ الـ dev server الافتراضي صار 5173، وأن الـ preview server يستمع على 4173. ويضمن هذا التغيير أن يتجنب Vite التعارض مع الأدوات الأخرى.

### استراتيجية اتصال WebSocket محسّنة {#improved-websocket-connection-strategy}

كانت إحدى نقاط الألم في Vite 2 ضبط الخادم (server) عند تشغيله خلف proxy. يغيّر Vite 3 مخطط الاتصال الافتراضي ليعمل دون إعداد في معظم السيناريوهات. وتُختبر كل هذه الإعدادات الآن ضمن الـ Vite Ecosystem CI عبر [`vite-setup-catalogue`](https://github.com/sapphi-red/vite-setup-catalogue).

### تحسينات الـ cold start {#cold-start-improvements}

يتجنب Vite الآن إعادة تحميل الصفحة كاملة أثناء الـ cold start عندما تحقن الـ plugins imports أثناء زحف الـ modules التي تُستورد ثابتًا (static) في البداية ([#8869](https://github.com/vitejs/vite/issues/8869)).

<details>
  <summary><b>اضغط لمعرفة المزيد</b></summary>

في Vite 2.9 كان كل من الـ scanner والـ optimizer يعملان في الخلفية. وفي أفضل الحالات، عندما يعثر الـ scanner على كل dependency، لم تكن هناك حاجة إلى إعادة تحميل أثناء الـ cold start. أما إذا فات الـ scanner أحد الـ dependencies، فكانت تلزم مرحلة تحسين جديدة ثم إعادة تحميل. وكان Vite قادرًا على تجنب بعض عمليات إعادة التحميل هذه في الإصدار 2.9، لأنه كان يكتشف هل الـ chunks المحسّنة الجديدة متوافقة مع تلك التي لدى المتصفح. لكن إذا وُجد dependency مشترك، فقد تتغير الـ sub-chunks، وتلزم إعادة تحميل لتفادي تكرار الحالة (state). أما في Vite 3 فلا تُسلَّم الـ dependencies المحسّنة إلى المتصفح حتى ينتهي زحف الـ imports الثابتة. وتُجرى مرحلة تحسين سريعة إذا وُجد dependency ناقص (حُقن مثلًا بواسطة plugin)، وعندها فقط تُرسل الـ dependencies بعد الـ bundling. وهكذا لم تعد إعادة تحميل الصفحة لازمة في هذه الحالات.

</details>

<img style="background-color: var(--vp-code-block-bg);padding:4%;border-radius:8px;" width="100%" height="auto" src="../images/vite-3-cold-start.svg" alt="رسمان بيانيان يقارنان استراتيجية التحسين في Vite 2.9 وVite 3">

### import.meta.glob {#import-meta-glob}

أُعيدت كتابة دعم `import.meta.glob`. اقرأ عن الميزات الجديدة في [دليل الـ Glob Import](/guide/features.html#glob-import):

يمكن تمرير [أنماط (pattern) متعددة](/guide/features.html#multiple-patterns) في مصفوفة (array)

```js
import.meta.glob(['./dir/*.js', './another/*.js'])
```

صارت [الأنماط السلبية](/guide/features.html#negative-patterns) مدعومة (بإضافة `!` في بدايتها) لتجاهل ملفات محددة

```js
import.meta.glob(['./dir/*.js', '!**/bar.js'])
```

يمكن تحديد [الـ named imports](/guide/features.html#named-imports) لتحسين الـ tree-shaking

```js
import.meta.glob('./dir/*.js', { import: 'setup' })
```

يمكن تمرير [queries مخصصة](/guide/features.html#custom-queries) لإرفاق بيانات وصفية

```js
import.meta.glob('./dir/*.js', { query: { custom: 'data' } })
```

صار [الـ eager import](/guide/features.html#glob-import) يُمرَّر الآن بوصفه خيارًا

```js
import.meta.glob('./dir/*.js', { eager: true })
```

### مواءمة استيراد WASM مع المعايير المستقبلية {#aligning-wasm-import-with-future-standards}

نُقّح الـ API الخاص باستيراد WebAssembly لتفادي التعارض مع المعايير المستقبلية وليصبح أكثر مرونة:

```js
import init from './example.wasm?init'

init().then((instance) => {
  instance.exports.test()
})
```

لمزيد من التفاصيل، انظر [دليل WebAssembly](/guide/features.html#webassembly)

## تحسينات البناء {#build-improvements}

### بناء SSR بصيغة ESM افتراضيًا {#esm-ssr-build-by-default}

كانت معظم أطر العمل (framework) الخاصة بالـ SSR في المنظومة تستخدم بناءً بصيغة ESM بالفعل. لذلك يجعل Vite 3 صيغة ESM هي الصيغة الافتراضية لبناء الـ SSR. وهذا يتيح لنا تبسيط [أساليب الـ externalization الاستكشافية للـ SSR](https://vite.dev/guide/ssr.html#ssr-externals) السابقة، فيعمل Vite externalize للـ dependencies افتراضيًا.

### دعم محسّن للمسار الأساسي النسبي {#improved-relative-base-support}

يدعم Vite 3 الآن المسار الأساسي النسبي (relative) دعمًا صحيحًا (باستخدام `base: ''`)، مما يتيح نشر الـ assets المبنية على مسارات أساسية مختلفة دون إعادة البناء. وهذا مفيد عندما لا يكون المسار الأساسي معروفًا وقت البناء (build time)، كما عند النشر على شبكات العنونة بالمحتوى مثل [IPFS](https://ipfs.io/).

## ميزات تجريبية {#experimental-features}

### تحكم دقيق في مسارات الـ assets المبنية (تجريبي) {#built-asset-paths-fine-grained-control-experimental}

هناك سيناريوهات نشر أخرى لا يكفيها ذلك. فمثلًا، إذا كان يجب نشر الـ assets المولَّدة التي تحمل hash على CDN مختلف عن الذي تُنشر عليه الملفات العامة، فيلزم تحكم أدق في توليد المسارات وقت البناء (build time). يوفّر Vite 3 API تجريبيًا (experimental) لتعديل مسارات الملفات المبنية. راجع [خيارات المسار الأساسي المتقدمة للبناء](/guide/build.html#advanced-base-options) لمزيد من المعلومات.

### تحسين الـ dependencies بـ esbuild وقت البناء (تجريبي) {#esbuild-deps-optimization-at-build-time-experimental}

من أهم الفروق بين وقت التطوير ووقت البناء (build time) طريقة تعامل Vite مع الـ dependencies. ففي وقت البناء يُستخدم [`@rollup/plugin-commonjs`](https://github.com/rollup/plugins/tree/master/packages/commonjs) للسماح باستيراد الـ dependencies التي تتوفر بصيغة CJS فقط (مثل React). أما عند استخدام الـ dev server فيُستخدم esbuild بدلًا منه لعمل pre-bundle للـ dependencies وتحسينها، ويُطبَّق مخطط interop مضمّن (inline) أثناء تحويل شيفرة المستخدم التي تستورد dependencies بصيغة CJS. وخلال تطوير Vite 3 أضفنا التغييرات اللازمة للسماح أيضًا باستخدام [esbuild لتحسين الـ dependencies وقت البناء](https://v3.vite.dev/guide/migration.html#using-esbuild-deps-optimization-at-build-time). وبذلك يمكن الاستغناء عن [`@rollup/plugin-commonjs`](https://github.com/rollup/plugins/tree/master/packages/commonjs)، فيعمل وقت التطوير ووقت البناء بالطريقة نفسها.

ولأن Rollup v3 سيصدر في الأشهر القادمة، وسنتبعه بإصدار major آخر من Vite، قررنا أن نجعل هذا الوضع اختياريًا لنقلّص نطاق الإصدار 3 ونمنح Vite والمنظومة وقتًا أطول لمعالجة المشكلات المحتملة في أسلوب الـ CJS interop الجديد وقت البناء. ويمكن لأطر العمل (framework) أن تنتقل إلى استخدام تحسين الـ dependencies بـ esbuild وقت البناء افتراضيًا بالوتيرة التي تناسبها قبل Vite 4.

### قبول جزئي لـ HMR (تجريبي) {#hmr-partial-accept-experimental}

هناك دعم يتطلب تفعيلًا صريحًا (opt-in) لميزة [HMR Partial Accept](https://github.com/vitejs/vite/pull/7324). قد تتيح هذه الميزة HMR أدق لـ components أطر العمل (framework) التي تصدّر عدة bindings في الـ module نفسه. ويمكنك معرفة المزيد في [النقاش حول هذا الاقتراح](https://github.com/vitejs/vite/discussions/7309).

## تقليص حجم الـ bundle {#bundle-size-reduction}

يهتم Vite بحجم نشره وتثبيته؛ فسرعة تثبيت تطبيق جديد ميزة. يعمل Vite bundle لمعظم الـ dependencies الخاصة به، ويحاول استخدام بدائل حديثة وخفيفة كلما أمكن. وتحقيقًا لهذا الهدف المستمر، صار حجم نشر Vite 3 أصغر بنسبة 30% من الإصدار 2.

|             | حجم النشر | حجم التثبيت |
| ----------- | :----------: | :----------: |
| Vite 2.9.14 |    4.38MB    |    19.1MB    |
| Vite 3.0.0  |    3.05MB    |    17.8MB    |
| التقليص   |     -30%     |     -7%      |

وقد أمكن هذا التقليص جزئيًا بجعل بعض الـ dependencies التي لا يحتاج إليها معظم المستخدمين اختيارية. فأولًا، لم يعد [Terser](https://github.com/terser/terser) يُثبَّت افتراضيًا. فلم تعد هناك حاجة إلى هذا الـ dependency بعدما جعلنا esbuild الـ minifier الافتراضي لكل من JS وCSS في Vite 2. وإذا كنت تستخدم `build.minify: 'terser'`، فعليك تثبيته (`npm add -D terser`). كما نقلنا [node-forge](https://github.com/digitalbazaar/forge) خارج الـ monorepo، ونفّذنا دعم توليد شهادات https تلقائيًا في plugin جديد: [`@vitejs/plugin-basic-ssl`](https://v3.vite.dev/guide/migration.html#automatic-https-certificate-generation). ولأن هذه الميزة لا تنشئ إلا شهادات غير موثوقة ولا تُضاف إلى المخزن المحلي، فإنها لا تبرر الحجم الإضافي.

## إصلاح الأخطاء {#bug-fixing}

بعد انضمام [@bluwyoo](https://twitter.com/bluwyoo) و[@sapphi_red](https://twitter.com/sapphi_red) حديثًا إلى فريق Vite، أُطلق بقيادتهما ماراثون لفرز الـ issues. وخلال الأشهر الثلاثة الماضية انخفض عدد الـ issues المفتوحة في Vite من 770 إلى 400. وتحقق هذا الانخفاض في وقت كان فيه عدد الـ PRs المفتوحة حديثًا في أعلى مستوياته على الإطلاق. وفي الوقت نفسه أعدّ [@haoqunjiang](https://twitter.com/haoqunjiang) [نظرة شاملة على الـ issues الخاصة بـ Vite](https://github.com/vitejs/vite/discussions/8232).

[![رسم بياني للـ issues والـ pull requests المفتوحة في Vite](../images/v3-open-issues-and-PRs.webp)](https://www.repotrends.com/vitejs/vite)

[![رسم بياني للـ issues والـ pull requests الجديدة في Vite](../images/v3-new-open-issues-and-PRs.webp)](https://www.repotrends.com/vitejs/vite)

## ملاحظات التوافق {#compatibility-notes}

- لم يعد Vite يدعم Node.js 12 / 13 / 15 بعدما بلغت نهاية دعمها (EOL). صار Node.js 14.18+ / 16+ مطلوبًا الآن.
- يُنشر Vite الآن بصيغة ESM، مع proxy بصيغة CJS يشير إلى الـ entry الخاص بـ ESM للحفاظ على التوافق.
- يستهدف الحد الأدنى للمتصفحات الحديثة الآن المتصفحات التي تدعم ميزات [native ES Modules](https://caniuse.com/es6-module) و[native ESM dynamic import](https://caniuse.com/es6-module-dynamic-import) و[`import.meta`](https://caniuse.com/mdn-javascript_operators_import_meta).
- صارت امتدادات ملفات JS في الـ SSR والـ library mode تستخدم امتدادًا صالحًا (`js` أو `mjs` أو `cjs`) لـ entries وchunks الـ JS الناتجة، بحسب صيغتها ونوع الـ package.

لمزيد من التفاصيل، انظر [دليل الـ migration](https://v3.vite.dev/guide/migration.html).

## تحسينات في Vite Core {#upgrades-to-vite-core}

أثناء العمل على Vite 3 حسّنا أيضًا تجربة المساهمة للمتعاونين في [Vite Core](https://github.com/vitejs/vite).

- نُقلت الـ unit tests واختبارات E2E إلى [Vitest](https://vitest.dev)، مما يوفّر DX أسرع وأكثر استقرارًا. وتمثّل هذه الخطوة أيضًا dog fooding لمشروع بنية تحتية مهم في المنظومة.
- صار بناء VitePress يُختبر الآن ضمن الـ CI.
- رقّى Vite إلى [pnpm 7](https://pnpm.io/) تماشيًا مع بقية المنظومة.
- نُقلت الـ playgrounds إلى [`/playgrounds`](https://github.com/vitejs/vite/tree/main/playground) خارج مجلد الـ packages.
- صارت الـ packages والـ playgrounds `"type": "module"`.
- صار Vite يعمل bundle للـ plugins الآن باستخدام [unbuild](https://github.com/unjs/unbuild)، ونُقل [plugin-vue-jsx](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue-jsx) و[plugin-legacy](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy) إلى TypeScript.

## المنظومة جاهزة للإصدار 3 {#the-ecosystem-is-ready-for-v3}

عملنا عن قرب مع المشاريع في المنظومة لنضمن أن أطر العمل (framework) المبنية على Vite جاهزة لـ Vite 3. يتيح لنا [vite-ecosystem-ci](https://github.com/vitejs/vite-ecosystem-ci) تشغيل الـ CI الخاص بأبرز اللاعبين في المنظومة على الفرع الرئيسي لـ Vite، فنتلقى تقارير في وقتها قبل أن نُدخل أي regression. ويُتوقع أن يتوافق إصدار اليوم قريبًا مع معظم المشاريع التي تستخدم Vite.

## شكر وتقدير {#acknowledgments}

جاء Vite 3 ثمرة جهد جماعي لأعضاء [فريق Vite](/team) الذين عملوا مع القائمين على مشاريع المنظومة وغيرهم من المساهمين في نواة Vite.

نريد أن نشكر كل من نفّذ ميزات وإصلاحات، وقدّم ملاحظات، وشارك في Vite 3:

- أعضاء فريق Vite [@youyuxi](https://twitter.com/youyuxi) و[@patak_dev](https://twitter.com/patak_dev) و[@antfu7](https://twitter.com/antfu7) و[@bluwyoo](https://twitter.com/bluwyoo) و[@sapphi_red](https://twitter.com/sapphi_red) و[@haoqunjiang](https://twitter.com/haoqunjiang) و[@poyoho](https://github.com/poyoho) و[@Shini_92](https://twitter.com/Shini_92) و[@retropragma](https://twitter.com/retropragma).
- [@benmccann](https://github.com/benmccann) و[@danielcroe](https://twitter.com/danielcroe) و[@brillout](https://twitter.com/brillout) و[@sheremet_va](https://twitter.com/sheremet_va) و[@userquin](https://twitter.com/userquin) و[@enzoinnocenzi](https://twitter.com/enzoinnocenzi) و[@maximomussini](https://twitter.com/maximomussini) و[@IanVanSchooten](https://twitter.com/IanVanSchooten) و[فريق Astro](https://astro.build/)، وجميع القائمين الآخرين على أطر العمل (framework) والـ plugins في المنظومة ممن ساعدوا في تشكيل الإصدار 3.
- [@dominikg](https://github.com/dominikg) على العمل في vite-ecosystem-ci.
- [@ZoltanKochan](https://twitter.com/ZoltanKochan) على العمل في [pnpm](https://pnpm.io/)، وعلى سرعة الاستجابة حين احتجنا إلى دعم.
- [@rixo](https://github.com/rixo) على دعم HMR Partial Accept.
- [@KiaKing85](https://twitter.com/KiaKing85) على تجهيز الـ theme لإصدار Vite 3، و[@\_brc_dd](https://twitter.com/_brc_dd) على العمل في الأجزاء الداخلية من VitePress.
- [@CodingWithCego](https://twitter.com/CodingWithCego) على الترجمة الإسبانية الجديدة، و[@ShenQingchuan](https://twitter.com/ShenQingchuan) و[@hiro-lapis](https://github.com/hiro-lapis) وغيرهما في فريقي الترجمة الصينية واليابانية على إبقاء التوثيق المترجم محدّثًا.

ونشكر أيضًا الأفراد والشركات الذين يرعون فريق Vite، والشركات التي تستثمر في تطوير Vite: فبعض عمل [@antfu7](https://twitter.com/antfu7) على Vite والمنظومة يندرج ضمن الوظيفة في [Nuxt Labs](https://nuxtlabs.com/)، وقد وظّفت [StackBlitz](https://stackblitz.com/) [@patak_dev](https://twitter.com/patak_dev) للعمل بدوام كامل على Vite.

## ما التالي {#what-s-next}

سنخصص الأشهر القادمة لضمان انتقال سلس لجميع المشاريع المبنية على Vite. ولذلك ستركز الإصدارات الـ minor الأولى على مواصلة جهود الفرز، مع الاهتمام بالـ issues المفتوحة حديثًا.

ويعمل فريق Rollup على [إصداره الـ major التالي](https://twitter.com/lukastaegert/status/1544186847399743488) الذي سيصدر في الأشهر التالية. وبعد أن يتاح لمنظومة plugins الخاصة بـ Rollup وقت للتحديث، سنتبعه بإصدار major جديد من Vite. وسيمنحنا هذا فرصة أخرى لإدخال تغييرات أكبر هذا العام، يمكن أن نستغلها لتثبيت بعض الميزات التجريبية (experimental) التي قُدمت في هذا الإصدار.

إذا أردت المساعدة في تحسين Vite، فأفضل طريقة للانضمام هي المساعدة في فرز الـ issues. انضم إلى [Discord الخاص بنا](https://chat.vite.dev) وابحث عن قناة `#contributing`. أو شارك في قناة `#docs`، أو `#help` الآخرين، أو أنشئ plugins. نحن في البداية فحسب. وهناك أفكار كثيرة مفتوحة لمواصلة تحسين تجربة المطور في Vite.
