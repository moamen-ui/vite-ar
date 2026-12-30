# Arabic Vite docs: rules and terms

Simple, clear Modern Standard Arabic for developers: sentence by sentence, but not word for word. Nothing left out, nothing added. Speak to the reader as «استخدم»، «أنشئ»، «يمكنك». "We" of the Vite team in the blog stays «نحن» («يسعدنا أن نعلن…»): it is their text. The rule for terms is the same on all our Arabic docs sites (first [ngrx-ar](https://github.com/moamen-ui/ngrx-ar/blob/main/TERMS.md)); the lists below are those of Vite.

## The three kinds of words

**1. Technical terms stay in English**, with the Arabic article and no Arabic translation or brackets: «الـ plugin»، «كل chunk»، «من الـ modules»، «للـ dev server».

- Serving and HMR: dev server, preview server, HMR, Hot Module Replacement, hot update, HMR boundary, module, module graph, module runner, virtual module, middleware, middleware mode, proxy, WebSocket, transport, CORS, cookie, header (HTTP), endpoint, cold start, warmup, waterfall, round trip, native ESM, ES modules, ESM, CommonJS, CJS, UMD
- Building: bundle, bundler, bundling, unbundled, pre-bundling, pre-bundle, chunk, chunking, entry, entry point, tree-shaking, minify, minification, minifier, source map, polyfill, preset, transpile, transpilation, asset, manifest, target (`build.target`), code splitting, lazy loading, library mode, watcher, watch mode, lockfile, hash, tarball
- Imports: import, imports, export, exports, bare import, dynamic import, glob import, default import, named import, re-export, import map, alias, query (the `?raw` of an import), resolver, resolve, resolution, externalize, external, noExternal
- Plugins and tools: plugin, hook, preset, loader, linter, parser, transformer, codemod, CLI, API, IDE, CI, toolchain, monorepo, workspace, package, package manager, dependency, dependencies, peer dependency, linked package, worker, Web Worker, SharedWorker, playground, wrapper, helper, callback, promise, side effect, lazy, eager, cache, snapshot, nonce, devtools
- Rendering: SSR, SSG, SPA, MPA, RSC, server-side rendering, prerender, hydration, hydrate, component, JSX, DOM, Fast Refresh, frontend, backend, metaframework
- Releases: migration, major, minor, patch, beta, alpha, pre-release, changelog, issue, pull request, commit, fork, downstream

Plurals stay in English too: «الـ plugins»، «الـ chunks»، «عدة modules». Verbs around them are Arabic.

Used as a verb: «يعمل Vite bundle للشيفرة»، «يعمل pre-bundle للـ dependencies»، «يعمل resolve للـ import»، «يعمل externalize للـ dependency»، «يعمل minify للشيفرة»، «يعمل cache للـ module» or «يحفظه في الـ cache»، «يعمل hydrate للتطبيق»، «يعمل proxy للطلبات». For the English passive use the noun or name who does it: "dependencies are pre-bundled" «يعمل Vite pre-bundle للـ dependencies»، "the bundled code" «الشيفرة بعد الـ bundling»، "minified" «بعد الـ minification». Arabic verbs stay Arabic: import (verb) يستورد، export (verb) يصدّر، transform يحوّل، inject يحقن، serve يقدّم، load يحمّل، build يبني، reload يعيد التحميل، watch يراقب، emit يُصدر، generate يولّد، migrate ينتقل إلى، upgrade يرقّي، scaffold ينشئ هيكل المشروع.

The Arabic equivalents of these words stand only on the page «المصطلحات» (`guide/glossary`).

**2. General programming words are Arabic, with the English in brackets at the first use in each section** (a section is the text under one heading); after that Arabic alone in the same section. Every heading starts a new section, also `###` and `####`. Directly before a name in code («الدالة `defineConfig`»، «الخاصية `base`») the brackets may be left out; they then go on the next use without a name. No brackets in headings, table cells that repeat a word, or a word the page explains in the same sentence. The reader is to connect the word he knows with its Arabic: do not drop these brackets. In brackets stands the plain singular word, also after an Arabic plural: «الدوال (function)».

| English | Arabic |
|---|---|
| function; class; interface; type | دالة، دوال (function)؛ صنف، أصناف (class)؛ واجهة، واجهات (interface)؛ نوع، أنواع (type) |
| method | دالة الصنف (method): heavy, so avoid it: name the method in code («استدعِ `server.close`») or write الدالة. "HTTP method" is «طريقة HTTP (HTTP method)» |
| argument; parameter | وسيط، وسائط (argument)؛ معامل، معاملات (parameter) |
| object; property; attribute; array; key | كائن (object)؛ خاصية، خصائص (property)؛ سمة، سمات (attribute)؛ مصفوفة (array)؛ مفتاح (key) |
| variable; environment variable; constant; string; boolean | متغير (variable)؛ متغير البيئة (environment variable)؛ ثابت (constant)؛ سلسلة نصية (string)؛ قيمة منطقية (boolean) |
| event; listener; handler | حدث، أحداث (event)؛ مستمع (listener)؛ معالج (handler) |
| environment (of the Environment API); instance | بيئة، بيئات (environment)؛ نسخة، نسخ (instance) |
| runtime | بيئة التشغيل (runtime) for Node.js, workerd, the browser؛ وقت التشغيل (runtime) for the time |
| build time; compile time | وقت البناء (build time)؛ وقت التصريف (compile time) |
| framework; compiler; syntax; tag; directive | إطار العمل، أطر العمل (framework)؛ المصرّف (compiler)؛ الصياغة (syntax)؛ وسم (tag)؛ توجيه (directive) |
| state; element; node; parent, child | الحالة (state)؛ عنصر (element)؛ عقدة (node)؛ أب (parent)، ابن (child) |
| request; response; server; client | طلب (request)؛ استجابة (response)؛ الخادم (server)؛ العميل (client) |
| asynchronous; synchronous; parallel; concurrent | غير متزامن (asynchronous)؛ متزامن (synchronous)؛ بالتوازي (parallel)؛ في الوقت نفسه (concurrent) |
| breaking change; deprecated; experimental; legacy | تغيير كاسر (breaking change)؛ مهمل (deprecated)؛ تجريبي (experimental)؛ قديم (legacy) |
| static; dynamic; inline, inlined; nested; relative; absolute | ثابت (static)؛ ديناميكي (dynamic)؛ مضمّن (inline)؛ متداخل (nested)؛ نسبي (relative)؛ مطلق (absolute) |
| stylesheet; template (starter) | ملف الأنماط (stylesheet)؛ قالب (template) |
| suffix; prefix; pattern; placeholder; symlink | لاحقة (suffix)؛ بادئة (prefix)؛ نمط (pattern)؛ عنصر نائب (placeholder)؛ رابط رمزي (symlink) |
| fallback; default value; scope | بديل احتياطي (fallback)؛ القيمة الافتراضية؛ نطاق (scope) |
| type definitions; type checking; type inference | تعريفات الأنواع (type definitions)؛ فحص الأنواع (type checking)؛ استنتاج الأنواع (type inference) |
| overhead; bottleneck; trade-off; edge case | عبء إضافي (overhead)؛ عنق الزجاجة (bottleneck)؛ مقايضة (trade-off)؛ حالة نادرة (edge case) |
| vulnerability; escape hatch; opt in, opt out | ثغرة (vulnerability)؛ مخرج (escape hatch)؛ يفعّل صراحةً (opt in)، يستثني (opt out) |

**3. Ordinary words are Arabic without brackets:** application تطبيق، project مشروع، library مكتبة، file ملف، directory / folder مجلد، path مسار، root الجذر («جذر المشروع»)، code الشيفرة، source code الشيفرة المصدرية، option خيار، command أمر، command line سطر الأوامر، flag خيار، default الافتراضي، config, configuration الإعدادات، config file ملف الإعدادات، configure يضبط، example مثال، error خطأ، warning تحذير، performance الأداء، feature ميزة، version, release إصدار، browser متصفح، production / development الإنتاج / التطوير، the build البناء، build output ناتج البناء، user مستخدم، user interface واجهة المستخدم، page صفحة، link رابط، return يُرجع، throw يرمي، custom مخصص، support يدعم، debugging تصحيح الأخطاء، documentation التوثيق، deploy ينشر، terminal الطرفية، port المنفذ، host المضيف، network الشبكة، mode الوضع، ecosystem المنظومة، maintainer القائم على المشروع، contributor مساهم، community المجتمع، sponsor راعٍ، upstream project المشروع الأصلي، built-in مدمج، out of the box دون إعداد، under the hood داخليًا، first-class دعم كامل، low-level منخفض المستوى، high-level عالي المستوى، by design عن قصد.

A word in none of the lists: if developers normally say it in English, leave it in English.

Names stay English without «الـ»: Vite, Rolldown, Rollup, Oxc, esbuild, Lightning CSS, PostCSS, Sass, TypeScript, JavaScript, Node.js, Vitest, Vue, React, VoidZero, WebAssembly, Vite DevTools. Vite is masculine: «يوفّر Vite…». Names of APIs stay English with «الـ»: «الـ Environment API»، «الـ Plugin API»، «الـ HMR API»، «الـ JavaScript API»، «الـ ModuleRunner API».

## Fixed texts

| English | Arabic |
|---|---|
| ::: tip NOTE / Note / TIP; ::: warning; ::: info; ::: danger | ملاحظة / ملاحظة / نصيحة; a type without a title stays without one (the site adds it) |
| **Type:**; **Default:**; **Experimental:**; **Related:**; **Example:** | **النوع:**؛ **الافتراضي:**؛ **تجريبي:**؛ **ذو صلة:**؛ **مثال:** |
| **Kind:** `async, parallel`; **Scope:**; **Affect scope:** | **الطريقة:**؛ **النطاق:**؛ **نطاق التأثير:** |
| **See also:**; See … for more details; Feedback; Future Deprecation | **انظر أيضًا:**؛ لمزيد من التفاصيل، انظر …؛ ملاحظاتكم؛ إهمال مستقبلي |
| Release Candidate | الـ Environment API في مرحلة الـ release candidate, as the sentence needs; as a title: Release candidate |
| Experimental; Quick links; Getting Started; Overview; Motivation; Migration Guide; Acknowledgments; Changelog | تجريبي؛ روابط سريعة؛ البدء؛ نظرة عامة؛ الدافع؛ دليل الـ migration؛ شكر وتقدير؛ سجل التغييرات |
| CLI tables: Options, Usage | الخيارات، الاستخدام |
| _March 12, 2026_ | _12 مارس 2026_ (يناير، فبراير، مارس، أبريل، مايو، يونيو، يوليو، أغسطس، سبتمبر، أكتوبر، نوفمبر، ديسمبر) |
| author name "The Vite Team" | فريق Vite |
| Vite 8.0 is out!; Announcing Vite 8; Vite 8 Release Announcement; Vite 8 Announcement Cover Image | صدر Vite 8.0!؛ الإعلان عن Vite 8؛ إعلان إصدار Vite 8؛ صورة غلاف الإعلان عن Vite 8 |
| Watch an interactive lesson on Scrimba | شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية) |

### Titles of the pages (heading, menu and links that name the page)

| Page | Title |
|---|---|
| guide/index, philosophy, why, features | البدء؛ فلسفة المشروع؛ لماذا Vite؟؛ الميزات |
| guide/cli, using-plugins, dep-pre-bundling, assets | سطر الأوامر (CLI)؛ استخدام الـ plugins؛ الـ pre-bundling للـ dependencies؛ التعامل مع الـ assets الثابتة |
| guide/build, static-deploy, env-and-mode, ssr | البناء للإنتاج؛ نشر موقع ثابت؛ متغيرات البيئة والأوضاع؛ الـ SSR (Server-Side Rendering) |
| guide/backend-integration, troubleshooting, performance, migration | التكامل مع الـ backend؛ استكشاف الأخطاء وإصلاحها؛ الأداء؛ الـ migration من v7 |
| guide/api-plugin, api-hmr, api-javascript | الـ Plugin API؛ الـ HMR API؛ الـ JavaScript API |
| guide/api-environment, -instances, -plugins, -frameworks, -runtimes | الـ Environment API؛ استخدام نسخ البيئات؛ الـ Environment API للـ plugins؛ الـ Environment API لأطر العمل؛ الـ Environment API لبيئات التشغيل |
| config/index, shared-, server-, build-, preview-options | ضبط Vite؛ الخيارات المشتركة؛ خيارات الخادم؛ خيارات البناء؛ خيارات المعاينة |
| config/dep-optimization-, ssr-, worker-options | خيارات تحسين الـ dependencies؛ خيارات الـ SSR؛ خيارات الـ worker |
| changes/index, this-environment-in-hooks, hotupdate-hook | التغييرات الكاسرة؛ استخدام `this.environment` في الـ hooks؛ الـ plugin hook المسمّى `hotUpdate` للـ HMR |
| changes/per-environment-apis, ssr-using-modulerunner, shared-plugins-during-build | الانتقال إلى APIs لكل بيئة؛ الـ SSR باستخدام `ModuleRunner` API؛ مشاركة الـ plugins أثناء البناء |
| plugins/index, team, blog, releases, acknowledgements | الـ plugins؛ تعرّف على الفريق؛ أحدث ما في مدونة Vite؛ الإصدارات؛ شكر وتقدير |

## One wording on all pages

| English | Always |
|---|---|
| the hook / plugin / option … called X | «الـ hook المسمّى `transform`»؛ «الخيار `server.open`» |
| static assets | «الـ assets الثابتة (static)» |
| unbundled ESM, unbundled dev; full bundle mode | «ESM دون bundling»، «التطوير دون bundling» (not غير المجمّع)؛ وضع الـ full bundle |
| the native tooling, native speed; natively | أدوات native، سرعة native؛ «يدعمه المتصفح مباشرةً» |
| toolchain | «الـ toolchain» is masculine like every English term: «toolchain متكامل» |
| full reload, page reload | إعادة تحميل الصفحة كاملة؛ إعادة تحميل الصفحة |
| source files; served files | الملفات المصدرية؛ الملفات التي يقدّمها الخادم |
| build command | أمر البناء |
| base path, public base path | المسار الأساسي؛ المسار الأساسي العام |
| URL, HTML, CSS, JSON | «الـ URL»؛ «ملف HTML»؛ «ملف CSS» |
| conditional config, intellisense | إعدادات مشروطة؛ الإكمال التلقائي (IntelliSense) |
| extension of a browser, of React | «الـ extensions في المتصفح» (English, kind 1); of a file name: «امتداد الملف» |
| plugin pipeline, transform pipeline | «خط معالجة الـ plugins»، «خط التحويل»; (pipeline) in brackets at the first use in a section |
| technical preview | «نسخة تقنية تجريبية» |
| regression | «الـ regressions» (English, kind 1) |
| theme | «الـ theme» (English, kind 1; «سمة» is an HTML attribute) |
| (AI) coding agent | «الـ coding agent»، «الـ coding agents» (English, kind 1) |
| cold start, warm start | «الـ cold start»، «الـ warm start», no Arabic beside them |
| rebase, rebasing of URLs | «يعمل rebase للـ URLs»، «الـ rebasing» (English, kind 1) |
| bundled dev mode | «وضع الـ bundled dev»; the other name stays «وضع الـ full bundle» |
| Deprecations (heading) | «الميزات المهملة» |
| resolve a module, a path, options; resolved | «يعمل Vite resolve لـ…»، «بعد الـ resolve», never «يُحلّ», «المحلول» (a promise and DNS may keep «يُحلّ») |
| bottleneck, performance bottlenecks | «عنق الزجاجة»، «اختناقات الأداء» (the heading and links to it) |
| the Release Candidate box of the Environment API pages | the same Arabic on all five pages |
| stabilize an API; pin a version | «يصبح الـ API مستقرًا»؛ «يحدّد الإصدار بدقة» («تثبيت» is only "install") |
| people who are thanked | no guess of their gender: «على العمل في …», not «على عمله» |

## Writing

- Western digits. Arabic punctuation (، ؛ ؟). Prose quotes «…». Tanween before the alif: «تلقائيًا».
- «الـ» and the English word have a space between them: «الـ plugin»، «بالـ cache»، «للـ dev server»، «والـ chunks». Without an article: «لـ Vite»، «بـ Rolldown».
- English terms are masculine (الـ plugin يحوّل، الـ hook يُستدعى); their plurals take the feminine singular (الـ plugins تعمل، هذه الـ chunks). «دالة»، «خاصية»، «بيئة» and other Arabic words keep their own gender.
- No Arabic dual or ending on an English word: «اثنان من الـ plugins»، «الـ plugin الخاص بك».
- `API`: «الـ API»، «الـ APIs», never واجهة.
- A sentence, heading or list item should not begin with inline code or an English word when an Arabic word can come first: «يوفّر Vite…»، «الخيار `server.host`…». Headings that are only an option name (`## server.host`) stay as they are.
- No direction marks, no «تم + مصدر» chains (write the verb), no English comma after an Arabic word.

## Marks of the kit

- Exactly as in English: lines `⟦CODE 1⟧`, inline `code`, link targets, HTML and component tags with their attributes, `{{ … }}`, table shape, list items with their indentation and numbers, paragraphs, containers (`::: tip`, `:::details`) with the same colons.
- Translated: link texts, headings, table texts, the title after `::: tip`, and the attributes `alt`, `title`. `text="NRV"` stays.
- Front matter: every key stays; only the values of `title`, `description`, the author name "The Vite Team", and the `content` below `og:title`, `og:description` and `description` are Arabic. A value that holds a colon and a space, or begins with a quote, stands in "…".
- Do not write heading ids (`{#…}`): the kit adds the English ones, so links keep working.
- Code comments and texts inside code stay English.
- `python3 tools/translate.py check <page>` must be clean. Its `hint` lines show first uses in a section that may lack their brackets: look at each one, correct it when it is right; a wrong hint may stay. When the check reports a word that is right in that place, use another wording.
- Error messages quoted from a tool (`> Error: …` in troubleshooting) stay in English, without an Arabic text beside them.
