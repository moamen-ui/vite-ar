# الانتقال إلى APIs لكل بيئة {#move-to-per-environment-apis}

::: tip ملاحظاتكم
شاركنا ملاحظاتك في [نقاش ملاحظات الـ Environment API](https://github.com/vitejs/vite/discussions/16358)
:::

نُقلت عدة APIs في `ViteDevServer` تتعلق بالـ module graph وتحويل الـ modules إلى نسخ (instance) `DevEnvironment`.

**نطاق التأثير:** `Vite Plugin Authors`

::: warning إهمال مستقبلي
أُضيفت نسخة `Environment` أول مرة في `v6.0`. ويُخطَّط لإهمال `server.moduleGraph` وغيره من الدوال (function) التي أصبحت الآن في البيئات (environment) في إصدار major قادم. لا ننصح بالتخلي عن الدوال الموجودة في الخادم الآن. ولمعرفة مواضع استخدامك لها، اضبط ما يلي في إعدادات Vite.

```ts
future: {
  removeServerModuleGraph: 'warn',
  removeServerReloadModule: 'warn',
  removeServerPluginContainer: 'warn',
  removeServerHot: 'warn',
  removeServerTransformRequest: 'warn',
  removeServerWarmupRequest: 'warn',
}
```

:::

## الدافع {#motivation}

في Vite v5 وما قبله، كان لـ Vite dev server الواحد بيئتان (environment) دائمًا (`client` و`ssr`). وكان `server.moduleGraph` يضم modules مختلطة من هاتين البيئتين. وكانت العقد (node) متصلة عبر القائمتين `clientImportedModules` و`ssrImportedModules` (مع الاحتفاظ بقائمة `importers` واحدة لكل عقدة). وكان الـ module المحوَّل يُمثَّل بـ `id` وقيمة منطقية (boolean) هي `ssr`، وكان لا بد من تمرير هذه القيمة إلى الـ APIs، مثل `server.moduleGraph.getModuleByUrl(url, ssr)` و`server.transformRequest(url, { ssr })`.

أما في Vite v6 فصار بالإمكان إنشاء أي عدد من البيئات المخصصة (`client` و`ssr` و`edge` وغيرها)، ولم تعد القيمة المنطقية `ssr` الواحدة كافية. وبدلًا من تغيير الـ APIs إلى صيغة مثل `server.transformRequest(url, { environment })`، نقلنا هذه الدوال (function) إلى نسخة البيئة نفسها، فصار استدعاؤها ممكنًا دون الحاجة إلى Vite dev server.

## دليل الـ migration {#migration-guide}

- `server.moduleGraph` -> [`environment.moduleGraph`](/guide/api-environment-instances#separate-module-graphs)
- `server.reloadModule(module)` -> `environment.reloadModule(module)`
- `server.pluginContainer` -> `environment.pluginContainer`
- `server.transformRequest(url, ssr)` -> `environment.transformRequest(url)`
- `server.warmupRequest(url, ssr)` -> `environment.warmupRequest(url)`
- `server.hot` -> `server.client.environment.hot`
