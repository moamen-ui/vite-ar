# استخدام نسخ البيئات {#using-environment-instances}

:::info Release candidate
الـ Environment API في مرحلة الـ release candidate عمومًا. سنحافظ على استقرار الـ APIs بين إصدارات major لإتاحة الفرصة للمنظومة كي تجرّب عليها وتبني فوقها. لكن لاحظ أن [بعض الـ APIs المحددة](/changes/#considering) لا تزال تُعدّ تجريبية.

نخطط لجعل هذه الـ APIs الجديدة مستقرة، مع احتمال حدوث تغييرات كاسرة (breaking change)، في إصدار major مستقبلي، بعد أن يتاح للمشاريع downstream وقت لتجربة الميزات الجديدة والتحقق منها.

الموارد:

- [نقاش الملاحظات](https://github.com/vitejs/vite/discussions/16358) الذي نجمع فيه الملاحظات حول الـ APIs الجديدة.
- [الـ PR الخاص بالـ Environment API](https://github.com/vitejs/vite/pull/16471) حيث نُفّذت الـ APIs الجديدة وروجعت.

نرجو أن تشاركنا ملاحظاتك.
:::

## الوصول إلى البيئات {#accessing-the-environments}

أثناء التطوير يمكن الوصول إلى البيئات (environment) المتاحة في الـ dev server عبر `server.environments`:

```js
// create the server, or get it from the configureServer hook
const server = await createServer(/* options */)

const clientEnvironment = server.environments.client
clientEnvironment.transformRequest(url)
console.log(server.environments.ssr.moduleGraph)
```

ويمكنك أيضًا الوصول إلى البيئة الحالية من داخل الـ plugins. لمزيد من التفاصيل، انظر [الـ Environment API للـ plugins](./api-environment-plugins.md#accessing-the-current-environment-in-hooks).

## الصنف `DevEnvironment` {#devenvironment-class}

أثناء التطوير، كل بيئة (environment) هي نسخة (instance) من الصنف (class) `DevEnvironment`:

```ts
class DevEnvironment {
  /**
   * Unique identifier for the environment in a Vite server.
   * By default Vite exposes 'client' and 'ssr' environments.
   */
  name: string
  /**
   * Communication channel to send and receive messages from the
   * associated module runner in the target runtime.
   */
  hot: NormalizedHotChannel
  /**
   * Graph of module nodes, with the imported relationship between
   * processed modules and the cached result of the processed code.
   */
  moduleGraph: EnvironmentModuleGraph
  /**
   * Resolved plugins for this environment, including the ones
   * created using the per-environment `create` hook
   */
  plugins: Plugin[]
  /**
   * Allows to resolve, load, and transform code through the
   * environment plugins pipeline
   */
  pluginContainer: EnvironmentPluginContainer
  /**
   * Resolved config options for this environment. Options at the server
   * global scope are taken as defaults for all environments, and can
   * be overridden (resolve conditions, external, optimizedDeps)
   */
  config: ResolvedConfig & ResolvedDevEnvironmentOptions

  constructor(
    name: string,
    config: ResolvedConfig,
    context: DevEnvironmentContext,
  )

  /**
   * Resolve the URL to an id, load it, and process the code using the
   * plugins pipeline. The module graph is also updated.
   */
  async transformRequest(url: string): Promise<TransformResult | null>

  /**
   * Register a request to be processed with low priority. This is useful
   * to avoid waterfalls. The Vite server has information about the
   * imported modules by other requests, so it can warmup the module graph
   * so the modules are already processed when they are requested.
   */
  async warmupRequest(url: string): Promise<void>

  /**
   * Register a resolved module ID as safe to load in this environment, even
   * outside server.fs.allow. server.fs.deny still applies.
   * Call from the plugin's transform hook when it adds a reference to the module.
   */
  addSafeModule(id: string): void

  /**
   * Called by the module runner to retrieve information about the specified
   * module. Internally calls `transformRequest` and wraps the result in the
   * format that the module runner understands.
   * This method is not meant to be called manually.
   */
  async fetchModule(
    id: string,
    importer?: string,
    options?: FetchFunctionOptions,
  ): Promise<FetchResult>
}
```

حيث `DevEnvironmentContext` هو:

```ts
interface DevEnvironmentContext {
  hot: boolean
  transport?: HotChannel | WebSocketServer
  options?: EnvironmentOptions
  remoteRunner?: {
    inlineSourceMap?: boolean
  }
  depsOptimizer?: DepsOptimizer
}
```

و`TransformResult` هو:

```ts
interface TransformResult {
  code: string
  map: SourceMap | { mappings: '' } | null
  etag?: string
  deps?: string[]
  dynamicDeps?: string[]
}
```

تتيح لك نسخة البيئة في خادم (server) Vite معالجة URL باستخدام `environment.transformRequest(url)`. وتستخدم هذه الدالة (function) خط معالجة الـ plugins (pipeline) لعمل resolve للـ `url` إلى `id` الخاص بالـ module، ثم تحمّله (بقراءة الملف من نظام الملفات أو عبر plugin ينفّذ virtual module)، ثم تحوّل الشيفرة. وأثناء تحويل الـ module تُسجَّل الـ imports وبقية البيانات الوصفية (metadata) في الـ module graph الخاص بالبيئة، بإنشاء عقدة (node) الـ module المقابلة أو تحديثها. وعند انتهاء المعالجة يُخزَّن ناتج التحويل في الـ module أيضًا.

:::info تسمية transformRequest
نستخدم `transformRequest(url)` و`warmupRequest(url)` في الإصدار الحالي من هذا المقترح ليسهل نقاشها وفهمها على المستخدمين المعتادين على الـ API الحالي في Vite. وقبل الإصدار يمكننا اغتنام الفرصة لمراجعة هذين الاسمين أيضًا. فمثلًا قد تُسمّى `environment.processModule(url)` أو `environment.loadModule(url)` اقتداءً بـ `context.load(id)` في Rollup ضمن الـ hooks الخاصة بالـ plugins. ونرى في الوقت الحالي أن الأفضل إبقاء الأسماء الحالية وتأجيل هذا النقاش.
:::

## فصل الـ module graphs {#separate-module-graphs}

لكل بيئة (environment) module graph معزول. وكل الـ module graphs لها التوقيع نفسه، ولذلك يمكن تنفيذ خوارزميات عامة تجوب الـ graph أو تستعلم عنه دون الاعتماد على البيئة. و`hotUpdate` مثال جيد على ذلك. فعندما يُعدَّل ملف، يُستخدم الـ module graph الخاص بكل بيئة لاكتشاف الـ modules المتأثرة وتنفيذ الـ HMR لكل بيئة على حدة.

::: info
كان في Vite v5 module graph مختلط للـ client والـ SSR. وعند أخذ عقدة (node) لم تُعالج بعد أو أُلغيت صلاحيتها، يتعذر معرفة هل تقابل بيئة الـ client أم الـ SSR أم كلتيهما. ولبعض خصائص (property) عقد الـ module بادئات (prefix)، مثل `clientImportedModules` و`ssrImportedModules` (و`importedModules` التي تُرجع الـ union بينهما). وتحتوي `importers` على كل الـ importers من بيئتي الـ client والـ SSR لكل عقدة module. ولعقدة الـ module أيضًا `transformResult` و`ssrTransformResult`. وتتيح طبقة توافق مع الإصدارات السابقة للمنظومة الانتقال من `server.moduleGraph` المهمل (deprecated).
:::

يُمثَّل كل module بنسخة من `EnvironmentModuleNode`. ويمكن تسجيل الـ modules في الـ graph قبل معالجتها (وتكون `transformResult` عندئذٍ `null`). كما تُحدَّث `importers` و`importedModules` بعد معالجة الـ module.

```ts
class EnvironmentModuleNode {
  environment: string

  url: string
  id: string | null = null
  file: string | null = null

  type: 'js' | 'css'

  importers = new Set<EnvironmentModuleNode>()
  importedModules = new Set<EnvironmentModuleNode>()
  importedBindings: Map<string, Set<string>> | null = null

  info?: ModuleInfo
  meta?: Record<string, any>
  transformResult: TransformResult | null = null

  acceptedHmrDeps = new Set<EnvironmentModuleNode>()
  acceptedHmrExports: Set<string> | null = null
  isSelfAccepting?: boolean
  lastHMRTimestamp = 0
  lastInvalidationTimestamp = 0
}
```

الخاصية `environment.moduleGraph` هي نسخة من `EnvironmentModuleGraph`:

```ts
export class EnvironmentModuleGraph {
  environment: string

  urlToModuleMap = new Map<string, EnvironmentModuleNode>()
  idToModuleMap = new Map<string, EnvironmentModuleNode>()
  etagToModuleMap = new Map<string, EnvironmentModuleNode>()
  fileToModulesMap = new Map<string, Set<EnvironmentModuleNode>>()

  constructor(
    environment: string,
    resolveId: (url: string) => Promise<PartialResolvedId | null>,
  )

  async getModuleByUrl(
    rawUrl: string,
  ): Promise<EnvironmentModuleNode | undefined>

  getModuleById(id: string): EnvironmentModuleNode | undefined

  getModulesByFile(file: string): Set<EnvironmentModuleNode> | undefined

  onFileChange(file: string): void

  onFileDelete(file: string): void

  invalidateModule(
    mod: EnvironmentModuleNode,
    seen: Set<EnvironmentModuleNode> = new Set(),
    timestamp: number = monotonicDateNow(),
    isHmr: boolean = false,
  ): void

  invalidateAll(): void

  async ensureEntryFromUrl(
    rawUrl: string,
    setIsSelfAccepting = true,
  ): Promise<EnvironmentModuleNode>

  createFileOnlyEntry(file: string): EnvironmentModuleNode

  async resolveUrl(url: string): Promise<ResolvedUrl>

  updateModuleTransformResult(
    mod: EnvironmentModuleNode,
    result: TransformResult | null,
  ): void

  getModuleByEtag(etag: string): EnvironmentModuleNode | undefined
}
```

## `FetchResult` {#fetchresult}

تُرجع الدالة `environment.fetchModule` نتيجة من النوع `FetchResult`، وهي مخصصة لأن يستهلكها الـ module runner. والنوع `FetchResult` هو union من `CachedFetchResult` و`ExternalFetchResult` و`ViteFetchResult`.

يشبه `CachedFetchResult` رمز حالة HTTP `304` (Not Modified).

```ts
export interface CachedFetchResult {
  /**
   * If the module is cached in the runner, this confirms
   * it was not invalidated on the server side.
   */
  cache: true
}
```

يوجّه `ExternalFetchResult` الـ module runner إلى استيراد الـ module باستخدام الدالة `runExternalModule` في [`ModuleEvaluator`](/guide/api-environment-runtimes#moduleevaluator). وفي هذه الحالة سيستخدم الـ module evaluator الافتراضي `import` native في بيئة التشغيل (runtime) بدل معالجة الملف عبر Vite.

```ts
export interface ExternalFetchResult {
  /**
   * The path to the externalized module starting with file://.
   * By default this will be imported via a dynamic "import"
   * instead of being transformed by Vite and loaded with the Vite runner.
   */
  externalize: string
  /**
   * Type of the module. Used to determine if the import statement is correct.
   * For example, if Vite needs to throw an error if a variable is not actually exported.
   */
  type: 'module' | 'commonjs' | 'builtin' | 'network'
}
```

يُرجع `ViteFetchResult` معلومات عن الـ module الحالي، بما فيها `code` المراد تنفيذه و`id` و`file` و`url` الخاصة بالـ module.

يوجّه الحقل `invalidate` الـ module runner إلى إلغاء صلاحية الـ module قبل تنفيذه مرة أخرى بدل تقديمه من الـ cache. وتكون قيمته عادةً `true` عندما يُشغَّل تحديث HMR.

```ts
export interface ViteFetchResult {
  /**
   * Code that will be evaluated by the Vite runner.
   * By default this will be wrapped in an async function.
   */
  code: string
  /**
   * File path of the module on disk.
   * This will be resolved as import.meta.url/filename.
   * Will be `null` for virtual modules.
   */
  file: string | null
  /**
   * Module ID in the server module graph.
   */
  id: string
  /**
   * Module URL used in the import.
   */
  url: string
  /**
   * Invalidate module on the client side.
   */
  invalidate: boolean
}
```
