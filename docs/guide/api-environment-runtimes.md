# الـ Environment API لبيئات التشغيل {#environment-api-for-runtimes}

:::info Release candidate
الـ Environment API في مرحلة الـ release candidate عمومًا. سنحافظ على استقرار الـ APIs بين إصدارات major لإتاحة الفرصة للمنظومة كي تجرّب عليها وتبني فوقها. لكن لاحظ أن [بعض الـ APIs المحددة](/changes/#considering) لا تزال تُعدّ تجريبية.

نخطط لجعل هذه الـ APIs الجديدة مستقرة، مع احتمال حدوث تغييرات كاسرة (breaking change)، في إصدار major مستقبلي، بعد أن يتاح للمشاريع downstream وقت لتجربة الميزات الجديدة والتحقق منها.

الموارد:

- [نقاش الملاحظات](https://github.com/vitejs/vite/discussions/16358) الذي نجمع فيه الملاحظات حول الـ APIs الجديدة.
- [الـ PR الخاص بالـ Environment API](https://github.com/vitejs/vite/pull/16471) حيث نُفّذت الـ APIs الجديدة وروجعت.

نرجو أن تشاركنا ملاحظاتك.
:::

هذه الصفحة موجهة لمقدمي بيئات التشغيل (runtime)، أي المؤلفين الذين يدمجون بيئة تشغيل JavaScript مع Vite. وبيئة التشغيل هنا هي محرك JavaScript الذي تُنفَّذ فيه الشيفرة المحوّلة، مثل Node.js أو المتصفح أو workerd من Cloudflare أو Worker thread. ويقدّم مقدّم بيئة التشغيل التكامل مع إحدى بيئات التشغيل هذه جاهزًا، فلا يضطر مؤلفو أطر العمل (framework) ولا المستخدمون النهائيون (أي المطورون الذين يبنون تطبيقًا) إلى إعداده بأنفسهم.

## الـ environment factories {#environment-factories}

الـ environment factories مخصصة ليطبّقها مقدمو بيئات التشغيل (runtime)، لا المستخدمون النهائيون. وتُرجع قيمة `EnvironmentOptions` للحالة الأكثر شيوعًا، وهي استخدام بيئة التشغيل المستهدفة في بيئات (environment) التطوير والبناء معًا. ويمكن أيضًا ضبط خيارات البيئة الافتراضية حتى لا يحتاج المستخدم إلى ذلك.

```ts
function createWorkerdEnvironment(
  userConfig: EnvironmentOptions,
): EnvironmentOptions {
  return mergeConfig(
    {
      resolve: {
        conditions: [/*...*/],
      },
      dev: {
        createEnvironment(name, config) {
          return createWorkerdDevEnvironment(name, config, {
            hot: true,
            transport: customHotChannel(),
          })
        },
      },
      build: {
        createEnvironment(name, config) {
          return createWorkerdBuildEnvironment(name, config)
        },
      },
    },
    userConfig,
  )
}
```

ثم يمكن كتابة ملف الإعدادات على النحو التالي:

```js
import { createWorkerdEnvironment } from 'vite-environment-workerd'

export default {
  environments: {
    ssr: createWorkerdEnvironment({
      build: {
        outDir: '/dist/ssr',
      },
    }),
    rsc: createWorkerdEnvironment({
      build: {
        outDir: '/dist/rsc',
      },
    }),
  },
}
```

ويمكن لأطر العمل (framework) استخدام بيئة تعمل على بيئة التشغيل workerd لتنفيذ الـ SSR باستخدام:

```js
const ssrEnvironment = server.environments.ssr
```

## إنشاء environment factory جديد {#creating-a-new-environment-factory}

يعرض الـ dev server في Vite بيئتين افتراضيًا: بيئة (environment) `client` وبيئة `ssr`. وبيئة `client` هي بيئة متصفح افتراضيًا، ويُنفَّذ الـ module runner فيها باستيراد الـ virtual module المسمّى `/@vite/client` في تطبيقات جهة العميل (client). أما بيئة الـ SSR فتعمل افتراضيًا في بيئة تشغيل (runtime) Node نفسها التي يعمل فيها خادم (server) Vite، وتتيح استخدام خوادم التطبيقات لعمل render للصفحات عند ورود الطلبات (request) أثناء التطوير بدعم HMR كامل.

تُسمّى الشيفرة المصدرية المحوّلة module، وتُحفظ العلاقات بين الـ modules المعالجة في كل بيئة داخل module graph. وتُرسل الشيفرة المحوّلة لهذه الـ modules إلى بيئات التشغيل المرتبطة بكل بيئة لتنفيذها. وعندما يُنفَّذ module في بيئة التشغيل، تُطلب الـ modules التي يستوردها، فتُشغَّل معالجة جزء من الـ module graph.

يتيح الـ Module Runner في Vite تشغيل أي شيفرة بعد معالجتها أولًا بالـ plugins الخاصة بـ Vite. ويختلف عن `server.ssrLoadModule` لأن تنفيذ الـ runner منفصل عن الخادم. وهذا يتيح لمؤلفي المكتبات وأطر العمل (framework) بناء طبقة الاتصال الخاصة بهم بين خادم Vite والـ runner. ويتواصل المتصفح مع بيئته المقابلة عبر الـ WebSocket الخاص بالخادم وعبر طلبات HTTP. أما الـ Module Runner في Node فيستطيع استدعاء الدوال (function) مباشرةً لمعالجة الـ modules لأنه يعمل في العملية نفسها. ويمكن لبيئات أخرى تشغيل الـ modules عبر الاتصال ببيئة تشغيل JavaScript مثل workerd أو Worker Thread كما يفعل Vitest.

```dot
digraph module_runner {
  rankdir=LR
  node [shape=box style="rounded,filled" fontname="Arial" fontsize=11 margin="0.2,0.1" fontcolor="${#3c3c43|#ffffff}" color="${#c2c2c4|#3c3f44}"]
  edge [color="${#67676c|#98989f}" fontname="Arial" fontsize=10 fontcolor="${#67676c|#98989f}"]
  bgcolor="transparent"
  compound=true

  subgraph cluster_server {
    label="Vite Dev Server (Node.js)" labeljust=l fontname="Arial" fontsize=12
    style="rounded,filled" fillcolor="${#f6f6f7|#1a1a1f}" color="${#c2c2c4|#3c3f44}"
    fontcolor="${#3c3c43|#ffffff}"

    subgraph cluster_env {
      label="DevEnvironment" labeljust=l fontname="Arial" fontsize=11
      style="rounded,filled" fillcolor="${#f2ecfc|#2c273e}" color="${#c2c2c4|#3c3f44}"
      fontcolor="${#3c3c43|#ffffff}"

      plugins [label="Plugin\nPipeline" fillcolor="${#e9eaff|#222541}"]
      mg [label="Module\nGraph" fillcolor="${#e9eaff|#222541}"]
      hot [label="HotChannel" fillcolor="${#fcf4dc|#38301a}"]

      plugins -> mg [dir=both]
      mg -> hot [style=invis]
    }
  }

  subgraph cluster_runtime {
    label="Target Runtime" labeljust=l fontname="Arial" fontsize=12
    style="rounded,filled" fillcolor="${#f0fdf4|#131b15}" color="${#c2c2c4|#3c3f44}"
    fontcolor="${#3c3c43|#ffffff}"

    subgraph cluster_runner {
      label="ModuleRunner" labeljust=l fontname="Arial" fontsize=11
      style="rounded,filled" fillcolor="${#def5ed|#15312d}" color="${#c2c2c4|#3c3f44}"
      fontcolor="${#3c3c43|#ffffff}"

      evaluator [label="Module\nEvaluator" fillcolor="${#def5ed|#15312d}"]
      transport [label="Transport" fillcolor="${#fcf4dc|#38301a}"]
    }
  }

  hot -> transport [label="HMR / Module\nfetch & invoke" dir=both style=bold color="${#6f42c1|#c8abfa}"]
}
```

من أهداف هذه الميزة توفير API قابل للتخصيص لمعالجة الشيفرة وتشغيلها. ويمكن للمستخدمين إنشاء environment factories جديدة باستخدام الـ primitives المعروضة.

```ts
import { DevEnvironment, HotChannel } from 'vite'

function createWorkerdDevEnvironment(
  name: string,
  config: ResolvedConfig,
  context: DevEnvironmentContext
) {
  const connection = /* ... */
  const transport: HotChannel = {
    on: (listener) => { connection.on('message', listener) },
    send: (data) => connection.send(data),
  }

  const workerdDevEnvironment = new DevEnvironment(name, config, {
    options: {
      resolve: { conditions: ['custom'] },
      ...context.options,
    },
    hot: true,
    transport,
  })
  return workerdDevEnvironment
}
```

افتراضيًا تُطبَّق قيود `server.fs` على الـ transports الخاصة بـ `HotChannel`، أي أنه لا يمكن تقديم إلا الملفات الموجودة داخل المجلدات المسموح بها. وإذا كان الـ transport الخاص بك غير معروض عبر الشبكة (مثلًا يتواصل عبر worker threads أو استدعاءات داخل العملية نفسها)، فيمكنك ضبط `skipFsCheck: true` في `HotChannel` لتجاوز هذه القيود.

توجد [عدة مستويات للتواصل مع `DevEnvironment`](/guide/api-environment-frameworks#devenvironment-communication-levels). ولتسهيل كتابة أطر العمل لشيفرة مستقلة عن بيئة التشغيل، نوصي بتطبيق أكثر مستويات التواصل مرونة ما أمكن.

## `ModuleRunner` {#modulerunner}

يُنشأ الـ module runner في بيئة التشغيل (runtime) المستهدفة. وتُستورد كل الـ APIs في القسم التالي من `vite/module-runner` ما لم يُذكر خلاف ذلك. وقد أُبقي الـ export entry point هذا خفيفًا قدر الإمكان، فلا يصدّر إلا الحد الأدنى اللازم لإنشاء module runners.

**توقيع النوع:**

```ts
export class ModuleRunner {
  constructor(
    public options: ModuleRunnerOptions,
    public evaluator: ModuleEvaluator = new ESModulesEvaluator(),
    private debug?: ModuleRunnerDebugger,
  ) {}
  /**
   * URL to execute.
   * Accepts file path, server path, or id relative to the root.
   */
  public async import<T = any>(url: string): Promise<T>
  /**
   * Clear all caches including HMR listeners.
   */
  public clearCache(): void
  /**
   * Clear all caches, remove all HMR listeners, reset sourcemap support.
   * This method doesn't stop the HMR connection.
   */
  public async close(): Promise<void>
  /**
   * Returns `true` if the runner has been closed by calling `close()`.
   */
  public isClosed(): boolean
}
```

يتولى الـ module evaluator في `ModuleRunner` تنفيذ الشيفرة. ويصدّر Vite `ESModulesEvaluator` دون إعداد، وهو يستخدم `new AsyncFunction` لتنفيذ الشيفرة. ويمكنك توفير تنفيذ خاص بك إذا كانت بيئة تشغيل JavaScript لديك لا تدعم تنفيذ الشيفرة غير الآمن (unsafe evaluation).

يوفّر الـ module runner الدالة `import`. وعندما يطلق خادم Vite حدث (event) HMR المسمّى `full-reload`، يُعاد تنفيذ كل الـ modules المتأثرة. لاحظ أن الـ Module Runner لا يحدّث كائن (object) `exports` عند حدوث ذلك (بل يستبدله)، لذا ستحتاج إلى استدعاء `import` مرة أخرى أو جلب الـ module من `evaluatedModules` من جديد إذا كنت تعتمد على أحدث كائن `exports`.

**مثال على الاستخدام:**

```js
import {
  ModuleRunner,
  ESModulesEvaluator,
  createNodeImportMeta,
} from 'vite/module-runner'
import { transport } from './rpc-implementation.js'

const moduleRunner = new ModuleRunner(
  {
    transport,
    createImportMeta: createNodeImportMeta, // if the module runner runs in Node.js
  },
  new ESModulesEvaluator(),
)

await moduleRunner.import('/src/entry-point.js')
```

## `ModuleRunnerOptions` {#modulerunneroptions}

```ts twoslash
import type { Debug } from '@type-challenges/utils'
import type {
  InterceptorOptions as InterceptorOptionsRaw,
  ModuleRunnerHmr as ModuleRunnerHmrRaw,
  EvaluatedModules,
} from 'vite/module-runner'

type InterceptorOptions = Debug<InterceptorOptionsRaw>
type ModuleRunnerHmr = Debug<ModuleRunnerHmrRaw>
/** see below */
type ModuleRunnerTransport = unknown

// ---cut---
interface ModuleRunnerOptions {
  /**
   * A set of methods to communicate with the server.
   */
  transport: ModuleRunnerTransport
  /**
   * Configure how source maps are resolved.
   * Prefers `node` if `process.setSourceMapsEnabled` is available.
   * Otherwise it will use `prepareStackTrace` by default which overrides
   * `Error.prepareStackTrace` method.
   * You can provide an object to configure how file contents and
   * source maps are resolved for files that were not processed by Vite.
   */
  sourcemapInterceptor?:
    | false
    | 'node'
    | 'prepareStackTrace'
    | InterceptorOptions
  /**
   * Disable HMR or configure HMR options.
   *
   * @default true
   */
  hmr?: boolean | ModuleRunnerHmr
  /**
   * Custom module cache. If not provided, it creates a separate module
   * cache for each module runner instance.
   */
  evaluatedModules?: EvaluatedModules
}
```

## `ModuleEvaluator` {#moduleevaluator}

**توقيع النوع:**

```ts twoslash
import type { Debug } from '@type-challenges/utils'
import type { ModuleRunnerContext as ModuleRunnerContextRaw } from 'vite/module-runner'

type ModuleRunnerContext = Debug<ModuleRunnerContextRaw>

// ---cut---
export interface ModuleEvaluator {
  /**
   * Number of prefixed lines in the transformed code.
   */
  startOffset?: number
  /**
   * Evaluate code that was transformed by Vite.
   * @param context Function context
   * @param code Transformed code
   * @param id ID that was used to fetch the module
   */
  runInlinedModule(
    context: ModuleRunnerContext,
    code: string,
    id: string,
  ): Promise<any>
  /**
   * evaluate externalized module.
   * @param file File URL to the external module
   */
  runExternalModule(file: string): Promise<any>
}
```

يصدّر Vite `ESModulesEvaluator` الذي ينفّذ هذه الواجهة (interface) افتراضيًا. وهو يستخدم `new AsyncFunction` لتنفيذ الشيفرة، فإذا كانت الشيفرة تحتوي على source map مضمّن (inline) فيجب أن تتضمن [إزاحة بمقدار سطرين](https://tc39.es/ecma262/#sec-createdynamicfunction) لمراعاة الأسطر الجديدة المضافة. ويحدث ذلك تلقائيًا في `ESModulesEvaluator`. أما الـ evaluators المخصصة فلا تضيف أسطرًا إضافية.

## `ModuleRunnerTransport` {#modulerunnertransport}

**توقيع النوع:**

```ts twoslash
import type { ModuleRunnerTransportHandlers } from 'vite/module-runner'
/** an object */
type HotPayload = unknown
// ---cut---
interface ModuleRunnerTransport {
  connect?(handlers: ModuleRunnerTransportHandlers): Promise<void> | void
  disconnect?(): Promise<void> | void
  send?(data: HotPayload): Promise<void> | void
  invoke?(data: HotPayload): Promise<{ result: any } | { error: any }>
  timeout?: number
}
```

كائن (object) transport يتواصل مع البيئة (environment) عبر RPC أو باستدعاء الدالة (function) مباشرةً. وعندما لا تُنفَّذ الدالة `invoke`، يلزم تنفيذ الدالتين `send` و`connect`، وسيبني Vite الدالة `invoke` داخليًا.

تحتاج إلى ربطه بنسخة (instance) `HotChannel` على الخادم (server)، كما في هذا المثال الذي يُنشأ فيه الـ module runner داخل worker thread:

::: code-group

```js [worker.js]
import { fileURLToPath } from 'node:url'
import { parentPort } from 'node:worker_threads'
import {
  ESModulesEvaluator,
  ModuleRunner,
  createNodeImportMeta,
} from 'vite/module-runner'

/** @type {import('vite/module-runner').ModuleRunnerTransport} */
const transport = {
  connect({ onMessage, onDisconnection }) {
    parentPort.on('message', onMessage)
    parentPort.on('close', onDisconnection)
  },
  send(data) {
    parentPort.postMessage(data)
  },
}

const runner = new ModuleRunner(
  {
    transport,
    createImportMeta: createNodeImportMeta,
  },
  new ESModulesEvaluator(),
)
```

```js [server.js]
import { BroadcastChannel } from 'node:worker_threads'
import { createServer, DevEnvironment } from 'vite'

function createWorkerEnvironment(name, config, context) {
  const worker = new Worker('./worker.js')
  const handlerToWorkerListener = new WeakMap()
  const client = {
    send(payload: HotPayload) {
      worker.postMessage(payload)
    },
  }

  const workerHotChannel = {
    // Worker threads post messages are not exposed over the network, skip server.fs checks
    skipFsCheck: true,
    send: (data) => worker.postMessage(data),
    on: (event, handler) => {
      // client is already connected
      if (event === 'vite:client:connect') return
      if (event === 'vite:client:disconnect') {
        const listener = () => {
          handler(undefined, client)
        }
        handlerToWorkerListener.set(handler, listener)
        worker.on('exit', listener)
        return
      }

      const listener = (value) => {
        if (value.type === 'custom' && value.event === event) {
          handler(value.data, client)
        }
      }
      handlerToWorkerListener.set(handler, listener)
      worker.on('message', listener)
    },
    off: (event, handler) => {
      if (event === 'vite:client:connect') return
      if (event === 'vite:client:disconnect') {
        const listener = handlerToWorkerListener.get(handler)
        if (listener) {
          worker.off('exit', listener)
          handlerToWorkerListener.delete(handler)
        }
        return
      }

      const listener = handlerToWorkerListener.get(handler)
      if (listener) {
        worker.off('message', listener)
        handlerToWorkerListener.delete(handler)
      }
    },
  }

  return new DevEnvironment(name, config, {
    transport: workerHotChannel,
  })
}

await createServer({
  environments: {
    worker: {
      dev: {
        createEnvironment: createWorkerEnvironment,
      },
    },
  },
})
```

:::

احرص على تنفيذ الحدثين `vite:client:connect` و`vite:client:disconnect` في الدالتين `on` و`off` عندما تكونان موجودتين. فيجب إصدار الحدث `vite:client:connect` عند إنشاء الاتصال، والحدث `vite:client:disconnect` عند إغلاقه. ويجب أن يحمل الكائن `HotChannelClient` الممرَّر إلى معالج (handler) الحدث (event) المرجع (reference) نفسه للاتصال نفسه.

ومثال آخر يستخدم طلب (request) HTTP للتواصل بين الـ runner والخادم:

```ts
import { ESModulesEvaluator, ModuleRunner } from 'vite/module-runner'

export const runner = new ModuleRunner(
  {
    transport: {
      async invoke(data) {
        const response = await fetch(`http://my-vite-server/invoke`, {
          method: 'POST',
          body: JSON.stringify(data),
        })
        return response.json()
      },
    },
    hmr: false, // disable HMR as HMR requires transport.connect
  },
  new ESModulesEvaluator(),
)

await runner.import('/entry.js')
```

وفي هذه الحالة يمكن استخدام الدالة `handleInvoke` في `NormalizedHotChannel`:

```ts
const customEnvironment = new DevEnvironment(name, config, context)

server.onRequest((request: Request) => {
  const url = new URL(request.url)
  if (url.pathname === '/invoke') {
    const payload = (await request.json()) as HotPayload
    const result = customEnvironment.hot.handleInvoke(payload)
    return new Response(JSON.stringify(result))
  }
  return Response.error()
})
```

لكن لاحظ أنه لدعم HMR تلزم الدالتان `send` و`connect`. وتُستدعى الدالة `send` عادةً عند إطلاق حدث مخصص (مثل `import.meta.hot.send("my-event")`).

وفي بيئة SSR تعمل في عملية Node.js نفسها التي يعمل فيها خادم Vite، يصدّر Vite الدالة `createServerHotChannel` على أنها `HotChannel` جاهز:

```js
import { createServerHotChannel, DevEnvironment } from 'vite'

new DevEnvironment(name, config, {
  hot: true,
  transport: createServerHotChannel(),
})
```
