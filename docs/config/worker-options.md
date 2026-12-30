# خيارات الـ worker {#worker-options}

ما لم يُذكر خلاف ذلك، تُطبَّق الخيارات في هذا القسم على التطوير والبناء والمعاينة جميعًا.

## worker.format {#worker-format}

- **النوع:** `'es' | 'iife'`
- **الافتراضي:** `'iife'`

صيغة ناتج الـ worker bundle.

## worker.plugins {#worker-plugins}

- **النوع:** [`() => (Plugin | Plugin[])[]`](./shared-options#plugins)

الـ plugins التي تُطبَّق على الـ worker bundles. لاحظ أن [config.plugins](./shared-options#plugins) تنطبق على الـ workers أثناء التطوير فقط، أما في البناء فيجب ضبطها هنا.
يجب أن تُرجع الدالة (function) نسخًا (instances) جديدة من الـ plugins لأنها تُستخدم بالتوازي (parallel) في عمليات بناء الـ worker التي يجريها Rolldown. ولذلك يُتجاهل أي تعديل على خيارات `config.worker` داخل الـ hook المسمّى `config`.

## worker.rolldownOptions {#worker-rolldownoptions}

- **النوع:** [`RolldownOptions`](https://rolldown.rs/reference/)

خيارات Rolldown لبناء الـ worker bundle.

## worker.rollupOptions {#worker-rollupoptions}

- **النوع:** `RolldownOptions`
- **مهمل (deprecated)**

هذا الخيار اسم بديل للخيار `worker.rolldownOptions`. استخدم `worker.rolldownOptions` بدلًا منه.
