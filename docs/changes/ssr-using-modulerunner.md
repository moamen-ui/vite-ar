# الـ SSR باستخدام `ModuleRunner` API {#ssr-using-modulerunner-api}

::: tip ملاحظاتكم
شاركنا ملاحظاتك في [نقاش ملاحظات الـ Environment API](https://github.com/vitejs/vite/discussions/16358)
:::

حلّ الاستيراد عبر [Module Runner](/guide/api-environment-runtimes#modulerunner) محل `server.ssrLoadModule`.

**نطاق التأثير:** `Vite Plugin Authors`

::: warning إهمال مستقبلي
أُضيف `ModuleRunner` أول مرة في `v6.0`. ويُخطَّط لإهمال `server.ssrLoadModule` في إصدار major قادم. لمعرفة مواضع استخدامك له، اضبط `future.removeSsrLoadModule` على `"warn"` في إعدادات Vite.
:::

## الدافع {#motivation}

لا يتيح `server.ssrLoadModule(url)` إلا استيراد الـ modules في البيئة `ssr`، ولا يستطيع تنفيذها إلا في العملية نفسها التي يعمل فيها Vite dev server. أما في التطبيقات ذات البيئات (environment) المخصصة، فترتبط كل بيئة بـ `ModuleRunner` قد يعمل في thread أو عملية منفصلة. ولاستيراد الـ modules صار لدينا الآن `moduleRunner.import(url)`.

## دليل الـ migration {#migration-guide}

اطّلع على [دليل الـ Environment API لأطر العمل](../guide/api-environment-frameworks.md).

لا حاجة إلى استدعاء `server.ssrFixStacktrace` و`server.ssrRewriteStacktrace` عند استخدام الـ Module Runner APIs. فسيجري تحديث الـ stack traces ما لم يُضبط `sourcemapInterceptor` على `false`.
