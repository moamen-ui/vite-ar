# خيارات تحسين الـ dependencies {#dep-optimization-options}

- **ذو صلة:** [الـ pre-bundling للـ dependencies](/guide/dep-pre-bundling)

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على أداة تحسين الـ dependencies فقط، وهي لا تُستخدم إلا في التطوير.

## optimizeDeps.entries <NonInheritBadge /> {#optimizedeps-entries}

- **النوع:** `string | string[]`

افتراضيًا يفحص Vite جميع ملفات `.html` في مشروعك لاكتشاف الـ dependencies التي يجب أن يعمل لها pre-bundle (مع تجاهل `node_modules` و`build.outDir` و`__tests__` و`coverage`). وإذا حُدِّد [`input`](/config/shared-options#input) على المستوى الأعلى أو `build.rolldownOptions.input`، فسيفحص Vite الـ entry points هذه بدلًا من ذلك.

وإذا لم يناسبك أي من الخيارين، فيمكنك تحديد entries مخصصة بهذا الخيار، بحيث تكون القيمة [نمط `tinyglobby`](https://superchupu.dev/tinyglobby/comparison) أو مصفوفة (array) من الأنماط (pattern) نسبةً إلى جذر مشروع Vite. وهذا يستبدل استنتاج الـ entries الافتراضي. وعند تحديد `optimizeDeps.entries` صراحةً، لا يُتجاهل افتراضيًا إلا المجلدان `node_modules` و`build.outDir`. وإذا احتجت إلى تجاهل مجلدات أخرى، فيمكنك إضافة نمط تجاهل ضمن قائمة الـ entries، يُعلَّم ببادئة `!`. ولا يُتجاهل `node_modules` في الأنماط التي تتضمن السلسلة النصية `node_modules` صراحةً.

## optimizeDeps.exclude <NonInheritBadge /> {#optimizedeps-exclude}

- **النوع:** `string[]`

الـ dependencies التي تُستثنى من الـ pre-bundling.

:::warning CommonJS
لا ينبغي استثناء الـ dependencies من نوع CommonJS من التحسين. فإذا استُثني dependency من نوع ESM من التحسين، وكان يعتمد على dependency متداخل (nested) من نوع CommonJS، فينبغي إضافة الـ dependency من نوع CommonJS إلى `optimizeDeps.include`. مثال:

```js twoslash
import { defineConfig } from 'vite'
// ---cut---
export default defineConfig({
  optimizeDeps: {
    include: ['esm-dep > cjs-dep'],
  },
})
```

:::

## optimizeDeps.include <NonInheritBadge /> {#optimizedeps-include}

- **النوع:** `string[]`

افتراضيًا لا يعمل Vite pre-bundle للـ linked packages الموجودة خارج `node_modules`. استخدم هذا الخيار لإجبار Vite على عمل pre-bundle لـ linked package.

**تجريبي:** إذا كنت تستخدم مكتبة تحتوي على كثير من الـ deep imports، فيمكنك أيضًا تحديد نمط (pattern) glob لاحق (trailing) لعمل pre-bundle لجميع الـ deep imports دفعة واحدة. وهذا يتجنب تكرار الـ pre-bundling كلما استُخدم deep import جديد. [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/15833). مثال:

```js twoslash
import { defineConfig } from 'vite'
// ---cut---
export default defineConfig({
  optimizeDeps: {
    include: ['my-lib/components/**/*.vue'],
  },
})
```

## optimizeDeps.rolldownOptions <NonInheritBadge /> {#optimizedeps-rolldownoptions}

- **النوع:** <code>Omit<<a href="https://rolldown.rs/reference/Interface.RolldownOptions">RolldownOptions</a>, 'input' | 'logLevel' | 'output'> & { output?: Omit<<a href="https://rolldown.rs/reference/#:~:text=Output%20Options">RolldownOutputOptions</a>, 'format' | 'sourcemap' | 'dir' | 'banner'> }</code>

الخيارات التي تُمرَّر إلى Rolldown أثناء فحص الـ dependencies وتحسينها.

استُبعدت بعض الخيارات لأن تغييرها لا يتوافق مع تحسين الـ dependencies في Vite.

- تُدمج `plugins` مع الـ dep plugin الخاص بـ Vite

## optimizeDeps.esbuildOptions <NonInheritBadge /> {#optimizedeps-esbuildoptions}

- **النوع:** <code>Omit<<a href="https://esbuild.github.io/api/#general-options">EsbuildBuildOptions</a>, 'bundle' | 'entryPoints' | 'external' | 'write' | 'watch' | 'outdir' | 'outfile' | 'outbase' | 'outExtension' | 'metafile'></code>
- **مهمل (deprecated)**

يحوّل Vite هذا الخيار داخليًا إلى `optimizeDeps.rolldownOptions`. استخدم `optimizeDeps.rolldownOptions` بدلًا منه.

## optimizeDeps.force <NonInheritBadge /> {#optimizedeps-force}

- **النوع:** `boolean`

اضبط القيمة على `true` لإجبار Vite على عمل pre-bundle للـ dependencies، مع تجاهل نتائج التحسين المخزَّنة سابقًا في الـ cache.

## optimizeDeps.noDiscovery <NonInheritBadge /> {#optimizedeps-nodiscovery}

- **النوع:** `boolean`
- **الافتراضي:** `false`

عند ضبط القيمة على `true` يُعطَّل الاكتشاف التلقائي للـ dependencies، ولا يُحسَّن إلا ما هو مذكور في `optimizeDeps.include`. ويجب أن تكون الـ dependencies التي لا تدعم إلا CJS مذكورة في `optimizeDeps.include` أثناء التطوير.

## optimizeDeps.holdUntilCrawlEnd <NonInheritBadge /> {#optimizedeps-holduntilcrawlend}

- **تجريبي:** [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/15834)
- **النوع:** `boolean`
- **الافتراضي:** `true`

عند تفعيل هذا الخيار، يحتجز Vite نتائج أول تحسين للـ dependencies إلى أن تُفحص جميع الـ static imports عند الـ cold start. وهذا يتجنب الحاجة إلى إعادة تحميل الصفحة كاملة عند اكتشاف dependencies جديدة تؤدي إلى توليد chunks مشتركة جديدة. وإذا كان الـ scanner يعثر على جميع الـ dependencies، إضافةً إلى ما حُدِّد صراحةً في `include`، فمن الأفضل تعطيل هذا الخيار ليعالج المتصفح مزيدًا من الطلبات (request) بالتوازي (parallel).

## optimizeDeps.disabled <NonInheritBadge /> {#optimizedeps-disabled}

- **مهمل (deprecated)**
- **تجريبي:** [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/13839)
- **النوع:** `boolean | 'build' | 'dev'`
- **الافتراضي:** `'build'`

هذا الخيار مهمل. فمنذ Vite 5.1 أُزيل الـ pre-bundling للـ dependencies أثناء البناء. وضبط `optimizeDeps.disabled` على `true` أو `'dev'` يعطّل أداة التحسين، أما ضبطه على `false` أو `'build'` فيُبقي أداة التحسين مفعّلة أثناء التطوير.

ولتعطيل أداة التحسين تعطيلًا كاملًا، استخدم `optimizeDeps.noDiscovery: true` لمنع الاكتشاف التلقائي للـ dependencies، واترك `optimizeDeps.include` غير معرَّف أو فارغًا.

:::warning
كان تحسين الـ dependencies وقت البناء (build time) ميزة **تجريبية**. وقد أزالت المشاريع التي جرّبت هذا الأسلوب أيضًا الـ plugin المسمّى `@rollup/plugin-commonjs` باستخدام `build.commonjsOptions: { include: [] }`. فإذا فعلت ذلك، فسيرشدك تحذير إلى إعادة تفعيله لدعم الـ packages التي تدعم CJS فقط أثناء الـ bundling.
:::

## optimizeDeps.needsInterop <NonInheritBadge /> {#optimizedeps-needsinterop}

- **تجريبي**
- **النوع:** `string[]`

يفرض ESM interop عند استيراد هذه الـ dependencies. يستطيع Vite اكتشاف حاجة الـ dependency إلى interop اكتشافًا صحيحًا، ولذلك لا يلزم هذا الخيار عادةً. لكن اختلاف تركيبات الـ dependencies قد يؤدي إلى أن يعمل Vite pre-bundle لبعضها بطريقة مختلفة. وإضافة هذه الـ packages إلى `needsInterop` قد تسرّع الـ cold start بتجنب إعادة تحميل الصفحة كاملة. وإذا انطبق ذلك على إحدى الـ dependencies فسيظهر لك تحذير يقترح إضافة اسم الـ package إلى هذه المصفوفة (array) في الإعدادات.
