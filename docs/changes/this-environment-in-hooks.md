# استخدام `this.environment` في الـ hooks {#this-environment-in-hooks}

::: tip ملاحظاتكم
شاركنا ملاحظاتك في [نقاش ملاحظات الـ Environment API](https://github.com/vitejs/vite/discussions/16358)
:::

قبل Vite 6 كانت هناك بيئتان (environment) فقط: `client` و`ssr`. وكان وسيط (argument) واحد هو `options.ssr` في الـ hooks المسمّاة `resolveId` و`load` و`transform` يتيح لمطوري الـ plugins التمييز بين هاتين البيئتين عند معالجة الـ modules داخل الـ plugin hooks. أما في Vite 6 فيمكن لتطبيق Vite أن يعرّف أي عدد من البيئات المسمّاة بحسب الحاجة. ولذلك نقدّم `this.environment` في سياق الـ plugin للتعامل مع بيئة الـ module الحالي داخل الـ hooks.

**نطاق التأثير:** `Vite Plugin Authors`

::: warning إهمال مستقبلي
أُضيف `this.environment` في `v6.0`. ويُخطَّط لإهمال `options.ssr` في إصدار major قادم، وعندها سنبدأ بالتوصية بنقل الـ plugins إلى الـ API الجديد. لمعرفة مواضع استخدامك له، اضبط `future.removePluginHookSsrArgument` على `"warn"` في إعدادات Vite.
:::

## الدافع {#motivation}

لا يتيح `this.environment` لتنفيذ الـ plugin hook معرفة اسم البيئة (environment) الحالية فحسب، بل يمنحه أيضًا الوصول إلى خيارات إعدادات البيئة ومعلومات الـ module graph وخط تحويل الشيفرة (`environment.config` و`environment.moduleGraph` و`environment.transformRequest()`). ووجود نسخة (instance) البيئة في السياق يغني مطوري الـ plugins عن الاعتماد على الـ dev server كاملًا، وهو ما يُحفظ عادةً في الـ cache عند بدء التشغيل عبر الـ hook المسمّى `configureServer`.

## دليل الـ migration {#migration-guide}

لنقل plugin قائم بسرعة، استبدل الوسيط (argument) `options.ssr` بالتعبير `this.environment.config.consumer === 'server'` في الـ hooks المسمّاة `resolveId` و`load` و`transform`:

```ts
import { Plugin } from 'vite'

export function myPlugin(): Plugin {
  return {
    name: 'my-plugin',
    resolveId(id, importer, options) {
      const isSSR = options.ssr // [!code --]
      const isSSR = this.environment.config.consumer === 'server' // [!code ++]

      if (isSSR) {
        // SSR specific logic
      } else {
        // Client specific logic
      }
    },
  }
}
```

ولتنفيذ أكثر متانة على المدى البعيد، ينبغي أن يتعامل الـ plugin hook مع [بيئات (environment) متعددة](/guide/api-environment-plugins.html#accessing-the-current-environment-in-hooks) باستخدام خيارات دقيقة خاصة بكل بيئة بدلًا من الاعتماد على اسمها.
