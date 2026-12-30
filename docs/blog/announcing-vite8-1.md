---
title: صدر Vite 8.1!
author:
  name: فريق Vite
date: 2026-06-23
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 8.1
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite8-1.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite8-1
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 8.1

  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 8.1! {#vite-8-1-is-out}

_23 يونيو 2026_

![صورة غلاف الإعلان عن Vite 8](/og-image-announcing-vite8-1.webp)

[صدر Vite 8](./announcing-vite8.md) في مارس مع bundler واحد موحّد مبني على [Rolldown](https://rolldown.rs/)، ما فتح الباب أمام مزيد من التحسينات. ويصل عدد تنزيلاته الأسبوعية الآن إلى 41.6 مليون تنزيل، أي ما يقارب إجمالي تنزيلات Vite 7. وإلى جانب معالجة الانحدارات (regression) التي ظهرت بعد الترقية، عملنا على ميزات جديدة، ويسعدنا أن نعلن عن إصدار Vite 8.1.

روابط سريعة:

- [التوثيق](/)
- الترجمات: [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [Português](https://pt.vite.dev/)، [한국어](https://ko.vite.dev/)، [Deutsch](https://de.vite.dev/)، [فارسی](https://fa.vite.dev/)
- [سجل التغييرات على GitHub](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

جرّب Vite 8.1 على الإنترنت عبر [vite.new](https://vite.new)، أو أنشئ هيكل تطبيق Vite محليًا مع إطار العمل (framework) الذي تفضّله بتشغيل الأمر `pnpm create vite`. وللمزيد من المعلومات، راجع [دليل البدء](/guide/).

ندعوك إلى مساعدتنا في تحسين Vite (لتنضم إلى أكثر من [1.2 ألف مساهم في Vite Core](https://github.com/vitejs/vite/graphs/contributors))، أو تحسين الـ dependencies التي يعتمد عليها، أو الـ plugins والمشاريع في المنظومة. وللمزيد، اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md). وخير طريقة للبدء هي [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، وإرسال PRs للاختبارات بناءً على الـ issues المفتوحة، ودعم الآخرين في [Discussions](https://github.com/vitejs/vite/discussions) أو في [منتدى المساعدة](https://discord.com/channels/804011606160703521/1019670660856942652) على Vite Land. وإن كانت لديك أسئلة، فانضم إلى [مجتمعنا على Discord](https://chat.vite.dev) وتحدّث معنا في [قناة #contributing](https://discord.com/channels/804011606160703521/804439875226173480).

وللبقاء على اطلاع والتواصل مع الآخرين الذين يبنون على Vite، تابعنا على [Bluesky](https://bsky.app/profile/vite.dev) أو [X](https://twitter.com/vite_js) أو [Mastodon](https://webtoo.ls/@vite).

## الميزات {#features}

### وضع التطوير المجمَّع التجريبي (Bundled Dev Mode) {#experimental-bundled-dev-mode}

صار الدعم التجريبي لوضع التطوير المجمَّع (bundled dev mode) متاحًا الآن. وكان يُسمّى سابقًا «وضع الـ Full Bundle». يهدف هذا الوضع إلى تحسين أداء التطبيقات الضخمة التي تعاني من كثرة الـ modules.

في اختباراتنا الأولية على تطبيق يحمّل 10,000 من الـ components في React، حقق وضع التطوير المجمَّع بدءًا للتشغيل أسرع بنحو 15 ضعفًا، وإعادة تحميل للصفحة كاملة أسرع بنحو 10 أضعاف، مقارنةً بالـ dev server دون bundling، مع بقاء الـ HMR فوريًا مهما بلغ حجم التطبيق. وتُظهر الاختبارات الأولية على تطبيقات حقيقية مكاسب مشابهة: فقد لاحظ فريق Linear أن العرض عند البدء البارد (cold start) صار أسرع بما يصل إلى 3 أضعاف، وأن إعادة تحميل الصفحة كاملة صارت أسرع بنحو 40%، وأن طلبات (request) الشبكة صارت أقل بعشرة أضعاف.

::: details لماذا وضع التطوير المجمَّع؟

يُعرف Vite بأسلوب الـ dev server دون bundling، وهو السبب الرئيسي في سرعة Vite وشعبيته عند ظهوره أول مرة. وقد بدأ هذا الأسلوب تجربةً لمعرفة إلى أي حد يمكننا دفع حدود أداء الـ dev server دون الـ bundling التقليدي.

لكن مع نمو المشاريع حجمًا وتعقيدًا، اتضح أن أسلوب التطوير دون bundling في Vite قد يُضعف الأداء أثناء التطوير. فبما أن كل module يُجلب على حدة، يضطر المتصفح إلى معالجة عدد كبير من الطلبات، ما يزيد العبء الإضافي (overhead) عند بدء التشغيل وعند التحديث. ويكون هذا الأثر ملحوظًا بصورة خاصة في التطبيقات الكبيرة، ويزداد سوءًا حين يعمل المطورون خلف proxy للشبكة، فتبطؤ عمليات التحديث وتسوء تجربة التطوير.

سيتيح وضع التطوير المجمَّع تقديم ملفات بعد الـ bundling لا في الإنتاج فحسب، بل أثناء التطوير أيضًا، فيجمع أفضل ما في الأسلوبين:

- بدء تشغيل سريع حتى في التطبيقات الكبيرة
- عبء إضافي أقل على الشبكة عند تحديث الصفحة
- بقاء الـ HMR فعّالًا فوق ناتج ESM

:::

يركّز الوضع حاليًا على جانب المتصفح، وعلى الـ plugins الأساسية والميزات الرئيسية. فإذا كنت تستخدم plugin من جهة خارجية، فقد لا يعمل مع هذا الوضع. وإذا كنت تستخدم ميزة ثانوية، فقد لا تعمل هي أيضًا. ونعمل على توسيع الدعم وإعداد وثيقة توضح التغييرات التي قد تلزم من جهة الـ plugins. ولمزيد من التفاصيل حول خارطة الطريق، انظر [وثيقة التصميم](https://github.com/vitejs/vite/discussions/22746).

ولتفعيل هذا الوضع، مرّر الخيار `--experimental-bundle` أو أضف `experimental.bundledDev: true` إلى ملف `vite.config.js`:

```ts [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  experimental: {
    bundledDev: true,
  },
})
```

شاركنا ملاحظاتك في [النقاش](https://github.com/vitejs/vite/discussions/22747).

### ميزة chunk import map التجريبية {#experimental-chunk-import-map}

في ناتج الـ bundle، تتضمن عبارة الـ import الخاصة بأي chunk الـ hash الخاص بذلك الـ chunk. والغرض من ذلك ضمان تحميل الـ chunk الجديد إذا تغيّر محتواه. لكن هذا يؤدي أيضًا إلى تغيّر الـ hash الخاص بالـ chunk الذي يستورد الـ chunk المتغيّر، فينتشر التغيير إلى جميع الـ chunks التي تستورد الـ chunk المتغيّر بصورة غير مباشرة.

```dot
digraph chunk_hash_cascade {
  rankdir=TB
  node [shape=box style="rounded,filled" fontname="Arial" fontsize=11 margin="0.25,0.12" fontcolor="${#3c3c43|#ffffff}" color="${#c2c2c4|#3c3f44}"]
  edge [color="${#67676c|#98989f}" fontname="Arial" fontsize=10 fontcolor="${#67676c|#98989f}"]
  bgcolor="transparent"

  utils [label="utils.[e5f6 → 88xx].js\ncontent edited" fillcolor="${#fcf4dc|#38301a}" color="${#e0a800|#d4a72c}"]
  page  [label="page.[c3d4 → 77yy].js\nre-hashed by cascade" fillcolor="${#fde8e8|#3a1f22}" color="${#d5393e|#f66f81}"]
  entry [label="entry.[a1b2 → 99zz].js\nre-hashed by cascade" fillcolor="${#fde8e8|#3a1f22}" color="${#d5393e|#f66f81}"]

  entry -> page  [label="  imports (embeds hash)\l" color="${#d5393e|#f66f81}" fontcolor="${#d5393e|#f66f81}"]
  page  -> utils [label="  imports (embeds hash)\l" color="${#d5393e|#f66f81}" fontcolor="${#d5393e|#f66f81}"]
}
```

تعالج ميزة chunk import map التجريبية هذه المشكلة باستخدام الـ import maps، وتحسّن كفاءة الـ cache. وتقوم هذه الميزة على [ميزة في Rolldown](https://rolldown.rs/reference/InputOptions.experimental#chunkimportmap)، لكنها تضيف الدعم للميزات الخاصة بـ Vite. وشكرًا جزيلًا لـ [Taisei Mima](https://github.com/bhbs) على البحث والتنفيذ الأولي لهذه الميزة!

لاحظ أن `experimental.renderBuiltUrl` لا يعمل حاليًا مع هذا الخيار.

لمزيد من التفاصيل، انظر [الدليل](/guide/features#chunk-import-map-optimization) و[توثيق الخيار](/config/build-options#build-chunkimportmap). وشاركنا ملاحظاتك في [النقاش](https://github.com/vitejs/vite/discussions/22703).

### دعم Wasm ESM integration {#wasm-esm-integration-support}

صار [اقتراح Wasm ESM integration](https://github.com/WebAssembly/esm-integration/blob/main/proposals/esm-integration/README.md) مدعومًا الآن في Vite. ويمكنك الآن استيراد ملفات wasm واستخدام الدوال (function) المصدَّرة منها مباشرةً:

```ts
import { add } from './add.wasm'

console.log(add(1, 2)) // 3
```

شكرًا جزيلًا لـ [Menci](https://github.com/Menci) على إنشاء vite-plugin-wasm وصيانته منذ المراحل الأولى للاقتراح، وعلى نقل التنفيذ إلى Vite Core أيضًا!

لمزيد من التفاصيل، انظر [الدليل](/guide/features#esm-integration).

### خطوة أقرب إلى استخدام Lightning CSS افتراضيًا {#one-step-closer-to-use-lightning-css-by-default}

عملنا مع فريق Lightning CSS لإضافة ميزات كان PostCSS يدعمها ولم تكن متوفرة في Lightning CSS. ويحتوي Vite 8.1 الآن على هاتين الميزتين:

- السماح باستيراد ملفات CSS خارجية داخل ملفات CSS ([lightningcss#479](https://github.com/parcel-bundler/lightningcss/issues/479))
- تسجيل الـ dependencies الخاصة بالملفات من قبل الـ plugins ([lightningcss#877](https://github.com/parcel-bundler/lightningcss/issues/877))

ونفكر في تغيير معالج CSS الافتراضي إلى Lightning CSS في الإصدار major القادم. جرّبه بالخيار [`css.transformer: 'lightningcss'`](/config/shared-options#css-transformer) وشاركنا ملاحظاتك في [النقاش](https://github.com/vitejs/vite/discussions/13835).

### مطابقة غير حساسة لحالة الأحرف في `import.meta.glob` {#case-insensitive-matching-for-import-meta-glob}

صار `import.meta.glob` يدعم الخيار `caseSensitive` لمطابقة الملفات دون مراعاة حالة الأحرف.

```ts
// matches ./dir/Module1.js
const modules = import.meta.glob('./dir/module*.js', {
  caseSensitive: false,
})
```

### اكتشاف الـ assets للعناصر والسمات المخصصة في HTML {#asset-discovery-for-custom-html-elements-and-attributes}

كان Vite فيما سبق يكتشف الـ assets للعناصر (element) والسمات (attribute) المعرَّفة مسبقًا فقط. أما الآن، فيمكنك استخدام الخيار [`html.additionalAssetSources`](/config/shared-options#html-additionalassetsources) لإضافة عناصر وسمات أخرى.

```html
<html-import src="./some/other/file.html"></html-import>
<img
  src="/layout-default.png"
  data-src-dark="/layout-dark.png"
  data-src-light="/layout-light.png"
/>
```

```ts [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  html: {
    additionalAssetSources: {
      'html-import': {
        srcAttributes: ['src'],
      },
      img: {
        srcAttributes: ['data-src-dark', 'data-src-light'],
      },
    },
  },
})
```

## تغييرات أخرى {#other-changes}

اطّلع على [سجل التغييرات](https://github.com/vitejs/vite/blob/v8.1.0/packages/vite/CHANGELOG.md) لمعرفة الميزات الأخرى وإصلاحات الأخطاء.

## شكر وتقدير {#acknowledgments}

أصبح Vite 8.1 ممكنًا بفضل مجتمع المساهمين، والقائمين على المشاريع في المنظومة، و[فريق Vite](/team). يأتيكم Vite من [VoidZero](https://voidzero.dev)، بالشراكة مع [Bolt](https://bolt.new/) و[Nuxt Labs](https://nuxtlabs.com/). ونشكر أيضًا الرعاة على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite).
