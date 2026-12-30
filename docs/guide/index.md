# البدء {#getting-started}

<audio id="vite-audio">
  <source src="/vite.mp3" type="audio/mpeg">
</audio>

## نظرة عامة {#overview}

Vite (كلمة فرنسية تعني «سريع»، وتُنطق `/viːt/`<button style="border:none;padding:3px;border-radius:4px;vertical-align:bottom" id="play-vite-audio" aria-label="استمع إلى النطق" onclick="document.getElementById('vite-audio').play();"><svg style="height:2em;width:2em"><use href="../images/voice.svg?no-inline#voice" /></svg></button>، مثل «veet») أداة بناء تهدف إلى توفير تجربة تطوير أسرع وأخف لمشاريع الويب الحديثة. وتتكوّن من جزأين رئيسيين:

- الـ dev server الذي يوفّر [تحسينات غنية للميزات](./features) فوق [native ES modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)، ومنها [Hot Module Replacement (HMR)](./features#hot-module-replacement) السريع للغاية.

- أمر بناء يعمل bundle لشيفرتك باستخدام [Rolldown](https://rolldown.rs)، وهو مضبوط مسبقًا لإنتاج assets ثابتة (static) محسّنة بدرجة عالية للإنتاج.

يتبنى Vite رأيًا محددًا في طريقة العمل ويأتي بقيم افتراضية معقولة دون إعداد. اقرأ عمّا هو ممكن في [دليل الميزات](./features). ويمكن دعم أطر العمل (framework) أو التكامل مع الأدوات الأخرى عبر [الـ plugins](./using-plugins). ويشرح [قسم الإعدادات](../config/) كيف تُكيّف Vite مع مشروعك عند الحاجة.

كما أن Vite قابل للتوسعة بدرجة كبيرة عبر [الـ Plugin API](./api-plugin) و[الـ JavaScript API](./api-javascript) مع دعم كامل للأنواع (type).

يمكنك معرفة المزيد عن الأسباب التي قام عليها المشروع في قسم [لماذا Vite؟](./why).

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq?via=vite" title="دورة Vite المجانية على Scrimba">تعلّم Vite عبر دروس تفاعلية على Scrimba</ScrimbaLink>

## دعم المتصفحات {#browser-support}

أثناء التطوير، يفترض Vite أن المتصفح المستخدم حديث. أي أن المتصفح يدعم معظم أحدث ميزات JavaScript وCSS. ولهذا يضبط Vite القيمة [`esnext` على أنها الـ target للتحويل](https://oxc.rs/docs/guide/usage/transformer/lowering.html#target). وهذا يمنع خفض الصياغة (syntax)، فيقدّم Vite الـ modules أقرب ما يمكن إلى الشيفرة المصدرية الأصلية. ويحقن Vite بعض شيفرة وقت التشغيل (runtime) لتشغيل الـ dev server. وتستخدم هذه الشيفرة ميزات مدرجة في [Baseline](https://web-platform-dx.github.io/baseline/) بحالة Newly Available وقت صدور كل إصدار major (بتاريخ 2026-01-01 لهذا الإصدار).

في عمليات البناء للإنتاج، يستهدف Vite افتراضيًا إصدارات المتصفحات التي تنطبق عليها حالة [Baseline](https://web-platform-dx.github.io/baseline/) Widely Available اعتبارًا من تاريخ يُحدَّد لكل إصدار major. وفي هذا الإصدار يوافق ذلك [إصدارات المتصفحات التي صدرت في منتصف 2023 تقريبًا](https://web-platform-dx.github.io/supported-browsers/?widelyAvailableOnDate=2026-01-01). ويمكن خفض الـ target عبر الإعدادات. وإضافةً إلى ذلك يمكن دعم المتصفحات القديمة عبر الـ plugin الرسمي [@vitejs/plugin-legacy](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy). لمزيد من التفاصيل، انظر قسم [البناء للإنتاج](./build).

## تجربة Vite عبر الإنترنت {#trying-vite-online}

يمكنك تجربة Vite عبر الإنترنت على [StackBlitz](https://vite.new/). فهو يشغّل إعدادات البناء المعتمدة على Vite مباشرةً داخل المتصفح، فيكاد يطابق الإعداد المحلي لكنه لا يتطلب تثبيت أي شيء على جهازك. ويمكنك الانتقال إلى `vite.new/{template}` لاختيار إطار العمل (framework) الذي تريده.

الـ presets المدعومة للقوالب (template) هي:

|             JavaScript              |                TypeScript                 |
| :---------------------------------: | :---------------------------------------: |
| [vanilla](https://vite.new/vanilla) | [vanilla-ts](https://vite.new/vanilla-ts) |
|     [vue](https://vite.new/vue)     |     [vue-ts](https://vite.new/vue-ts)     |
|   [react](https://vite.new/react)   |   [react-ts](https://vite.new/react-ts)   |
|  [preact](https://vite.new/preact)  |  [preact-ts](https://vite.new/preact-ts)  |
|     [lit](https://vite.new/lit)     |     [lit-ts](https://vite.new/lit-ts)     |
|  [svelte](https://vite.new/svelte)  |  [svelte-ts](https://vite.new/svelte-ts)  |
|   [solid](https://vite.new/solid)   |   [solid-ts](https://vite.new/solid-ts)   |
|    [qwik](https://vite.new/qwik)    |    [qwik-ts](https://vite.new/qwik-ts)    |

## إنشاء أول مشروع Vite {#scaffolding-your-first-vite-project}

::: code-group

```bash [npm]
$ npm create vite@latest
```

```bash [Yarn]
$ yarn create vite
```

```bash [pnpm]
$ pnpm create vite
```

```bash [Bun]
$ bun create vite
```

```bash [Deno]
$ deno init --npm vite
```

:::

ثم اتبع التعليمات التي تظهر لك!

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq/~0yhj?via=vite" title="إنشاء أول مشروع Vite">شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية)</ScrimbaLink>

::: tip ملاحظة بشأن التوافق
يتطلب Vite الإصدار 20.19+ أو 22.12+ من [Node.js](https://nodejs.org/en/). ومع ذلك تتطلب بعض القوالب (template) إصدارًا أحدث من Node.js كي تعمل، فرقّ إصدارك إذا حذّرك الـ package manager من ذلك.
:::

:::: details استخدام create vite مع خيارات سطر الأوامر

يمكنك أيضًا تحديد اسم المشروع والقالب الذي تريد استخدامه مباشرةً عبر خيارات إضافية في سطر الأوامر. فمثلًا، لإنشاء هيكل مشروع Vite + Vue، شغّل:

::: code-group

```bash [npm]
# npm 7+, extra double-dash is needed:
$ npm create vite@latest my-vue-app -- --template vue
```

```bash [Yarn]
$ yarn create vite my-vue-app --template vue
```

```bash [pnpm]
$ pnpm create vite my-vue-app --template vue
```

```bash [Bun]
$ bun create vite my-vue-app --template vue
```

```bash [Deno]
$ deno init --npm vite my-vue-app --template vue
```

:::

لمزيد من التفاصيل عن كل قالب مدعوم، انظر [create-vite](https://github.com/vitejs/vite/tree/main/packages/create-vite): `vanilla`، `vanilla-ts`، `vue`، `vue-ts`، `react`، `react-compiler`، `react-ts`، `react-compiler-ts`، `preact`، `preact-ts`، `lit`، `lit-ts`، `svelte`، `svelte-ts`، `solid`، `solid-ts`، `qwik`، `qwik-ts`.

يمكنك استخدام `.` اسمًا للمشروع لإنشاء هيكل المشروع في المجلد الحالي.

ولإنشاء مشروع دون أسئلة تفاعلية، استخدم الخيار `--no-interactive`.

::::

## قوالب المجتمع {#community-templates}

أداة create-vite تبدأ بها مشروعًا بسرعة من قالب (template) أساسي لأشهر أطر العمل (framework). وتصفّح Awesome Vite لتجد [قوالب يديرها المجتمع](https://github.com/vitejs/awesome-vite#templates) وتتضمن أدوات أخرى أو تستهدف أطر عمل مختلفة.

وإذا كان القالب على العنوان `https://github.com/user/project`، يمكنك تجربته عبر الإنترنت باستخدام `https://github.stackblitz.com/user/project` (بإضافة `.stackblitz` بعد `github` في الـ URL الخاص بالمشروع).

ويمكنك أيضًا استخدام أداة مثل [tiged](https://github.com/tiged/tiged) لإنشاء مشروعك من أحد هذه القوالب. وبافتراض أن المشروع على GitHub ويستخدم `main` فرعًا افتراضيًا، يمكنك إنشاء نسخة محلية بالأمر:

```bash
npx tiged user/project my-project
cd my-project

npm install
npm run dev
```

## التثبيت اليدوي {#manual-installation}

في مشروعك، يمكنك تثبيت الـ CLI المسمّى `vite` بالأمر:

::: code-group

```bash [npm]
$ npm install -D vite
```

```bash [Yarn]
$ yarn add -D vite
```

```bash [pnpm]
$ pnpm add -D vite
```

```bash [Bun]
$ bun add -D vite
```

```bash [Deno]
$ deno add -D npm:vite
```

:::

ثم أنشئ ملف `index.html` بهذا الشكل:

```html
<p>Hello Vite!</p>
```

بعد ذلك شغّل أمر الـ CLI المناسب في الطرفية:

::: code-group

```bash [npm]
$ npx vite
```

```bash [Yarn]
$ yarn vite
```

```bash [pnpm]
$ pnpm vite
```

```bash [Bun]
$ bunx vite
```

```bash [Deno]
$ deno run -A npm:vite
```

:::

سيُقدَّم ملف `index.html` على العنوان `http://localhost:5173`.

## الملف `index.html` وجذر المشروع {#index-html-and-project-root}

ربما لاحظت أن `index.html` في مشروع Vite يقع في صدارة المشروع بدلًا من أن يكون مخبّأً داخل `public`. وهذا عن قصد: فـ Vite أثناء التطوير خادم (server)، و`index.html` هو الـ entry point لتطبيقك.

يتعامل Vite مع `index.html` على أنه شيفرة مصدرية وجزء من الـ module graph. فهو يعمل resolve للوسم `<script type="module" src="...">` الذي يشير إلى شيفرة JavaScript المصدرية. وحتى الوسم `<script type="module">` المضمّن (inline) وملفات CSS المشار إليها عبر `<link href>` تستفيد من ميزات Vite الخاصة. وإضافةً إلى ذلك تُعدَّل الـ URLs داخل `index.html` تلقائيًا بحسب المسار الأساسي، فلا حاجة إلى عناصر نائبة (placeholder) خاصة مثل `%PUBLIC_URL%`.

وعلى غرار الخوادم الثابتة (static) لـ HTTP، يعتمد Vite مفهوم «المجلد الجذر» الذي تُقدَّم منه ملفاتك. وستجده مشارًا إليه بالصيغة `<root>` في بقية التوثيق. ويعمل Vite resolve للـ URLs المطلقة (absolute) في شيفرتك المصدرية بالاعتماد على جذر المشروع، فيمكنك كتابة الشيفرة كأنك تعمل مع خادم ملفات ثابتة عادي (لكنه أقوى بكثير!). كما يستطيع Vite التعامل مع الـ dependencies التي يشير مسارها بعد الـ resolve إلى مواقع خارج الجذر في نظام الملفات، مما يجعله صالحًا للاستخدام حتى في إعداد قائم على monorepo.

ويدعم Vite أيضًا [التطبيقات متعددة الصفحات](./build#multi-page-app) التي لها عدة entry points من نوع `.html`.

#### تحديد جذر بديل {#specifying-alternative-root}

يؤدي تشغيل `vite` إلى بدء الـ dev server مع اعتبار مجلد العمل الحالي هو الجذر. ويمكنك تحديد جذر بديل بالأمر `vite serve some/sub/dir`.
لاحظ أن Vite سيعمل resolve أيضًا لـ [ملف إعداداته (أي `vite.config.js`)](/config/#configuring-vite) داخل جذر المشروع، فعليك نقله إذا تغيّر الجذر.

## واجهة سطر الأوامر {#command-line-interface}

في المشروع الذي ثُبّت فيه Vite، يمكنك استخدام الملف التنفيذي `vite` في الـ npm scripts، أو تشغيله مباشرةً بالأمر `npx vite`. وهذه هي الـ npm scripts الافتراضية في مشروع Vite المُنشأ من قالب (template):

<!-- prettier-ignore -->
```json [package.json]
{
  "scripts": {
    "dev": "vite", // start dev server, aliases: `vite dev`, `vite serve`
    "build": "vite build", // build for production
    "preview": "vite preview" // locally preview production build
  }
}
```

يمكنك تحديد خيارات CLI إضافية مثل `--port` أو `--open`. وللاطلاع على القائمة الكاملة لخيارات CLI، شغّل `npx vite --help` في مشروعك.

لمزيد من المعلومات، انظر [سطر الأوامر (CLI)](./cli.md).

## استخدام الـ commits غير المنشورة {#using-unreleased-commits}

إذا لم تكن تستطيع انتظار إصدار جديد لتجربة أحدث الميزات، يمكنك تثبيت commit محدد من Vite عبر https://pkg.pr.new:

::: code-group

```bash [npm]
$ npm install -D https://pkg.pr.new/vite@SHA
```

```bash [Yarn]
$ yarn add -D https://pkg.pr.new/vite@SHA
```

```bash [pnpm]
$ pnpm add -D https://pkg.pr.new/vite@SHA
```

```bash [Bun]
$ bun add -D https://pkg.pr.new/vite@SHA
```

:::

استبدل `SHA` بأي من [قيم SHA للـ commits في Vite](https://github.com/vitejs/vite/commits/main/). ولاحظ أن الـ commits التي لا يتجاوز عمرها شهرًا واحدًا هي وحدها التي تعمل، لأن إصدارات الـ commits الأقدم تُحذف.

وبدلًا من ذلك، يمكنك أيضًا استنساخ [مستودع vite](https://github.com/vitejs/vite) إلى جهازك المحلي ثم بناءه وربطه بنفسك (يلزم [pnpm](https://pnpm.io/)):

```bash
git clone https://github.com/vitejs/vite.git
cd vite
pnpm install
cd packages/vite
pnpm run build
pnpm link # use your preferred package manager for this step
```

بعد ذلك انتقل إلى مشروعك المعتمد على Vite وشغّل `pnpm link vite` (أو أمر الـ package manager الذي استخدمته لربط `vite` على مستوى النظام). والآن أعد تشغيل الـ dev server لتجرّب أحدث ما وصل إليه المشروع!

لمعرفة المزيد عن كيفية إطلاق Vite لإصداراته ومتى يفعل ذلك، انظر توثيق [الإصدارات](../releases.md).

::: tip الـ dependencies التي تستخدم Vite
لاستبدال إصدار Vite الذي تستخدمه الـ dependencies بصورة غير مباشرة، استخدم [npm overrides](https://docs.npmjs.com/cli/v11/configuring-npm/package-json#overrides) أو [pnpm overrides](https://pnpm.io/settings#overrides).
:::

## المجتمع {#community}

إذا كانت لديك أسئلة أو احتجت إلى مساعدة، تواصل مع المجتمع على [Discord](https://chat.vite.dev) و[GitHub Discussions](https://github.com/vitejs/vite/discussions).
