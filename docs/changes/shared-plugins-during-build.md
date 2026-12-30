# مشاركة الـ plugins أثناء البناء {#shared-plugins-during-build}

::: tip ملاحظاتكم
شاركنا ملاحظاتك في [نقاش ملاحظات الـ Environment API](https://github.com/vitejs/vite/discussions/16358)
:::

انظر [مشاركة الـ plugins أثناء البناء](/guide/api-environment-plugins.md#shared-plugins-during-build).

**نطاق التأثير:** `Vite Plugin Authors`

::: warning تغيير مستقبلي في القيمة الافتراضية
أُضيف `builder.sharedConfigBuild` أول مرة في `v6.0`. يمكنك تفعيله لتختبر كيف تعمل الـ plugins مع إعدادات مشتركة. ونتطلع إلى ملاحظاتكم حول تغيير القيمة الافتراضية في إصدار major قادم متى أصبحت منظومة الـ plugins جاهزة.
:::

## الدافع {#motivation}

مواءمة خطَّي معالجة الـ plugins (pipeline) في التطوير والبناء.

## دليل الـ migration {#migration-guide}

لتتمكن من مشاركة الـ plugins بين البيئات، يجب ربط حالة (state) الـ plugin بالبيئة (environment) الحالية. فالـ plugin بالصيغة التالية سيحسب عدد الـ modules المحوَّلة في جميع البيئات مجتمعةً.

```js
function CountTransformedModulesPlugin() {
  let transformedModules
  return {
    name: 'count-transformed-modules',
    buildStart() {
      transformedModules = 0
    },
    transform(id) {
      transformedModules++
    },
    buildEnd() {
      console.log(transformedModules)
    },
  }
}
```

أما إذا أردنا حساب عدد الـ modules المحوَّلة في كل بيئة على حدة، فعلينا الاحتفاظ بـ map:

```ts
function PerEnvironmentCountTransformedModulesPlugin() {
  const state = new Map<Environment, { count: number }>()
  return {
    name: 'count-transformed-modules',
    perEnvironmentStartEndDuringDev: true,
    buildStart() {
      state.set(this.environment, { count: 0 })
    },
    transform(id) {
      state.get(this.environment).count++
    },
    buildEnd() {
      console.log(this.environment.name, state.get(this.environment).count)
    },
  }
}
```

ولتبسيط هذا النمط (pattern)، يصدّر Vite الـ helper المسمّى `perEnvironmentState`:

```ts
function PerEnvironmentCountTransformedModulesPlugin() {
  const state = perEnvironmentState<{ count: number }>(() => ({ count: 0 }))
  return {
    name: 'count-transformed-modules',
    perEnvironmentStartEndDuringDev: true,
    buildStart() {
      state(this).count = 0
    },
    transform(id) {
      state(this).count++
    },
    buildEnd() {
      console.log(this.environment.name, state(this).count)
    },
  }
}
```
