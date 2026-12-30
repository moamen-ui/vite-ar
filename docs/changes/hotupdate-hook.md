# الـ plugin hook المسمّى `hotUpdate` للـ HMR {#hmr-hotupdate-plugin-hook}

::: tip ملاحظاتكم
شاركنا ملاحظاتك في [نقاش ملاحظات الـ Environment API](https://github.com/vitejs/vite/discussions/16358)
:::

نخطط لإهمال الـ plugin hook المسمّى `handleHotUpdate` لصالح [الـ hook المسمّى `hotUpdate`](/guide/api-environment-plugins#the-hotupdate-hook)، ليكون مدركًا للـ [Environment API](/guide/api-environment.md) ويعالج أحداث (event) المراقبة الإضافية `create` و`delete`.

**نطاق التأثير:** `Vite Plugin Authors`

::: warning إهمال مستقبلي
أُضيف `hotUpdate` أول مرة في `v6.0`. ويُخطَّط لإهمال `handleHotUpdate` في إصدار major قادم. لا ننصح بالتخلي عن `handleHotUpdate` الآن. وإذا أردت التجربة ومشاركتنا ملاحظاتك، فاضبط `future.removePluginHookHandleHotUpdate` على `"warn"` في إعدادات Vite.
:::

## الدافع {#motivation}

يتيح [الـ hook المسمّى `handleHotUpdate`](/guide/api-plugin.md#handlehotupdate) تنفيذ معالجة مخصصة لتحديثات الـ HMR، وتُمرَّر إليه قائمة بالـ modules المراد تحديثها داخل `HmrContext`.

```ts
interface HmrContext {
  file: string
  timestamp: number
  modules: Array<ModuleNode>
  read: () => string | Promise<string>
  server: ViteDevServer
}
```

يُستدعى هذا الـ hook مرة واحدة لكل البيئات (environment)، وتحمل الـ modules الممرّرة إليه معلومات مختلطة من بيئتَي client وSSR فقط. وعندما تنتقل أطر العمل (framework) إلى بيئات مخصصة، تظهر الحاجة إلى hook جديد يُستدعى لكل بيئة على حدة.

يعمل الـ hook الجديد `hotUpdate` بالطريقة نفسها التي يعمل بها `handleHotUpdate`، لكنه يُستدعى لكل بيئة ويستقبل نسخة (instance) جديدة من `HotUpdateOptions`:

```ts
interface HotUpdateOptions {
  type: 'create' | 'update' | 'delete'
  file: string
  timestamp: number
  modules: Array<EnvironmentModuleNode>
  read: () => string | Promise<string>
  server: ViteDevServer
}
```

ويمكن الوصول إلى بيئة التطوير الحالية عبر `this.environment` كما في بقية الـ plugin hooks. وستكون قائمة `modules` الآن مكوّنة من عقد (node) الـ modules في البيئة الحالية فقط. ويمكن لكل بيئة أن تحدد استراتيجية تحديث مختلفة.

كما يُستدعى هذا الـ hook الآن مع أحداث (event) المراقبة الإضافية، لا مع `'update'` وحدها. استخدم `type` للتمييز بينها.

## دليل الـ migration {#migration-guide}

صفِّ قائمة الـ modules المتأثرة وضيّقها لتصبح الـ HMR أدق.

```js
handleHotUpdate({ modules }) {
  return modules.filter(condition)
}

// Migrate to:

hotUpdate({ modules }) {
  return modules.filter(condition)
}
```

أرجِع مصفوفة (array) فارغة ونفّذ إعادة تحميل الصفحة كاملة:

```js
handleHotUpdate({ server, modules, timestamp }) {
  // Invalidate modules manually
  const invalidatedModules = new Set()
  for (const mod of modules) {
    server.moduleGraph.invalidateModule(
      mod,
      invalidatedModules,
      timestamp,
      true
    )
  }
  server.ws.send({ type: 'full-reload' })
  return []
}

// Migrate to:

hotUpdate({ modules, timestamp }) {
  // Invalidate modules manually
  const invalidatedModules = new Set()
  for (const mod of modules) {
    this.environment.moduleGraph.invalidateModule(
      mod,
      invalidatedModules,
      timestamp,
      true
    )
  }
  this.environment.hot.send({ type: 'full-reload' })
  return []
}
```

أرجِع مصفوفة فارغة ونفّذ معالجة HMR مخصصة بالكامل بإرسال أحداث (event) مخصصة إلى العميل (client):

```js
handleHotUpdate({ server }) {
  server.ws.send({
    type: 'custom',
    event: 'special-update',
    data: {}
  })
  return []
}

// Migrate to...

hotUpdate() {
  this.environment.hot.send({
    type: 'custom',
    event: 'special-update',
    data: {}
  })
  return []
}
```
