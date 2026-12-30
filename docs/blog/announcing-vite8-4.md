---
title: صدر Vite 8.4!
author:
  name: فريق Vite
date: 2026-11-26
sidebar: false
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: الإعلان عن Vite 8.4
  - - meta
    - property: og:image
      content: https://vite.dev/og-image-announcing-vite8-4.webp
  - - meta
    - property: og:url
      content: https://moamen-ui.github.io/vite-ar/blog/announcing-vite8-4
  - - meta
    - property: og:description
      content: إعلان إصدار Vite 8.4

  - - meta
    - name: twitter:card
      content: summary_large_image
---

# صدر Vite 8.4! {#vite-8-4-is-out}

_26 نوفمبر 2026_

![صورة غلاف الإعلان عن Vite 8.4](/og-image-announcing-vite8-4.webp)

روابط سريعة:

- [التوثيق](/)
- الترجمات: [简体中文](https://cn.vite.dev/)، [日本語](https://ja.vite.dev/)، [Español](https://es.vite.dev/)، [한국어](https://ko.vite.dev/)، [Deutsch](https://de.vite.dev/)
- [سجل التغييرات على GitHub](https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md)

جرّب Vite 8.4 على الإنترنت عبر [vite.new](https://vite.new)، أو أنشئ هيكل تطبيق Vite محليًا مع إطار العمل (framework) الذي تفضّله بتشغيل الأمر `pnpm create vite`. وللمزيد من المعلومات، راجع [دليل البدء](/guide/).

ندعوك إلى مساعدتنا في تحسين Vite (لتنضم إلى أكثر من [1.3 ألف مساهم في Vite Core](https://github.com/vitejs/vite/graphs/contributors))، أو تحسين الـ dependencies التي يعتمد عليها، أو الـ plugins والمشاريع في المنظومة. وللمزيد، اطّلع على [دليل المساهمة](https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md). وخير طريقة للبدء هي [فرز الـ issues](https://github.com/vitejs/vite/issues)، و[مراجعة الـ PRs](https://github.com/vitejs/vite/pulls)، وإرسال PRs للاختبارات بناءً على الـ issues المفتوحة، ودعم الآخرين في [Discussions](https://github.com/vitejs/vite/discussions) أو في [منتدى المساعدة](https://discord.com/channels/804011606160703521/1019670660856942652) على Vite Land. وإن كانت لديك أسئلة، فانضم إلى [مجتمعنا على Discord](https://chat.vite.dev) وتحدّث معنا في [قناة #contributing](https://discord.com/channels/804011606160703521/804439875226173480).

وللبقاء على اطلاع والتواصل مع الآخرين الذين يبنون على Vite، تابعنا على [Bluesky](https://bsky.app/profile/vite.dev) أو [X](https://twitter.com/vite_js).

## الميزات {#features}

### فحص تقديم الملفات القائم على قائمة السماح {#allow-list-based-file-serve-check}

يُعدّ فحص تقديم الملفات الذي يضبطه الخيار [`server.fs`](/config/server-options#server-fs-strict) ميزة أمان تمنع تقديم الملفات إذا أمكن لجهة مهاجِمة الوصول إلى الـ dev server. وقد ظهر هذا الفحص أول مرة في Vite 2.7 وتحسّن على مرّ السنين. وكان يعتمد على قائمة المنع، أي أن عليك وعلى Vite تعداد الملفات الحساسة. وكان هذا منطقيًا في البداية لأن من ميزات Vite وجود entry points ضمنية.

وبسبب طبيعة قائمة المنع، اضطررنا إلى إصلاح حالات التجاوز التي تستغل خصوصيات نظام الملفات وتحليل HTTP. وقد واصلنا ترقيع أسلوب قائمة المنع لتقليل الأعطال في المنظومة، لكن مع تزايد عدد الهجمات يقدّم Vite 8.4 فحصًا أكثر صرامة قائمًا على قائمة السماح. وأضفنا القيمة `server.fs.strict: 'extended'` لتطبيق الفحص كذلك على الـ modules التي تحمّلها الـ plugins، وصار Vite يسجّل الـ modules المشار إليها في قائمة السماح لا عبر `import` فحسب، بل عبر طرق أخرى مثل `url()` في CSS أيضًا.

وبدمج `server.fs.strict: 'extended'` مع `server.fs.allow: []` يمكنك الآن أن تفعّل صراحةً (opt in) الأسلوب القائم على قائمة السماح. وسيسمح هذا بالملفات المشار إليها من الـ entry point فقط، بما فيها الإشارات غير المباشرة. وننوي جعل هذا الأسلوب هو الافتراضي في الإصدار major التالي.

وإذا ولّد أحد الـ plugins module يشير إلى asset دون استخدام `import`، فيمكنه استدعاء [`this.environment.addSafeModule`](/guide/api-environment-plugins#registering-safe-modules) كي لا يضطر المستخدمون إلى إضافة الـ module المشار إليه في `server.fs.allow`.

### إعادة جلب الـ dynamic imports {#refetching-dynamic-imports}

[حُدّثت مواصفة HTML](https://github.com/whatwg/html/pull/10327) في يوليو الماضي لتتيح للمتصفحات إعادة محاولة جلب الـ modules الفاشلة في الـ dynamic imports. وتنفّذ السلوك الجديد المتصفحات Chrome 156+ وFirefox 155+ وSafari Technology Preview 252. وقد حسّن Vite 8.4 الـ preload helper الخاص بالـ dynamic imports بحيث يُعاد جلب CSS الخاص بالـ chunk الذي يحمّله الـ dynamic import عند إعادة تنفيذه.

```js
export const onClick = async () => {
  // Before: this import threw an error
  //         if the fetch failed even for the second click
  //
  // After: the import succeeds if the fetch on the second
  //        click succeeds even after the first fetch failed
  //        (if the browser supports)
  const SuccessComponent = await import('./Success.ts')
  render(SuccessComponent)
}
```

### الـ subpath imports في `url()` داخل CSS {#subpath-imports-in-css-url}

رغم أن Vite يدعم [subpath imports](https://nodejs.org/docs/latest-v26.x/api/packages.html#subpath-imports) منذ مدة، فإنها لم تكن مدعومة داخل `url()` في CSS، بسبب التعارض مع الـ URLs التي تحتوي على hash.

أما الآن فيحاول Vite أن يعمل resolve للمسار على أنه subpath import، ثم يرجع إلى الـ URL الخام الذي يحتوي على hash إذا فشل الـ resolution.

ونوصي الآن باستخدام الـ subpath imports بدلًا من [`resolve.alias`](/config/shared-options#resolve-alias) أو [tsconfig paths](/config/shared-options#resolve-tsconfigpaths)، لأنها مدعومة في Node.js وTypeScript.

### اكتشاف عمليات CLI المكررة {#duplicate-cli-process-detection}

يكتشف Vite الآن عمليات الـ CLI المكررة. فإذا شغّلت dev server للمشروع نفسه بخيار مشابه بينما هناك واحد قيد العمل، ينتهي Vite بخطأ مع رسالة توضّح ذلك، فيتجنب تشغيل المشروع نفسه مرتين:

```
Found another Vite dev process for this project at http://localhost:5173/ (PID 12345).
Pass --bypass-lock to bypass this check.
```

### الـ Wasm source phase import {#wasm-source-phase-import}

صار Vite يدعم [source phase import](https://github.com/tc39/proposal-source-phase-imports) لملفات Wasm. ويمكنك الآن أن تستورد ملفات wasm باستخدام source phase imports وتحصل على القيمة `WebAssembly.Module`:

```ts
import source mod from './mod.wasm'

const instance = await WebAssembly.instantiate(mod, {
  './imports.js': { someFunc: () => {} },
})
```

وسيدعم TypeScript 7.1 هذه الميزة، وهو [حاليًا في مرحلة beta](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-beta/). وبمجرد استقرار TypeScript 7.1 سنوصي باستخدامه بدلًا من [الميزة الخاصة بـ Vite `.wasm?init`](/guide/features#manual-initialization).

لمزيد من التفاصيل، انظر [الدليل](/guide/features#esm-integration).

### وضع التطوير المعتمد على الـ bundle للـ SSR (تجريبي إلى حد كبير) {#highly-experimental-bundled-dev-mode-for-ssr}

صار متاحًا دعم تجريبي إلى حد كبير لوضع التطوير المعتمد على الـ bundle للـ SSR. وهذا هو الأساس لدعم هذا الوضع في الـ metaframeworks. وسنواصل العمل عليه.

## تغييرات أخرى {#other-changes}

اطّلع على [سجل التغييرات](https://github.com/vitejs/vite/blob/v8.4.0/packages/vite/CHANGELOG.md) لمعرفة الميزات الأخرى وإصلاحات الأخطاء.

## شكر وتقدير {#acknowledgments}

أصبح Vite 8.4 ممكنًا بفضل مجتمع المساهمين، والقائمين على المشاريع في المنظومة، و[فريق Vite](/team). ويأتيكم Vite من [VoidZero](https://voidzero.dev) بالشراكة مع [Bolt](https://bolt.new/) و[Nuxt Labs](https://nuxtlabs.com/). ونود أيضًا أن نشكر رعاتنا على [GitHub Sponsors الخاص بـ Vite](https://github.com/sponsors/vitejs) و[Open Collective الخاص بـ Vite](https://opencollective.com/vite).
