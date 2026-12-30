<div dir="rtl">

# Vite بالعربية

ترجمة عربية **غير رسمية** لتوثيق Vite المنشور على [vite.dev](https://vite.dev/).

**الموقع:** https://moamen-ui.github.io/vite-ar/

هذا المشروع مستقل، ولا يتبع فريق Vite ولا شركة VoidZero، ولم يعتمده أي منهما.

## عن الترجمة

- النص الأصلي من إعداد فريق Vite والمساهمين فيه، والترجمة مبنية على الإصدار 8.4.6 (النسخة [`b7d48ab6`](https://github.com/vitejs/vite/commit/b7d48ab6fa701064221b49f1fb1c4bd653b5af9b))، وهو ما يعرضه vite.dev عند إعدادها.
- تُرجمت صفحات التوثيق والمدونة (56 صفحة) والقوائم ونصوص الموقع **بأدوات الذكاء الاصطناعي**. وبعد الترجمة قورنت كل صفحة بالأصل الإنجليزي وصُحّحت بأداة ذكاء اصطناعي أيضًا، في مرة منفصلة. لم يراجعها مترجم، فقد تجد فيها أخطاء. عند الشك، ارجع إلى الأصل الإنجليزي.
- تبقى بالإنجليزية: أمثلة الشيفرة وتعليقاتها، والرسوم والصور، وأوصاف حزم npm في صفحة الشكر.
- المصطلحات التقنية تبقى بالإنجليزية داخل النص العربي، وتجد مقابلها العربي في صفحة [المصطلحات](https://moamen-ui.github.io/vite-ar/guide/glossary)، وهي صفحة أضفناها وليست في التوثيق الأصلي. قواعد الترجمة في [TERMS.md](TERMS.md).

## ما يختلف عن الموقع الأصلي

- يستخدم الموقع تصميم VitePress الافتراضي، لا تصميم vite.dev، لأن رخصة ذلك التصميم لا تسمح باستخدامه. والصفحة الرئيسية من إعدادنا بنصوص الصفحة الأصلية.
- لا إعلانات ولا قائمة رعاة ولا ملفات `llms.txt`. قائمة الرعاة على [vite.dev](https://vite.dev/acknowledgements#sponsors).
- لم نترجم صفحة `live`، وهي صفحة بث مباشر انتهى.
- البحث يجد الكلمة العربية مع «الـ» ودونها، ومع التشكيل والهمزات ودونها.

## وجدت خطأ؟

افتح [بلاغًا في هذا المستودع](https://github.com/moamen-ui/vite-ar/issues)، واذكر رابط الصفحة والجملة، والصياغة التي تقترحها إن وُجدت.

أما أخطاء النص الإنجليزي الأصلي فمكانها [مستودع Vite](https://github.com/vitejs/vite/issues).

وتصلنا ملاحظات القرّاء عبر [PinSay](https://pinsay.dev)، ويُرسَل مع الملاحظة نصها وعنوان الصفحة والعنصر المختار ومقاس نافذة الصفحة والمتصفح والمنطقة الزمنية وصورة للصفحة، ولا يُرسَل الاسم ولا البريد الإلكتروني إلا إذا كتبهما القارئ. وإذا اختار القارئ «إبلاغ عن مشكلة» يصل أيضًا ما ظهر في الصفحة من أخطاء وعناوين طلباتها الأخيرة. ويُحمَّل زر PinSay نفسه من خادمها عند كل زيارة، فيصل إليها عنوان جهاز القارئ ونوع المتصفح كما يحدث مع أي سكربت خارجي.

## بناء الموقع

</div>

```bash
git clone https://github.com/moamen-ui/vite-ar.git
cd vite-ar
pnpm install --ignore-scripts
pnpm build      # docs/.vitepress/dist
pnpm preview    # http://localhost:4392/vite-ar/
```

<div dir="rtl">

الناتج مبني ليعمل من المسار `/vite-ar/`.

عند التحديث إلى إصدار أحدث من التوثيق، غيّر `UPSTREAM_COMMIT` والملف `docs/.vitepress/translation-base.json`، ومنه يأخذ الموقع رقم الإصدار والتاريخ والنسخة في الشريط أعلى الصفحات.

## الترخيص

- **التوثيق وترجمته وشيفرة الموقع:** [رخصة MIT](LICENSE)، والأصل من مستودع Vite، مع إشعار حقوق النشر الخاص به. التغييرات: الترجمة، والموقع الذي يعرضها من اليمين إلى اليسار.
- **خط ثمانية (Thmanyah Sans):** ملك لـ[ثمانية](https://font.thmanyah.com/) وله ترخيصه الخاص، ونستخدمه هنا بإذن. **لا يشمله ترخيص هذا المستودع**، فلا تأخذ ملفاته من هنا، بل من موقعه الرسمي.
- اسم Vite وشعاره لأصحابهما، ويُستخدمان هنا للدلالة على موضوع التوثيق فقط.

من إعداد مشروع [تعريب](https://github.com/moamen-ui/taareeb).

</div>

---

## In English

An **unofficial** Arabic translation of the Vite documentation ([vite.dev](https://vite.dev/)), for https://moamen-ui.github.io/vite-ar/. It is not affiliated with or endorsed by the Vite team or VoidZero.

- **Translation:** 56 pages (documentation and blog), the menus and the texts of the site, made with AI tools. Each page was then compared with the English and corrected in a separate pass, also by an AI tool. No human translator has reviewed it. Based on Vite 8.4.6, commit [`b7d48ab6`](https://github.com/vitejs/vite/commit/b7d48ab6fa701064221b49f1fb1c4bd653b5af9b), the version vite.dev showed at the time. Code and its comments, pictures, and the npm descriptions on the acknowledgements page stay in English.
- **Terms:** technical terms stay in English inside the Arabic text. The page [المصطلحات](https://moamen-ui.github.io/vite-ar/guide/glossary) (glossary) gives their Arabic equivalents; it is our addition.
- **Site:** the default theme of VitePress. The theme of vite.dev is not used, because its licence does not allow it. No ads and no sponsor list; the page of a past live event is left out.
- **Licence:** the original is by VoidZero Inc. and Vite contributors, under the [MIT licence](LICENSE); so are the translation and the changes.
- **Typeface:** Thmanyah Sans belongs to [Thmanyah](https://font.thmanyah.com/) and has its own licence. It is used here with permission and is **not** covered by this repository's licence. Do not take the font files from here.
- **Mistakes:** please [open an issue](https://github.com/moamen-ui/vite-ar/issues).
- **Feedback:** remarks from readers are received through [PinSay](https://pinsay.dev). A remark comes with its text, the page address, the chosen element, the window size, the browser, the time zone and a picture of the page; the name and email only when the reader writes them. With a bug report, the page's errors and recent request addresses come too. The PinSay button itself is loaded from its server on every visit, so it receives the reader's device address and browser type then, as with any external script.

Made by [Taareeb](https://github.com/moamen-ui/taareeb).
