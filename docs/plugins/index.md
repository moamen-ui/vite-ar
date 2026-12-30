# الـ plugins {#plugins}

:::tip ملاحظة
يهدف Vite إلى توفير دعم جاهز دون إعداد لأنماط تطوير الويب الشائعة. قبل أن تبحث عن plugin لـ Vite أو plugin لـ Rollup متوافق معه، اطّلع على [دليل الميزات](../guide/features.md). فكثير من الحالات التي تحتاج فيها مشاريع Rollup إلى plugin يغطيها Vite أصلًا.
:::

لمعرفة كيفية استخدام الـ plugins، انظر [استخدام الـ plugins](../guide/using-plugins).

## الـ plugins الرسمية {#official-plugins}

### [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue) {#vitejs-plugin-vue}

يوفّر دعم Single File Components في Vue 3.

### [@vitejs/plugin-vue-jsx](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue-jsx) {#vitejs-plugin-vue-jsx}

يوفّر دعم JSX في Vue 3 (عبر [Babel transform مخصص](https://github.com/vuejs/babel-plugin-jsx)).

### [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react) {#vitejs-plugin-react}

يوفّر دعم React Fast Refresh عبر [Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer).

### [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react-swc) {#vitejs-plugin-react-swc}

يستبدل [SWC](https://swc.rs/) بـ Oxc أثناء التطوير، لتتمكن من استخدام الـ plugins الخاصة بـ SWC. أما في البناء للإنتاج، فيُستخدم SWC مع Oxc Transformer عند استخدام الـ plugins. وفي المشاريع الكبيرة التي تتطلب plugins مخصصة، قد يصبح الـ cold start والـ Hot Module Replacement (HMR) أسرع بكثير إذا كان الـ plugin متوفرًا لـ SWC أيضًا.

### [@vitejs/plugin-rsc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-rsc) {#vitejs-plugin-rsc}

يدعم Vite [React Server Components (RSC)](https://react.dev/reference/rsc/server-components) عبر هذا الـ plugin. ويعتمد على [الـ Environment API](/guide/api-environment) ليوفّر primitives منخفضة المستوى يمكن لأطر عمل React (framework) استخدامها لدمج ميزات الـ RSC. ويمكنك تجربة تطبيق RSC مستقل بسيط بالأمر:

```bash
npm create vite@latest -- --template rsc
```

اقرأ [توثيق الـ plugin](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-rsc) لمعرفة المزيد.

### [@vitejs/plugin-legacy](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy) {#vitejs-plugin-legacy}

يوفّر دعم المتصفحات القديمة في البناء للإنتاج.

## الـ plugins التي يطوّرها المجتمع {#community-plugins}

اطّلع على [سجل الـ plugins الخاص بـ Vite](https://registry.vite.dev/plugins) لمعرفة قائمة الـ plugins المنشورة على npm.

## الـ plugins المدمجة في Rolldown {#rolldown-built-in-plugins}

يعتمد Vite داخليًا على [Rolldown](https://rolldown.rs/)، الذي يوفّر بعض الـ plugins المدمجة لحالات الاستخدام الشائعة.

اقرأ [قسم الـ plugins المدمجة في Rolldown](https://rolldown.rs/builtin-plugins/) لمزيد من المعلومات.

## الـ plugins الخاصة بـ Rolldown / Rollup {#rolldown-rollup-plugins}

[الـ plugins الخاصة بـ Vite](../guide/api-plugin) امتداد لواجهة (interface) الـ plugins في Rollup. ولمزيد من المعلومات، انظر [قسم توافق الـ plugins مع Rollup](../guide/api-plugin#rolldown-plugin-compatibility).
