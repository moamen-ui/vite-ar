# استخدام الـ plugins {#using-plugins}

يمكن توسعة Vite باستخدام الـ plugins، وهي مبنية على واجهة (interface) الـ plugins المصممة بإتقان في Rollup مع بعض الخيارات الإضافية الخاصة بـ Vite. وهذا يعني أن مستخدمي Vite يستطيعون الاعتماد على منظومة Rollup plugins الناضجة، وفي الوقت نفسه توسعة وظائف الـ dev server والـ SSR بحسب الحاجة.

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq/~0y4g?via=vite" title="استخدام الـ plugins في Vite">شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية)</ScrimbaLink>

## إضافة plugin {#adding-a-plugin}

لاستخدام plugin، يجب إضافته إلى `devDependencies` في المشروع وإدراجه في المصفوفة (array) `plugins` داخل ملف الإعدادات `vite.config.js`. فمثلًا، لتوفير دعم المتصفحات القديمة، يمكن استخدام الـ plugin الرسمي [@vitejs/plugin-legacy](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy):

```bash
$ npm add -D @vitejs/plugin-legacy
```

```js twoslash [vite.config.js]
import legacy from '@vitejs/plugin-legacy'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    legacy({
      targets: ['defaults', 'not IE 11'],
    }),
  ],
})
```

تقبل `plugins` أيضًا الـ presets التي تضم عدة plugins في عنصر (element) واحد. وهذا مفيد للميزات المعقدة التي تُنفَّذ باستخدام عدة plugins، مثل التكامل مع أطر العمل (framework). وتُسطَّح المصفوفة داخليًا.

وتُتجاهل الـ plugins ذات القيمة الخاطئة (falsy)، ويمكن استغلال ذلك لتفعيل الـ plugins أو تعطيلها بسهولة.

## البحث عن الـ plugins {#finding-plugins}

:::tip ملاحظة
يهدف Vite إلى توفير دعم دون إعداد لأنماط (pattern) تطوير الويب الشائعة. وقبل البحث عن plugin لـ Vite أو plugin متوافق من Rollup، اطّلع على [دليل الميزات](../guide/features.md). فكثير من الحالات التي تحتاج فيها إلى plugin في مشروع Rollup مغطّى أصلًا في Vite.
:::

اطّلع على [قسم الـ plugins](../plugins/) لمعرفة معلومات عن الـ plugins الرسمية. أما الـ plugins المجتمعية المنشورة على npm فهي مدرجة في [سجل الـ plugins لـ Vite](https://registry.vite.dev/plugins).

## فرض ترتيب الـ plugins {#enforcing-plugin-ordering}

لضمان التوافق مع بعض Rollup plugins، قد يلزم فرض ترتيب الـ plugin أو تطبيقه وقت البناء فقط. ويُفترض أن يكون هذا تفصيلًا داخليًا في تنفيذ الـ plugins الخاصة بـ Vite. ويمكنك فرض موضع الـ plugin بالمعدِّل `enforce`:

- القيمة `pre`: استدعاء الـ plugin قبل الـ plugins الأساسية في Vite
- الافتراضي: استدعاء الـ plugin بعد الـ plugins الأساسية في Vite
- القيمة `post`: استدعاء الـ plugin بعد الـ plugins الخاصة ببناء Vite

```js twoslash [vite.config.js]
import image from '@rollup/plugin-image'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      ...image(),
      enforce: 'pre',
    },
  ],
})
```

لمزيد من التفاصيل، اطّلع على [دليل الـ Plugin API](./api-plugin.md#plugin-ordering).

## التطبيق المشروط {#conditional-application}

افتراضيًا تُستدعى الـ plugins في الوضعين serve وbuild. وفي الحالات التي تحتاج فيها إلى تطبيق plugin أثناء serve أو build فقط، استخدم الخاصية (property) `apply` لاستدعائه أثناء `'build'` أو `'serve'` فقط:

```js twoslash [vite.config.js]
import typescript2 from 'rollup-plugin-typescript2'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      ...typescript2(),
      apply: 'build',
    },
  ],
})
```

## بناء الـ plugins {#building-plugins}

اطّلع على [دليل الـ Plugin API](./api-plugin.md) لقراءة التوثيق الخاص بإنشاء الـ plugins.
