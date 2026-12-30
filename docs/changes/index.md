# التغييرات الكاسرة {#breaking-changes}

قائمة بالتغييرات الكاسرة (breaking change) في Vite، وتشمل إهمال (deprecation) بعض الـ APIs وإزالتها وتغييرها. يمكن تفعيل معظم التغييرات أدناه صراحةً (opt in) عبر [الخيار `future`](/config/shared-options.html#future) في إعدادات Vite.

## المخطط لها {#planned}

هذه التغييرات مخطط لها للإصدار major القادم من Vite. وستدلّك تحذيرات الإهمال أو الاستخدام على ما ينبغي فعله حيثما أمكن، ونتواصل مع مطوري أطر العمل (framework) والـ plugins والمستخدمين لتطبيق هذه التغييرات.

- [استخدام `this.environment` في الـ hooks](/changes/this-environment-in-hooks)
- [الـ plugin hook المسمّى `hotUpdate` للـ HMR](/changes/hotupdate-hook)
- [الـ SSR باستخدام `ModuleRunner` API](/changes/ssr-using-modulerunner)

## قيد الدراسة {#considering}

هذه التغييرات قيد الدراسة، وهي في الغالب APIs تجريبية (experimental) تهدف إلى تحسين أنماط الاستخدام الحالية. ولأن القائمة هنا لا تضم كل التغييرات، يمكنك الاطلاع على القائمة الكاملة في [وسم experimental في GitHub Discussions الخاصة بـ Vite](https://github.com/vitejs/vite/discussions/categories/feedback?discussions_q=label%3Aexperimental+category%3AFeedback).

لا ننصح بالانتقال إلى هذه الـ APIs بعد، فهي مضمّنة في Vite لمساعدتنا على جمع الملاحظات. اطّلع على هذه المقترحات وأخبرنا كيف تعمل في حالة استخدامك عبر GitHub Discussion المرتبط بكل منها.

- [الانتقال إلى APIs لكل بيئة](/changes/per-environment-apis)
- [مشاركة الـ plugins أثناء البناء](/changes/shared-plugins-during-build)

## السابقة {#past}

التغييرات أدناه نُفّذت أو جرى التراجع عنها، ولم تعد ذات صلة بالإصدار major الحالي.

- _لا توجد تغييرات سابقة حتى الآن_
