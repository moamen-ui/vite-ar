# الـ Environment API {#environment-api}

:::info Release candidate
الـ Environment API في مرحلة الـ release candidate عمومًا. سنحافظ على استقرار الـ APIs بين إصدارات major لإتاحة الفرصة للمنظومة كي تجرّب عليها وتبني فوقها. لكن لاحظ أن [بعض الـ APIs المحددة](/changes/#considering) لا تزال تُعدّ تجريبية.

نخطط لجعل هذه الـ APIs الجديدة مستقرة، مع احتمال حدوث تغييرات كاسرة (breaking change)، في إصدار major مستقبلي، بعد أن يتاح للمشاريع downstream وقت لتجربة الميزات الجديدة والتحقق منها.

الموارد:

- [نقاش الملاحظات](https://github.com/vitejs/vite/discussions/16358) الذي نجمع فيه الملاحظات حول الـ APIs الجديدة.
- [الـ PR الخاص بالـ Environment API](https://github.com/vitejs/vite/pull/16471) حيث نُفّذت الـ APIs الجديدة وروجعت.

نرجو أن تشاركنا ملاحظاتك.
:::

## ترسيخ مفهوم البيئات {#formalizing-environments}

رسّخ Vite 6 مفهوم البيئات (environment). فحتى Vite 5 كانت هناك بيئتان ضمنيتان (`client`، واختياريًا `ssr`). ويتيح الـ Environment API الجديد للمستخدمين ولمؤلفي أطر العمل (framework) إنشاء ما يلزمهم من البيئات لتعكس طريقة عمل تطبيقاتهم في الإنتاج. وقد تطلبت هذه الإمكانية عمل refactoring داخلي كبير، لكن بُذل جهد كبير للحفاظ على التوافق مع الإصدارات السابقة. والهدف الأولي في Vite 6 هو نقل المنظومة إلى الإصدار major الجديد بأكبر قدر من السلاسة، مع تأجيل تبنّي الـ APIs إلى أن ينتقل عدد كافٍ من المستخدمين ويتحقق مؤلفو أطر العمل والـ plugins من سلامة التصميم الجديد.

## سدّ الفجوة بين البناء والتطوير {#closing-the-gap-between-build-and-dev}

في تطبيق SPA/MPA بسيط، لا تُعرض في الإعدادات أي APIs جديدة متعلقة بالبيئات (environment). فداخليًا يطبّق Vite الخيارات على بيئة `client`، لكن لا حاجة إلى معرفة هذا المفهوم عند ضبط Vite. ويُفترض أن تعمل هنا الإعدادات والسلوك المعروفان من Vite 5 بسلاسة.

وعند الانتقال إلى تطبيق نموذجي يعتمد على الـ server-side rendering (SSR)، سيكون لدينا بيئتان:

- `client`: يشغّل التطبيق في المتصفح.
- `ssr`: يشغّل التطبيق في node، أو في بيئات تشغيل (runtime) أخرى للخادم، ويعمل render للصفحات قبل إرسالها إلى المتصفح.

أثناء التطوير ينفّذ Vite شيفرة الخادم في عملية Node نفسها التي يعمل فيها الـ dev server، مما يقرّب كثيرًا من بيئة الإنتاج. لكن يمكن أيضًا أن تعمل الخوادم في بيئات تشغيل أخرى لـ JavaScript، مثل [workerd من Cloudflare](https://github.com/cloudflare/workerd) التي لها قيود مختلفة. وقد تعمل التطبيقات الحديثة كذلك في أكثر من بيئتين، مثل متصفح وخادم node وخادم edge. ولم يكن Vite 5 يسمح بتمثيل هذه البيئات تمثيلًا سليمًا.

يتيح Vite 6 للمستخدمين ضبط تطبيقاتهم أثناء البناء والتطوير بحيث تعكس كل بيئاتها. ففي التطوير يمكن الآن استخدام dev server واحد من Vite لتشغيل الشيفرة في عدة بيئات مختلفة في الوقت نفسه (concurrent). ولا يزال الـ dev server هو الذي يحوّل الشيفرة المصدرية للتطبيق. وفوق خادم HTTP المشترك والـ middlewares والإعدادات بعد الـ resolve وخط معالجة الـ plugins (pipeline)، أصبح لدى الـ dev server الآن مجموعة من بيئات التطوير المستقلة. وكل منها مضبوطة لتطابق بيئة الإنتاج بأكبر قدر ممكن، ومتصلة ببيئة تشغيل للتطوير تُنفَّذ فيها الشيفرة (ففي حالة workerd يمكن الآن تشغيل شيفرة الخادم محليًا في miniflare). وفي جهة العميل (client) يستورد المتصفح الشيفرة وينفّذها. أما في البيئات الأخرى فيجلب الـ module runner الشيفرة المحوّلة وينفّذها.

![بيئات Vite](../images/vite-environments.svg)

## إعدادات البيئات {#environments-configuration}

في تطبيق SPA/MPA ستبدو الإعدادات مشابهة لما كانت عليه في Vite 5. وتُستخدم هذه الخيارات داخليًا لضبط بيئة `client`.

```js
export default defineConfig({
  build: {
    sourcemap: false,
  },
  optimizeDeps: {
    include: ['lib'],
  },
})
```

وهذا مهم لأننا نريد أن يبقى Vite سهل المنال، وأن نتجنب عرض مفاهيم جديدة قبل الحاجة إليها.

وإذا كان التطبيق مكوّنًا من عدة بيئات (environment)، فيمكن ضبط هذه البيئات صراحةً بخيار الإعدادات `environments`.

```js
export default {
  build: {
    sourcemap: false,
  },
  optimizeDeps: {
    include: ['lib'],
  },
  environments: {
    server: {},
    edge: {
      resolve: {
        noExternal: true,
      },
    },
  },
}
```

ما لم يُذكر خلاف ذلك في التوثيق، ترث البيئة خيارات الإعدادات المضبوطة في المستوى الأعلى (فمثلًا سترث البيئتان الجديدتان `server` و`edge` الخيار `build.sourcemap: false`). وعدد قليل من خيارات المستوى الأعلى، مثل `optimizeDeps`، ينطبق على بيئة `client` فقط، لأنها لا تعمل جيدًا عند تطبيقها افتراضيًا على بيئات الخادم. وتحمل هذه الخيارات شارة <NonInheritBadge /> في [المرجع](/config/). ويمكن أيضًا ضبط بيئة `client` صراحةً عبر `environments.client`، لكننا نوصي بفعل ذلك بخيارات المستوى الأعلى حتى تبقى إعدادات بيئة `client` كما هي عند إضافة بيئات جديدة.

تعرض الواجهة (interface) `EnvironmentOptions` كل الخيارات الخاصة بكل بيئة. فهناك خيارات للبيئة تنطبق على البناء والتطوير معًا، مثل `resolve`. وهناك `DevEnvironmentOptions` و`BuildEnvironmentOptions` للخيارات الخاصة بالتطوير أو بالبناء (مثل `dev.warmup` أو `build.outDir`). وبعض الخيارات مثل `optimizeDeps` تنطبق على التطوير فقط، لكنها بقيت في المستوى الأعلى بدل أن تكون متداخلة (nested) في `dev` للتوافق مع الإصدارات السابقة.

```ts
interface EnvironmentOptions {
  define?: Record<string, any>
  resolve?: EnvironmentResolveOptions
  optimizeDeps: DepOptimizationOptions
  consumer?: 'client' | 'server'
  dev: DevOptions
  build: BuildOptions
}
```

تمتد الواجهة `UserConfig` من الواجهة `EnvironmentOptions`، مما يتيح ضبط بيئة `client` والقيم الافتراضية للبيئات الأخرى التي تُضبط عبر الخيار `environments`. وتوجد بيئة `client` وبيئة خادم باسم `ssr` دائمًا أثناء التطوير، وهذا يحافظ على التوافق مع `server.ssrLoadModule(url)` و`server.moduleGraph`. أما أثناء البناء فبيئة `client` موجودة دائمًا، بينما لا توجد بيئة `ssr` إلا إذا ضُبطت صراحةً (باستخدام `environments.ssr` أو `build.ssr` للتوافق مع الإصدارات السابقة). ولا يحتاج التطبيق إلى استخدام الاسم `ssr` لبيئة الـ SSR الخاصة به، فيمكنه تسميتها `server` مثلًا.

```ts
interface UserConfig extends EnvironmentOptions {
  environments: Record<string, EnvironmentOptions>
  // other options
}
```

لاحظ أن الخاصية `ssr` في المستوى الأعلى ستصبح مهملة (deprecated) عندما يستقر الـ Environment API. ويؤدي هذا الخيار الدور نفسه الذي يؤديه `environments`، لكن لبيئة `ssr` الافتراضية، ولا يسمح إلا بضبط مجموعة صغيرة من الخيارات.

## نسخ البيئات المخصصة {#custom-environment-instances}

تتوفر APIs منخفضة المستوى للإعدادات حتى يتمكن مقدمو بيئات التشغيل (runtime) من توفير بيئات (environment) بقيم افتراضية مناسبة لبيئات التشغيل الخاصة بهم. ويمكن لهذه البيئات أيضًا أن تنشئ عمليات أو threads أخرى لتشغيل الـ modules أثناء التطوير في بيئة تشغيل أقرب إلى بيئة الإنتاج.

فمثلًا يستخدم [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) الـ Environment API لتشغيل الشيفرة في بيئة تشغيل Cloudflare Workers (`workerd`) أثناء التطوير.

```js
import { customEnvironment } from 'vite-environment-provider'

export default {
  build: {
    outDir: '/dist/client',
  },
  environments: {
    ssr: customEnvironment({
      build: {
        outDir: '/dist/ssr',
      },
    }),
  },
}
```

## التوافق مع الإصدارات السابقة {#backward-compatibility}

لم يُهمَل الـ API الحالي لخادم Vite بعد، وهو متوافق مع Vite 5.

يُرجع `server.moduleGraph` عرضًا مختلطًا لـ module graphs الخاصة ببيئة (environment) `client` وبيئة `ssr`. وستُرجع كل الدوال (function) فيه عقد (node) module مختلطة متوافقة مع الإصدارات السابقة. ويُستخدم الأسلوب نفسه مع عقد الـ module الممرَّرة إلى `handleHotUpdate`.

لا نوصي بالتحول إلى الـ Environment API بعد. فنحن نستهدف أن تتبنى شريحة جيدة من المستخدمين Vite 6 أولًا حتى لا تضطر الـ plugins إلى صيانة إصدارين. اطّلع على قسم التغييرات الكاسرة المستقبلية لمعرفة ما سيُهمل مستقبلًا ومسار الترقية:

- [استخدام `this.environment` في الـ hooks](/changes/this-environment-in-hooks)
- [الـ plugin hook المسمّى `hotUpdate` للـ HMR](/changes/hotupdate-hook)
- [الانتقال إلى APIs لكل بيئة](/changes/per-environment-apis)
- [الـ SSR باستخدام `ModuleRunner` API](/changes/ssr-using-modulerunner)
- [مشاركة الـ plugins أثناء البناء](/changes/shared-plugins-during-build)

## المستخدمون المستهدفون {#target-users}

يقدّم هذا الدليل المفاهيم الأساسية حول البيئات (environment) للمستخدمين النهائيين.

يتوفر API أكثر اتساقًا لمؤلفي الـ plugins للتعامل مع إعدادات البيئة الحالية. وإذا كنت تبني فوق Vite، فإن صفحة [الـ Environment API للـ plugins](./api-environment-plugins.md) تصف الـ APIs الموسّعة للـ plugins المتاحة لدعم عدة بيئات مخصصة.

وقد تقرر أطر العمل (framework) عرض البيئات على مستويات مختلفة. وإذا كنت مؤلف إطار عمل، فتابع قراءة [الـ Environment API لأطر العمل](./api-environment-frameworks) للتعرف على الجانب البرمجي من الـ Environment API.

أما لمقدمي بيئات التشغيل (runtime)، فتشرح [الـ Environment API لبيئات التشغيل](./api-environment-runtimes.md) كيفية تقديم بيئات مخصصة تستهلكها أطر العمل والمستخدمون.
