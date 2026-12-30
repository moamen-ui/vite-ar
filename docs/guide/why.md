# لماذا Vite؟ {#why-vite}

مع نمو تطبيقات الويب حجمًا وتعقيدًا، واجهت الأدوات المستخدمة في بنائها صعوبة في مواكبتها. فقد عانى المطورون العاملون على المشاريع الكبيرة من بطء مؤلم في تشغيل الـ dev server، وتأخر في الـ hot updates، وطول في أوقات البناء للإنتاج. وحسّن كل جيل من أدوات البناء ما سبقه، لكن هذه المشكلات بقيت.

وقد أُنشئ Vite لمعالجتها. فبدلًا من تحسين الأساليب القائمة تدريجيًا، أعاد التفكير في الطريقة التي ينبغي أن تُقدَّم بها الشيفرة أثناء التطوير. ومنذ ذلك الحين تطوّر Vite عبر عدة إصدارات major، متكيفًا في كل مرة مع إمكانات جديدة في المنظومة: من الاستفادة من native ES modules في المتصفح، إلى اعتماد toolchain مبني بالكامل على Rust.

اليوم يشغّل Vite كثيرًا من أطر العمل (framework) والأدوات. وقد صُممت بنيته لتتطور مع منصة الويب بدلًا من الارتباط بأسلوب واحد، مما يجعله أساسًا يمكنك البناء عليه على المدى البعيد.

## الأصول {#the-origins}

عندما أُنشئ Vite أول مرة، كانت المتصفحات قد حصلت للتو على دعم واسع لـ [ES modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) (ESM)، وهي طريقة لتحميل ملفات JavaScript مباشرةً دون الحاجة إلى أداة تعمل bundle لها في ملف واحد أولًا. أما أدوات البناء التقليدية (التي تُسمّى غالبًا _bundlers_) فكانت تعالج تطبيقك كاملًا مسبقًا قبل أن يظهر أي شيء في المتصفح. وكلما كبر التطبيق طال انتظارك.

واتبع Vite نهجًا مختلفًا. فقد قسّم العمل إلى جزأين:

- **الـ dependencies** (مكتبات نادرًا ما تتغير) يعمل Vite [pre-bundle](./dep-pre-bundling.md) لها مرة واحدة باستخدام أدوات native سريعة، فتكون جاهزة فورًا.
- **الشيفرة المصدرية** (شيفرة تطبيقك التي تتغير باستمرار) تُقدَّم عند الطلب عبر native ESM. فلا يحمّل المتصفح إلا ما يحتاج إليه للصفحة الحالية، ويحوّل Vite كل ملف عند طلبه.

وهذا يعني أن تشغيل الـ dev server يكاد يكون فوريًا مهما كان حجم التطبيق. وعندما تعدّل ملفًا، يستخدم Vite الـ [Hot Module Replacement](./features.md#hot-module-replacement) (HMR) عبر native ESM لتحديث ذلك الـ module وحده في المتصفح، دون إعادة تحميل الصفحة كاملة ودون انتظار إعادة البناء.

<script setup>
import bundlerSvg from '../images/bundler.svg?raw'
import esmSvg from '../images/esm.svg?raw'
</script>
<svg-image :svg="bundlerSvg" />

_في الـ dev server القائم على الـ bundle، يعمل الـ dev server bundle للتطبيق كاملًا قبل أن يتمكن من تقديمه._

<svg-image :svg="esmSvg" />

_في الـ dev server المعتمد على ESM، تُقدَّم الـ modules عند الطلب بحسب ما يطلبه المتصفح._

لم يكن Vite أول أداة تستكشف هذا النهج. فقد كان [Snowpack](https://www.snowpack.dev/) رائدًا في التطوير دون bundling وألهم الـ pre-bundling للـ dependencies في Vite. وألهمت أداة [WMR](https://github.com/preactjs/wmr) من فريق Preact الـ plugin API الموحّد الذي يعمل في التطوير والبناء معًا. وأثّرت أداة [@web/dev-server](https://modern-web.dev/docs/dev-server/overview/) في بنية الخادم (server) في Vite 1.0. وقد بنى Vite على هذه الأفكار وواصل السير بها.

ورغم أن ESM دون bundling يعمل جيدًا أثناء التطوير، فإن تقديمه في الإنتاج ما زال غير فعّال بسبب الـ round trips الإضافية على الشبكة الناتجة عن الـ imports المتداخلة (nested). ولهذا [لا يزال الـ bundling ضروريًا](https://rolldown.rs/in-depth/why-bundlers) لبناء محسّن للإنتاج.

## النمو مع المنظومة {#growing-with-the-ecosystem}

مع نضج Vite، بدأت أطر العمل (framework) تتبناه طبقةَ بناء لها. فقد جعل [الـ plugin API](./api-plugin.md) الخاص بـ Vite، القائم على أعراف Rollup، التكامل طبيعيًا دون أن تضطر أطر العمل إلى الالتفاف حول أجزائه الداخلية. واختار [Nuxt](https://nuxt.com/) و[SvelteKit](https://svelte.dev/docs/kit) و[Astro](https://astro.build/) و[React Router](https://reactrouter.com/) و[Analog](https://analogjs.org/) و[SolidStart](https://start.solidjs.com/) وغيرها Vite أساسًا لها. وبنت عليه أدوات مثل [Vitest](https://vitest.dev/) و[Storybook](https://storybook.js.org/) أيضًا، فامتد أثر Vite إلى ما هو أبعد من الـ bundling للتطبيقات. وكذلك دمجت أطر الـ backend مثل [Laravel](https://laravel.com/docs/vite) و[Ruby on Rails](https://vite-ruby.netlify.app/) أداة Vite في خطوط المعالجة (pipeline) الخاصة بالـ assets في الـ frontend لديها.

ولم يكن هذا النمو في اتجاه واحد. فقد شكّلت المنظومة Vite بقدر ما شكّل Vite المنظومة. يدير فريق Vite المشروع [vite-ecosystem-ci](https://github.com/vitejs/vite-ecosystem-ci) الذي يختبر المشاريع الكبرى في المنظومة مقابل كل تغيير في Vite. فسلامة المنظومة ليست أمرًا ثانويًا، بل هي جزء من عملية الإصدار.

## الـ toolchain الموحّد {#a-unified-toolchain}

اعتمد Vite في الأصل داخليًا على أداتين منفصلتين: [esbuild](https://esbuild.github.io/) للتصريف السريع أثناء التطوير، و[Rollup](https://rollupjs.org/) للتحسين الشامل في البناء للإنتاج. وقد نجح هذا، لكن صيانة خطَّي معالجة (pipeline) أدخلت تباينات: اختلافًا في سلوك التحويل، وأنظمة منفصلة للـ plugins، وشيفرة ربط متزايدة للحفاظ على اتساقهما.

وقد بُني [Rolldown](https://rolldown.rs/) ليوحّد الاثنين في bundler واحد: مكتوب بلغة Rust لسرعة native، ومتوافق مع الـ plugin API نفسه الذي اعتمدت عليه المنظومة. ويستخدم [Oxc](https://oxc.rs/) للـ parsing والتحويل والـ minification. وهذا يمنح Vite toolchain متكاملًا من البداية إلى النهاية، تُصان فيه أداة البناء والـ bundler والمصرّف (compiler) معًا وتتطور كوحدة واحدة.

والنتيجة خط معالجة واحد متسق من التطوير إلى [الإنتاج](./build.md). وأُجري الـ migration بعناية: فقد صدرت أولًا [نسخة تقنية تجريبية](https://voidzero.dev/posts/announcing-rolldown-vite) ليتحقق المتبنّون الأوائل من التغيير، وكشف ecosystem CI مشكلات التوافق مبكرًا، وحافظت طبقة توافق على الإعدادات الحالية.

## إلى أين يتجه Vite {#where-vite-is-heading}

لا تزال بنية Vite تتطور. وتشكّل جهود عدة مستقبله:

- **وضع الـ full bundle**: كان ESM دون bundling هو المقايضة (trade-off) الصحيحة عندما أُنشئ Vite، لأنه لم تكن هناك أداة سريعة بما يكفي وتملك في الوقت نفسه إمكانات الـ HMR والـ plugins اللازمة لعمل bundle أثناء التطوير. أما Rolldown فيغيّر ذلك. ولأن قواعد الشيفرة الكبيرة جدًا قد تعاني من بطء تحميل الصفحات بسبب العدد الكبير من طلبات (request) الشبكة دون bundling، يستكشف الفريق وضعًا يعمل فيه الـ dev server bundle للشيفرة بصورة مماثلة للإنتاج، فيقلل العبء الإضافي (overhead) على الشبكة.

- **الـ Environment API**: بدلًا من اعتبار «client» و«SSR» الـ targets الوحيدة للبناء، يتيح [الـ Environment API](./api-environment-instances.md) لأطر العمل (framework) تعريف بيئات (environment) مخصصة (مثل edge runtimes وservice workers وغيرها من أهداف النشر)، لكل منها قواعدها الخاصة في resolve الـ modules وتنفيذها. ومع استمرار تنوّع أماكن تشغيل الشيفرة وكيفية تشغيلها، يتوسع نموذج Vite معه.

- **التطور مع JavaScript**: بفضل التعاون الوثيق بين Oxc وRolldown وVite، يمكن تبنّي ميزات اللغة والمعايير الجديدة بسرعة في الـ toolchain كاملًا، دون انتظار الـ dependencies في المشاريع الأصلية.

ليس هدف Vite أن يكون الأداة الأخيرة، بل أداة تواصل التطور مع منصة الويب ومع المطورين الذين يبنون عليها.
