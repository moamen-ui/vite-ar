---
title: ضبط Vite
---

# ضبط Vite {#configuring-vite}

عند تشغيل `vite` من سطر الأوامر، يحاول Vite تلقائيًا العثور على ملف إعدادات باسم `vite.config.js` داخل [جذر المشروع](/guide/#index-html-and-project-root) (وتُدعم أيضًا امتدادات JS وTS الأخرى).

أبسط ملف إعدادات يبدو هكذا:

```js [vite.config.js]
export default {
  // config options
}
```

لاحظ أنه لاستخدام صياغة (syntax) الـ ES modules في ملف الإعدادات، يجب أن يكون الملف مما يتعرّف عليه Node.js على أنه ESM، مثل `.mjs` أو `.js` مع `"type": "module"` في أقرب ملف `package.json`.

ويمكنك أيضًا تحديد ملف الإعدادات صراحةً بالخيار `--config` في سطر الأوامر (ويعمل Vite resolve للمسار نسبةً إلى `cwd`):

```bash
vite --config my-config.js
```

<ScrimbaLink href="https://scrimba.com/intro-to-vite-c03p6pbbdq/~05jg?via=vite" title="ضبط Vite">شاهد درسًا تفاعليًا على Scrimba (بالإنجليزية)</ScrimbaLink>

::: tip تحميل الإعدادات
افتراضيًا يستخدم Vite أداة [Rolldown](https://rolldown.rs/) لعمل bundle للإعدادات في ملف مؤقت ثم تحميله. وإذا كنت تعمل في بيئة تشغيل (runtime) تدعم TypeScript (مثل Node 22.18 أو أحدث)، أو كنت تكتب JavaScript عادية فقط، فيمكنك تحديد `--configLoader native` ليستخدم Vite بيئة التشغيل نفسها لتحميل ملف الإعدادات. ومن المخطط أن يصبح `configLoader: 'native'` هو الخيار الافتراضي في إصدار major قادم.
:::

## الإكمال التلقائي للإعدادات {#config-intellisense}

بما أن Vite يأتي مع تعريفات الأنواع (type definitions) الخاصة بـ TypeScript، يمكنك الاستفادة من الإكمال التلقائي (IntelliSense) في الـ IDE عبر تلميحات الأنواع (type hints) في JSDoc:

```js
/** @type {import('vite').UserConfig} */
export default {
  // ...
}
```

وبدلًا من ذلك، يمكنك استخدام الدالة (function) المساعدة `defineConfig` التي توفّر الإكمال التلقائي دون الحاجة إلى تعليقات JSDoc:

```js
import { defineConfig } from 'vite'

export default defineConfig({
  // ...
})
```

ويدعم Vite كذلك ملفات الإعدادات المكتوبة بـ TypeScript. يمكنك استخدام `vite.config.ts` مع الدالة المساعدة `defineConfig` المذكورة أعلاه، أو مع العامل `satisfies`:

```ts
import type { UserConfig } from 'vite'

export default {
  // ...
} satisfies UserConfig
```

## إعدادات مشروطة {#conditional-config}

إذا كانت الإعدادات تحتاج إلى تحديد بعض الخيارات بحسب الأمر (`serve` أو `build`)، أو الـ [وضع](/guide/env-and-mode#modes) المستخدم، أو ما إذا كان البناء بناء SSR (`isSsrBuild`)، أو كان الهدف معاينة ناتج البناء (`isPreview`)، فيمكنها تصدير دالة (function) بدلًا من كائن (object):

```js twoslash
import { defineConfig } from 'vite'
// ---cut---
export default defineConfig(({ command, mode, isSsrBuild, isPreview }) => {
  if (command === 'serve') {
    return {
      // dev specific config
    }
  } else {
    // command === 'build'
    return {
      // build specific config
    }
  }
})
```

من المهم أن تعرف أن قيمة `command` في الـ API الخاص بـ Vite تكون `serve` أثناء التطوير (في سطر الأوامر، الأمر [`vite`](/guide/cli#vite) و`vite dev` و`vite serve` هي aliases لأمر واحد)، وتكون `build` عند البناء للإنتاج ([`vite build`](/guide/cli#vite-build)).

أما `isSsrBuild` و`isPreview` فهما خياران اختياريان إضافيان للتمييز بين نوعَي الأمرين `build` و`serve` على التوالي. وقد لا تدعم بعض الأدوات التي تحمّل إعدادات Vite هذين الخيارين، فتمرّر `undefined` بدلًا منهما. لذلك يُنصح بالمقارنة الصريحة مع `true` و`false`.

## إعدادات غير متزامنة {#async-config}

إذا كانت الإعدادات تحتاج إلى استدعاء دوال غير متزامنة (asynchronous)، فيمكنها تصدير دالة async بدلًا من ذلك. ويمكن أيضًا تمرير هذه الدالة عبر `defineConfig` لتحسين الإكمال التلقائي:

```js twoslash
import { defineConfig } from 'vite'
// ---cut---
export default defineConfig(async ({ command, mode }) => {
  const data = await asyncFunction()
  return {
    // vite config
  }
})
```

## استخدام متغيرات البيئة في الإعدادات {#using-environment-variables-in-config}

متغيرات البيئة (environment variable) المتاحة أثناء تقييم الإعدادات نفسها هي فقط الموجودة أصلًا في بيئة العملية الحالية (`process.env`). ويؤجّل Vite عن قصد تحميل أي ملف `.env*` إلى ما _بعد_ أن يعمل resolve لإعدادات المستخدم، لأن مجموعة الملفات المطلوب تحميلها تعتمد على خيارات في الإعدادات مثل [`root`](/guide/#index-html-and-project-root) و[`envDir`](/config/shared-options.md#envdir)، وعلى الـ `mode` النهائي أيضًا.

وهذا يعني أن المتغيرات المعرّفة في `.env` و`.env.local` و`.env.[mode]` و`.env.[mode].local` **لا** تُحقن تلقائيًا في `process.env` أثناء تشغيل `vite.config.*`. لكنها _تُحمَّل_ تلقائيًا في مرحلة لاحقة وتُتاح لشيفرة التطبيق عبر `import.meta.env` (مع تصفية البادئة (prefix) `VITE_` الافتراضية) تمامًا كما هو موثّق في [متغيرات البيئة والأوضاع](/guide/env-and-mode.html). لذا إذا كنت تحتاج فقط إلى تمرير قيم من ملفات `.env*` إلى التطبيق، فلا حاجة إلى استدعاء أي شيء في الإعدادات.

أما إذا كان لا بد أن تؤثر القيم الموجودة في ملفات `.env*` في الإعدادات نفسها (مثل ضبط `server.port`، أو تفعيل بعض الـ plugins بشرط، أو حساب قيم `define`)، فيمكنك تحميلها يدويًا بالدالة (function) المساعدة المصدَّرة [`loadEnv`](/guide/api-javascript.html#loadenv).

```js twoslash
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the
  // `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '')
  return {
    define: {
      // Provide an explicit app-level constant derived from an env var.
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
    // Example: use an env var to set the dev server port conditionally.
    server: {
      port: env.APP_PORT ? Number(env.APP_PORT) : 5173,
    },
  }
})
```

## تصحيح أخطاء ملف الإعدادات في VS Code {#debugging-the-config-file-in-vs-code}

للحصول على تجربة تصحيح أخطاء أكثر موثوقية، استخدم محمّل الإعدادات native عند تشغيل Vite:

```bash
vite --configLoader native
```

ينفّذ المحمّل native ملف الإعدادات الأصلي مباشرةً، فترتبط نقاط التوقف (breakpoints) في ملف الإعدادات وفي الـ plugin hooks مثل `transform` بالشيفرة المصدرية الأصلية. ويتطلب بيئة تشغيل (runtime) تدعم الصياغة المستخدمة في ملف الإعدادات، مثل Node.js 22.18 أو أحدث لملفات TypeScript.

وعند استخدام `--configLoader bundle` (وهو الافتراضي حاليًا، مع أن المخطط أن يصبح `native` هو الافتراضي في إصدار major قادم)، يولّد Vite source map مضمّنًا (inline) ويكتب الإعدادات بعد الـ bundling في `node_modules/.vite-temp` قبل تحميلها. وإذا احتجت إلى استخدام محمّل الـ bundle، فأضف المجلد المؤقت إلى JavaScript Debug Terminal في `.vscode/settings.json`:

```json
{
  "debug.javascript.terminalOptions": {
    "resolveSourceMapLocations": [
      "${workspaceFolder}/**",
      "!**/node_modules/**",
      "**/node_modules/.vite-temp/**"
    ]
  }
}
```

يسري هذا الإعداد على JavaScript Debug Terminal فقط، ولا يؤثر في إعدادات التشغيل (launch configurations) التي تبدأ من عرض Run and Debug. ولدعم ذلك في عرض Run and Debug، أضف المجلد المؤقت في `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Vite",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["exec", "vite", "--configLoader", "bundle"],
      "console": "integratedTerminal",
      "sourceMaps": true,
      "resolveSourceMapLocations": [
        "${workspaceFolder}/**",
        "!**/node_modules/**",
        "**/node_modules/.vite-temp/**"
      ]
    }
  ]
}
```
