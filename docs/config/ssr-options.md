# خيارات الـ SSR {#ssr-options}

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على التطوير والبناء معًا.

## ssr.external {#ssr-external}

- **النوع:** `string[] | true`
- **ذو صلة:** [الـ dependencies الخارجية في الـ SSR](/guide/ssr#ssr-externals)

يعمل externalize للـ dependencies المحدَّدة وللـ dependencies المتفرعة عنها في الـ SSR. وافتراضيًا تُعامَل جميع الـ dependencies بهذه الطريقة باستثناء الـ linked dependencies (من أجل الـ HMR). وإذا أردت أن يعمل Vite externalize للـ linked dependency، فمرّر اسمها إلى هذا الخيار.

وإذا كانت القيمة `true`، فسيعمل Vite externalize لجميع الـ dependencies، بما فيها الـ linked dependencies.

لاحظ أن الـ dependencies المذكورة صراحةً بالنوع `string[]` لها الأولوية دائمًا إذا كانت مذكورة أيضًا في `ssr.noExternal` بأي نوع (type).

## ssr.noExternal {#ssr-noexternal}

- **النوع:** `string | RegExp | (string | RegExp)[] | true`
- **ذو صلة:** [الـ dependencies الخارجية في الـ SSR](/guide/ssr#ssr-externals)

يمنع Vite من عمل externalize للـ dependencies المذكورة في الـ SSR، فيعمل لها bundle أثناء البناء. وافتراضيًا لا يعمل Vite externalize للـ linked dependencies وحدها (من أجل الـ HMR). وإذا أردت أن يعمل externalize للـ linked dependency، فمرّر اسمها إلى الخيار `ssr.external`.

وإذا كانت القيمة `true`، فلن يعمل Vite externalize لأي dependency. لكن الـ dependencies المذكورة صراحةً في `ssr.external` (باستخدام النوع `string[]`) قد تكون لها الأولوية فيعمل لها externalize رغم ذلك. وإذا ضُبط `ssr.target: 'node'` فسيعمل Vite externalize أيضًا للـ modules المدمجة في Node.js افتراضيًا.

لاحظ أنه إذا ضُبط `ssr.noExternal: true` و`ssr.external: true` معًا، فالأولوية لـ `ssr.noExternal`، ولن يعمل Vite externalize لأي dependency.

## ssr.target {#ssr-target}

- **النوع:** `'node' | 'webworker'`
- **الافتراضي:** `node`

الـ target الذي يُبنى له خادم (server) الـ SSR.

## ssr.resolve.conditions {#ssr-resolve-conditions}

- **النوع:** `string[]`
- **الافتراضي:** `['module', 'node', 'development|production']` (`defaultServerConditions`) (و`['module', 'browser', 'development|production']` (`defaultClientConditions`) عندما `ssr.target === 'webworker'`)
- **ذو صلة:** [شروط الـ resolve](./shared-options.md#resolve-conditions)

تُستخدم هذه الشروط (conditions) في خط معالجة الـ plugins (pipeline)، ولا تؤثر إلا في الـ dependencies التي لا يعمل لها Vite externalize أثناء بناء الـ SSR. أما للتأثير في الـ imports التي يعمل لها Vite externalize فاستخدم `ssr.resolve.externalConditions`.

## ssr.resolve.externalConditions {#ssr-resolve-externalconditions}

- **النوع:** `string[]`
- **الافتراضي:** `['node', 'module-sync']`

الشروط (conditions) المستخدمة أثناء الـ import في الـ SSR (بما في ذلك `ssrLoadModule`) للـ dependencies المباشرة التي يعمل لها Vite externalize (أي الـ external dependencies التي يستوردها Vite).

:::tip

عند استخدام هذا الخيار، تأكد من تشغيل Node مع [الخيار `--conditions`](https://nodejs.org/docs/latest/api/cli.html#-c-condition---conditionscondition) بالقيم نفسها في التطوير والبناء، حتى يكون السلوك متسقًا.

فمثلًا، عند ضبط `['node', 'custom']` يجب أن تشغّل `NODE_OPTIONS='--conditions custom' vite` في التطوير، وأن تشغّل `NODE_OPTIONS="--conditions custom" node ./dist/server.js` بعد البناء.

:::

## ssr.resolve.mainFields {#ssr-resolve-mainfields}

- **النوع:** `string[]`
- **الافتراضي:** `['module', 'jsnext:main', 'jsnext']`

قائمة بالحقول في `package.json` التي تُجرَّب عند عمل resolve لـ entry point الخاص بالـ package. لاحظ أن أولويتها أدنى من الـ conditional exports في الحقل `exports`: فإذا نجح Vite في عمل resolve لـ entry point من `exports`، فسيُتجاهل الحقل الرئيسي (main). ولا يؤثر هذا الإعداد إلا في الـ dependencies التي لا يعمل لها Vite externalize.
