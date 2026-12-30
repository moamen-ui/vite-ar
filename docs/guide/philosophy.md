# فلسفة المشروع {#project-philosophy}

## نواة خفيفة وقابلة للتوسعة {#lean-extendable-core}

يهدف Vite إلى دعم أكثر الأنماط شيوعًا في بناء تطبيقات الويب دون إعداد، مع الإبقاء على [نواة Vite](https://github.com/vitejs/vite) خفيفة وقابلة للصيانة على المدى البعيد. ونحن نعتقد أن أفضل طريقة لدعم حالات الاستخدام المتنوعة هي توفير primitives والـ APIs قوية يمكن للـ plugins أن تبني عليها، ونعمل بنشاط على توسيع النواة ليصبح Vite أكثر قابلية للتوسعة. ويقوم [نظام الـ plugins في Vite](./api-plugin.md) على مجموعة شاملة (superset) من الـ plugin API في Rollup، وهو ما يتيح لـ plugins مثل [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) ولكثير من [الـ plugins المصانة جيدًا](https://registry.vite.dev/plugins) أن تغطي احتياجاتك. ويحافظ [Rolldown](https://rolldown.rs/)، وهو الـ bundler في Vite، على توافقه مع واجهة (interface) الـ plugins في Rollup، ولذلك يمكن في الغالب استخدام الـ plugins نفسها في مشاريع Vite ومشاريع Rollup العادية.

## دفع الويب الحديث إلى الأمام {#pushing-the-modern-web}

يقدّم Vite ميزات تعبّر عن رؤية محددة (opinionated) وتدفع نحو كتابة شيفرة حديثة. فعلى سبيل المثال:

- لا يمكن كتابة الشيفرة المصدرية إلا بصيغة ESM، وأي dependencies لا تستخدم ESM يجب أن [يعمل Vite pre-bundle لها بصيغة ESM](./dep-pre-bundling) كي تعمل.
- يُشجَّع على كتابة Web Workers باستخدام [الصياغة (syntax) `new Worker`](./features#web-workers) اتباعًا للمعايير الحديثة.
- لا يمكن استخدام modules الخاصة بـ Node.js في المتصفح.

وعند إضافة ميزات جديدة تُتَّبع هذه الأنماط للحصول على API يصلح للمستقبل، وقد لا يكون متوافقًا دائمًا مع أدوات البناء الأخرى.

## نهج عملي في الأداء {#a-pragmatic-approach-to-performance}

يركّز Vite على الأداء منذ [نشأته](./why.md). فبنية الـ dev server فيه تتيح HMR يبقى سريعًا مهما كبرت المشاريع. ويعتمد Vite على أدوات native، ومنها [toolchain الخاص بـ Oxc](https://oxc.rs/) و[Rolldown](https://rolldown.rs/)، لتنفيذ المهام الثقيلة، لكنه يُبقي بقية الشيفرة بلغة JS لتحقيق التوازن بين السرعة والمرونة. وعند الحاجة، تستعين الـ plugins الخاصة بأطر العمل (framework) بـ [Babel](https://babeljs.io/) لتصريف شيفرة المستخدم. وبفضل توافق Rolldown مع الـ plugins الخاصة بـ Rollup، يستفيد Vite من منظومة واسعة من الـ plugins.

## بناء أطر العمل فوق Vite {#building-frameworks-on-top-of-vite}

يمكن للمستخدمين استخدام Vite مباشرةً، لكنه يتألق أكثر بوصفه أداة لإنشاء أطر العمل (framework). فنواة Vite لا ترتبط بإطار عمل معيّن، ومع ذلك توجد plugins متقنة لكل إطار عمل لواجهات المستخدم. ويتيح [الـ JS API](./api-javascript.md) فيه لمطوري أطر عمل التطبيقات الاستفادة من ميزات Vite لتقديم تجارب مصممة خصيصًا لمستخدميهم. ويتضمن Vite دعمًا لـ [primitives الخاصة بالـ SSR](./ssr.md)، وهي موجودة عادةً في الأدوات عالية المستوى لكنها أساسية لبناء أطر عمل الويب الحديثة. وتكمل الـ plugins الصورة بتوفير وسيلة للمشاركة بين أطر العمل. كما أن Vite مناسب جدًا عند استخدامه مع [أطر عمل الـ backend](./backend-integration.md) مثل [Ruby](https://vite-ruby.netlify.app/) و[Laravel](https://laravel.com/docs/vite).

## منظومة نشطة {#an-active-ecosystem}

يقوم تطور Vite على التعاون بين القائمين على أطر العمل (framework) والـ plugins، والمستخدمين، وفريق Vite. ونشجّع على المشاركة الفعّالة في تطوير نواة Vite متى اعتمد المشروع عليه. ونعمل بالتعاون الوثيق مع المشاريع الرئيسية في المنظومة لتقليل الـ regressions في كل إصدار، بمساعدة أدوات مثل [vite-ecosystem-ci](https://github.com/vitejs/vite-ecosystem-ci). وهو يتيح لنا تشغيل الـ CI للمشاريع الكبرى التي تستخدم Vite على pull requests مختارة، ويعطينا صورة واضحة عن كيفية تفاعل المنظومة مع أي إصدار. ونحرص على إصلاح الـ regressions قبل أن تصل إلى المستخدمين، وعلى تمكين المشاريع من التحديث إلى الإصدارات التالية بمجرد صدورها. وإذا كنت تعمل مع Vite، فندعوك إلى الانضمام إلى [Discord الخاص بـ Vite](https://chat.vite.dev) والمشاركة في المشروع أيضًا.
