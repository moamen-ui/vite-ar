# الـ JavaScript API {#javascript-api}

الـ APIs الخاصة بـ JavaScript في Vite مكتوبة بأنواع (type) كاملة، ويُنصح باستخدام TypeScript أو تفعيل فحص الأنواع (type checking) في ملفات JavaScript داخل VS Code للاستفادة من الإكمال التلقائي (IntelliSense) والتحقق من الشيفرة.

## `createServer` {#createserver}

**توقيع النوع:**

```ts
async function createServer(inlineConfig?: InlineConfig): Promise<ViteDevServer>
```

**مثال على الاستخدام:**

```ts twoslash
import { createServer } from 'vite'

const server = await createServer({
  // any valid user config options, plus `mode` and `configFile`
  configFile: false,
  root: import.meta.dirname,
  server: {
    port: 1337,
  },
})
await server.listen()

server.printUrls()
server.bindCLIShortcuts({ print: true })
```

::: tip ملاحظة
عند استخدام الدالتين `createServer` و`build` في عملية Node.js نفسها، تعتمد كلتاهما على `process.env.NODE_ENV` لتعملا بصورة صحيحة، وهو يعتمد بدوره على خيار الإعدادات `mode`. ولتفادي تعارض السلوك، اضبط `process.env.NODE_ENV` أو `mode` في كلتيهما على `development`. وإلا فيمكنك تشغيل كل واحدة منهما على حدة في child process.
:::

::: tip ملاحظة
عند استخدام [middleware mode](/config/server-options.html#server-middlewaremode) مع [إعدادات الـ proxy للـ WebSocket](/config/server-options.html#server-proxy)، يجب تمرير الخادم (server) الأب (parent) من نوع http في `middlewareMode` حتى يرتبط الـ proxy ارتباطًا صحيحًا.

<details>
<summary>مثال</summary>

```ts twoslash
import http from 'http'
import { createServer } from 'vite'

const parentServer = http.createServer() // or express, koa, etc.

const vite = await createServer({
  server: {
    // Enable middleware mode
    middlewareMode: {
      // Provide the parent http server for proxy WebSocket
      server: parentServer,
    },
    proxy: {
      '/ws': {
        target: 'ws://localhost:3000',
        // Proxying WebSocket
        ws: true,
      },
    },
  },
})

// @noErrors: 2339
parentServer.use(vite.middlewares)
```

</details>
:::

## `InlineConfig` {#inlineconfig}

تمدّد الواجهة (interface) `InlineConfig` الواجهة `UserConfig` بخصائص (property) إضافية:

- `configFile`: يحدد ملف الإعدادات المراد استخدامه. إن لم تضبطه، يحاول Vite العثور على ملف تلقائيًا في جذر المشروع. اضبطه على `false` لتعطيل هذا البحث التلقائي.

## `ResolvedConfig` {#resolvedconfig}

تحتوي الواجهة (interface) `ResolvedConfig` على كل خصائص `UserConfig` نفسها، إلا أن معظمها يكون بعد الـ resolve وليس `undefined`. وتحتوي أيضًا على أدوات مساعدة مثل:

- `config.assetsInclude`: دالة (function) تفحص ما إذا كان `id` يُعدّ asset.
- `config.logger`: كائن (object) السجل الداخلي في Vite.

## `ViteDevServer` {#vitedevserver}

```ts
interface ViteDevServer {
  /**
   * The resolved Vite config object.
   */
  config: ResolvedConfig
  /**
   * A connect app instance
   * - Can be used to attach custom middlewares to the dev server.
   * - Can also be used as the handler function of a custom http server
   *   or as a middleware in any connect-style Node.js frameworks.
   *
   * https://github.com/senchalabs/connect#use-middleware
   */
  middlewares: Connect.Server
  /**
   * Native Node http server instance.
   * Will be null in middleware mode.
   */
  httpServer: http.Server | null
  /**
   * Chokidar watcher instance. If `config.server.watch` is set to `null`,
   * it will not watch any files and calling `add` or `unwatch` will have no effect.
   * https://github.com/paulmillr/chokidar/tree/3.6.0#api
   */
  watcher: FSWatcher
  /**
   * WebSocket server with `send(payload)` method.
   */
  ws: WebSocketServer
  /**
   * Rollup plugin container that can run plugin hooks on a given file.
   */
  pluginContainer: PluginContainer
  /**
   * Module graph that tracks the import relationships, url to file mapping
   * and hmr state.
   */
  moduleGraph: ModuleGraph
  /**
   * The resolved urls Vite prints on the CLI (URL-encoded). Returns `null`
   * in middleware mode or if the server is not listening on any port.
   */
  resolvedUrls: ResolvedServerUrls | null
  /**
   * Programmatically resolve, load and transform a URL and get the result
   * without going through the http request pipeline.
   */
  transformRequest(
    url: string,
    options?: TransformOptions,
  ): Promise<TransformResult | null>
  /**
   * Apply Vite built-in HTML transforms and any plugin HTML transforms.
   */
  transformIndexHtml(
    url: string,
    html: string,
    originalUrl?: string,
  ): Promise<string>
  /**
   * Load a given URL as an instantiated module for SSR.
   */
  ssrLoadModule(
    url: string,
    options?: { fixStacktrace?: boolean },
  ): Promise<Record<string, any>>
  /**
   * Fix ssr error stacktrace.
   */
  ssrFixStacktrace(e: Error): void
  /**
   * Triggers HMR for a module in the module graph. You can use the `server.moduleGraph`
   * API to retrieve the module to be reloaded. If `hmr` is false, this is a no-op.
   */
  reloadModule(module: ModuleNode): Promise<void>
  /**
   * Start the server.
   */
  listen(port?: number, isRestart?: boolean): Promise<ViteDevServer>
  /**
   * Restart the server.
   *
   * @param forceOptimize - force the optimizer to re-bundle, same as --force cli flag
   */
  restart(forceOptimize?: boolean): Promise<void>
  /**
   * Stop the server.
   */
  close(): Promise<void>
  /**
   * Bind CLI shortcuts
   */
  bindCLIShortcuts(options?: BindCLIShortcutsOptions<ViteDevServer>): void
  /**
   * Calling `await server.waitForRequestsIdle(id)` will wait until all static imports
   * are processed. If called from a load or transform plugin hook, the id needs to be
   * passed as a parameter to avoid deadlocks. Calling this function after the first
   * static imports section of the module graph has been processed will resolve immediately.
   * @experimental
   */
  waitForRequestsIdle: (ignoredId?: string) => Promise<void>
}
```

:::info
صُممت `waitForRequestsIdle` لتكون مخرجًا (escape hatch) لتحسين تجربة المطور في الميزات التي لا يمكن تنفيذها وفق طبيعة الـ dev server في Vite القائمة على الطلب. ويمكن لأدوات مثل Tailwind استخدامها أثناء بدء التشغيل لتأجيل توليد أصناف (class) CSS الخاصة بالتطبيق إلى أن تُرى شيفرة التطبيق، فتتجنب وميض تغيّر الأنماط. وعند استخدام هذه الدالة (function) داخل الـ hooks الخاصة بـ load وtransform مع الخادم الافتراضي القائم على HTTP1، تُحجز واحدة من قنوات http الست إلى أن يعالج الخادم كل الـ static imports. ويستخدم محسّن الـ dependencies في Vite هذه الدالة حاليًا لتفادي إعادة تحميل الصفحة كاملة عند وجود dependencies ناقصة، إذ يؤجل تحميل الـ dependencies بعد الـ pre-bundling إلى أن تُجمع كل الـ dependencies المستوردة من المصادر ذات الـ static imports. وقد يعتمد Vite استراتيجية مختلفة في إصدار major مستقبلي، فيضبط `optimizeDeps.holdUntilCrawlEnd: false` افتراضيًا لتفادي تراجع الأداء في التطبيقات الكبيرة أثناء الـ cold start.
:::

## `build` {#build}

**توقيع النوع:**

```ts
async function build(
  inlineConfig?: InlineConfig,
): Promise<RolldownOutput | RolldownOutput[] | RolldownWatcher>
```

**مثال على الاستخدام:**

```ts twoslash
import path from 'node:path'
import { build } from 'vite'

await build({
  root: path.resolve(import.meta.dirname, './project'),
  base: '/foo/',
  build: {
    rolldownOptions: {
      // ...
    },
  },
})
```

## `preview` {#preview}

**توقيع النوع:**

```ts
async function preview(inlineConfig?: InlineConfig): Promise<PreviewServer>
```

**مثال على الاستخدام:**

```ts twoslash
import { preview } from 'vite'

const previewServer = await preview({
  // any valid user config options, plus `mode` and `configFile`
  preview: {
    port: 8080,
    open: true,
  },
})

previewServer.printUrls()
previewServer.bindCLIShortcuts({ print: true })
```

## `PreviewServer` {#previewserver}

```ts
interface PreviewServer {
  /**
   * The resolved vite config object
   */
  config: ResolvedConfig
  /**
   * A connect app instance.
   * - Can be used to attach custom middlewares to the preview server.
   * - Can also be used as the handler function of a custom http server
   *   or as a middleware in any connect-style Node.js frameworks
   *
   * https://github.com/senchalabs/connect#use-middleware
   */
  middlewares: Connect.Server
  /**
   * native Node http server instance
   */
  httpServer: http.Server
  /**
   * The resolved urls Vite prints on the CLI (URL-encoded). Returns `null`
   * if the server is not listening on any port.
   */
  resolvedUrls: ResolvedServerUrls | null
  /**
   * Print server urls
   */
  printUrls(): void
  /**
   * Bind CLI shortcuts
   */
  bindCLIShortcuts(options?: BindCLIShortcutsOptions<PreviewServer>): void
}
```

## `resolveConfig` {#resolveconfig}

**توقيع النوع:**

```ts
async function resolveConfig(
  inlineConfig: InlineConfig,
  command: 'build' | 'serve',
  defaultMode = 'development',
  defaultNodeEnv = 'development',
  isPreview = false,
): Promise<ResolvedConfig>
```

قيمة `command` هي `serve` في التطوير والمعاينة، و`build` عند البناء.

## `mergeConfig` {#mergeconfig}

**توقيع النوع:**

```ts
function mergeConfig(
  defaults: Record<string, any>,
  overrides: Record<string, any>,
  isRoot = true,
): Record<string, any>
```

تدمج هذه الدالة (function) ملفي إعدادات لـ Vite دمجًا عميقًا. ويمثّل `isRoot` المستوى داخل إعدادات Vite الذي يجري دمجه. فمثلًا، اضبطه على `false` إذا كنت تدمج خيارين من خيارات `build`.

لاحظ أن القيم `null` و`undefined` في `overrides` تُتخطى ولا تُدمج. وإذا احتجت إلى مسح قيمة من `defaults` صراحةً، فعدّل ناتج `mergeConfig` مباشرةً.

::: tip ملاحظة
تقبل `mergeConfig` الإعدادات على شكل كائن (object) فقط. وإذا كانت إعداداتك على شكل callback، فاستدعها أولًا قبل تمريرها إلى `mergeConfig`.

يمكنك استخدام الـ helper المسمّى `defineConfig` لدمج إعدادات على شكل callback مع إعدادات أخرى:

```ts twoslash
import {
  defineConfig,
  mergeConfig,
  type UserConfigFnObject,
  type UserConfig,
} from 'vite'
declare const configAsCallback: UserConfigFnObject
declare const configAsObject: UserConfig

// ---cut---
export default defineConfig((configEnv) =>
  mergeConfig(configAsCallback(configEnv), configAsObject),
)
```

:::

## `searchForWorkspaceRoot` {#searchforworkspaceroot}

**توقيع النوع:**

```ts
function searchForWorkspaceRoot(
  current: string,
  root = searchForPackageRoot(current),
): string
```

**ذو صلة:** [server.fs.allow](/config/server-options.md#server-fs-allow)

تبحث هذه الدالة (function) عن جذر الـ workspace المحتمل إذا تحققت الشروط التالية، وإلا فإنها ترجع إلى `root` كبديل احتياطي (fallback):

- أن يحتوي `package.json` على الحقل `workspaces`
- أن يحتوي المجلد على أحد الملفين التاليين
  - `lerna.json`
  - `pnpm-workspace.yaml`

## `loadEnv` {#loadenv}

**توقيع النوع:**

```ts
function loadEnv(
  mode: string,
  envDir: string,
  prefixes: string | string[] = 'VITE_',
): Record<string, string>
```

**ذو صلة:** [ملفات `.env`](./env-and-mode.md#env-files)

تحمّل ملفات `.env` الموجودة في `envDir` وتدمجها مع المتغيرات (variable) المطابقة الموجودة أصلًا في `process.env`. وافتراضيًا لا تُحمَّل إلا متغيرات البيئة (environment variable) التي تبدأ بالبادئة (prefix) `VITE_`، ما لم تغيّر `prefixes`.

## `normalizePath` {#normalizepath}

**توقيع النوع:**

```ts
function normalizePath(id: string): string
```

**ذو صلة:** [توحيد المسارات](./api-plugin.md#path-normalization)

توحّد صيغة المسار ليعمل بسلاسة بين الـ plugins الخاصة بـ Vite.

## `transformWithOxc` {#transformwithoxc}

**توقيع النوع:**

```ts
async function transformWithOxc(
  code: string,
  filename: string,
  options?: OxcTransformOptions,
  inMap?: object,
): Promise<Omit<OxcTransformResult, 'errors'> & { warnings: string[] }>
```

تحوّل شيفرة JavaScript أو TypeScript باستخدام [Oxc Transformer](https://oxc.rs/docs/guide/usage/transformer). وهي مفيدة للـ plugins التي تفضّل مطابقة تحويل Oxc Transformer الداخلي في Vite.

## `transformWithEsbuild` {#transformwithesbuild}

**توقيع النوع:**

```ts
async function transformWithEsbuild(
  code: string,
  filename: string,
  options?: EsbuildTransformOptions,
  inMap?: object,
): Promise<ESBuildTransformResult>
```

**مهمل:** استخدم `transformWithOxc` بدلًا منها.

تحوّل شيفرة JavaScript أو TypeScript باستخدام esbuild. وهي مفيدة للـ plugins التي تفضّل مطابقة تحويل esbuild الداخلي في Vite.

## `loadConfigFromFile` {#loadconfigfromfile}

**توقيع النوع:**

```ts
async function loadConfigFromFile(
  configEnv: ConfigEnv,
  configFile?: string,
  configRoot: string = process.cwd(),
  logLevel?: LogLevel,
  customLogger?: Logger,
): Promise<{
  path: string
  config: UserConfig
  dependencies: string[]
} | null>
```

تحمّل ملف إعدادات Vite يدويًا باستخدام Rolldown.

## `preprocessCSS` {#preprocesscss}

- **تجريبي:** [شاركنا ملاحظاتك](https://github.com/vitejs/vite/discussions/13815)

**توقيع النوع:**

```ts
async function preprocessCSS(
  code: string,
  filename: string,
  config: ResolvedConfig,
): Promise<PreprocessCSSResult>

interface PreprocessCSSResult {
  code: string
  map?: SourceMapInput
  modules?: Record<string, string>
  deps?: Set<string>
}
```

تعالج مسبقًا ملفات `.css` و`.scss` و`.sass` و`.less` و`.styl` و`.stylus` لتحوّلها إلى CSS عادي يمكن استخدامه في المتصفحات أو تحليله بأدوات أخرى. وكما في [الدعم المدمج لمعالجة CSS مسبقًا](/guide/features#css-pre-processors)، يجب تثبيت المعالج المسبق المقابل إذا استُخدم.

يُستنتج المعالج المسبق المستخدم من امتداد `filename`. وإذا انتهى `filename` بـ `.module.{ext}` فيُستنتج أنه [CSS module](https://github.com/css-modules/css-modules)، وتتضمن النتيجة التي تُرجعها الدالة كائنًا (object) باسم `modules` يربط أسماء الأصناف (class) الأصلية بالأسماء بعد التحويل.

لاحظ أن المعالجة المسبقة لا تعمل resolve للـ URLs داخل `url()` أو `image-set()`.

## `version` {#version}

**النوع:** `string`

الإصدار الحالي من Vite على شكل سلسلة نصية (string)، مثل `"8.0.0"`.

## `rolldownVersion` {#rolldownversion}

**النوع:** `string`

إصدار Rolldown الذي يستخدمه Vite على شكل سلسلة نصية (string)، مثل `"1.0.0"`. وهي إعادة تصدير (re-export) لـ [`VERSION`](https://rolldown.rs/reference/Variable.VERSION) من `rolldown`.

## `esbuildVersion` {#esbuildversion}

**النوع:** `string`

محفوظة للتوافق مع الإصدارات السابقة فقط.

## `rollupVersion` {#rollupversion}

**النوع:** `string`

محفوظة للتوافق مع الإصدارات السابقة فقط.
