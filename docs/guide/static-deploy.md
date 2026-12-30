<!--
  READ THIS IF YOU WANT TO ADD A NEW DEPLOYMENT PLATFORM.

  Feel free to submit a PR that adds a new section with a link to your platform's
  deployment guide, as long as it meets these criteria:

  1. Users should be able to deploy their site for free.
  2. Free tier offerings should host the site indefinitely and are not time-bound.
     Offering a limited number of computation resource or site counts in exchange is fine.
  3. The linked guides should not contain any malicious content.
  4. The platform must be in operation for at least 1 year. Please show some evidence of
     this in your PR description.

  New sections should be added last in the file. Please reference the existing sections at
  the bottom of this file for examples of how to format the new section.

  The Vite team may change the criteria and audit the current list from time to time.
  If a section is removed, we will ping the original PR authors before doing so.
-->

# نشر موقع ثابت {#deploying-a-static-site}

تستند الأدلة التالية إلى بعض الافتراضات المشتركة:

- تستخدم مكان ناتج البناء الافتراضي (`dist`). ويمكنك [تغيير هذا المكان باستخدام `build.outDir`](/config/build-options.md#build-outdir)، وفي هذه الحالة يمكنك تطبيق التعليمات الواردة في هذه الأدلة بما يناسب مكانك الجديد.
- تستخدم npm. وإذا كنت تستخدم Yarn أو غيره من الـ package managers فيمكنك استخدام أوامر مكافئة لتشغيل الـ scripts.
- ثبّتّ Vite كـ dev dependency محلي في مشروعك، وأضفت الـ npm scripts التالية:

```json [package.json]
{
  "scripts": {
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

من المهم أن تعرف أن الأمر `vite preview` مخصص لمعاينة البناء محليًا، وليس خادم إنتاج (server).

::: tip ملاحظة
تقدّم هذه الأدلة تعليمات لنشر موقع Vite نشرًا ثابتًا. ويدعم Vite أيضًا الـ Server-Side Rendering. والمقصود بالـ SSR أطر العمل (framework) الخاصة بالـ frontend التي تدعم تشغيل التطبيق نفسه في Node.js، وعمل prerender له إلى HTML، ثم عمل hydrate له على العميل (client). اطّلع على صفحة [الـ SSR (Server-Side Rendering)](./ssr) لمعرفة المزيد عن هذه الميزة. أما إذا كنت تبحث عن التكامل مع أطر العمل التقليدية من جهة الخادم، فاطّلع بدلًا من ذلك على صفحة [التكامل مع الـ backend](./backend-integration).
:::

## بناء التطبيق {#building-the-app}

يمكنك تشغيل الأمر `npm run build` لبناء التطبيق.

```bash
$ npm run build
```

يوضع ناتج البناء افتراضيًا في `dist`. ويمكنك نشر مجلد `dist` هذا على أي منصة تفضّلها.

### اختبار التطبيق محليًا {#testing-the-app-locally}

بعد بناء التطبيق، يمكنك اختباره محليًا بتشغيل الأمر `npm run preview`.

```bash
$ npm run preview
```

يشغّل الأمر `vite preview` خادمًا (server) ثابتًا (static) للويب محليًا يقدّم الملفات من `dist` على العنوان `http://localhost:4173`. وهذه طريقة سهلة للتحقق من أن بناء الإنتاج يبدو سليمًا في بيئتك المحلية.

يمكنك ضبط منفذ الخادم بتمرير الخيار `--port` كوسيط (argument).

```json [package.json]
{
  "scripts": {
    "preview": "vite preview --port 8080"
  }
}
```

والآن سيشغّل الأمر `preview` الخادم على `http://localhost:8080`.

## GitHub Pages {#github-pages}

1. **حدّث إعدادات Vite**

   اضبط قيمة `base` الصحيحة في `vite.config.js`.

   إذا كنت تنشر على `https://<USERNAME>.github.io/`، أو على نطاق مخصص عبر GitHub Pages (مثل `www.example.com`)، فاضبط `base` على `'/'`. ويمكنك بدلًا من ذلك حذف `base` من الإعدادات، لأن قيمته الافتراضية `'/'`.

   وإذا كنت تنشر على `https://<USERNAME>.github.io/<REPO>/` (مثلًا إذا كان الـ repository الخاص بك على `https://github.com/<USERNAME>/<REPO>`)، فاضبط `base` على `'/<REPO>/'`.

2. **فعّل GitHub Pages**

   في الـ repository الخاص بك، انتقل إلى **Settings → Pages**. وتحت **Build and deployment**، افتح القائمة المنسدلة **Source**، ثم اختر **GitHub Actions**.

   وسينشر GitHub موقعك الآن باستخدام [workflow](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) من GitHub Actions، وهذا ضروري لأن Vite يتطلب خطوة بناء قبل النشر.

3. **أنشئ workflow**

   أنشئ ملفًا جديدًا في الـ repository الخاص بك في المسار `.github/workflows/deploy.yml`. ويمكنك أيضًا النقر على **“create your own”** من الخطوة السابقة، فيولّد لك GitHub ملف workflow مبدئيًا.

   وهذا مثال على workflow يثبّت الـ dependencies باستخدام npm، ويبني الموقع، وينشره كلما دفعت تغييرات إلى الـ branch المسمّى `main`:

   <<< ./static-deploy-github-pages.yaml#content [.github/workflows/deploy.yml]

## GitLab Pages وGitLab CI {#gitlab-pages-and-gitlab-ci}

1. اضبط قيمة `base` الصحيحة في `vite.config.js`.

   إذا كنت تنشر على `https://<USERNAME or GROUP>.gitlab.io/`، فيمكنك حذف `base` لأن قيمته الافتراضية `'/'`.

   وإذا كنت تنشر على `https://<USERNAME or GROUP>.gitlab.io/<REPO>/`، كأن يكون الـ repository الخاص بك على `https://gitlab.com/<USERNAME>/<REPO>`، فاضبط `base` على `'/<REPO>/'`.

2. أنشئ ملفًا باسم `.gitlab-ci.yml` في جذر مشروعك بالمحتوى التالي. وسيبني هذا الملف موقعك وينشره كلما أجريت تغييرات على المحتوى:

   ```yaml [.gitlab-ci.yml]
   image: node:lts
   pages:
     stage: deploy
     cache:
       key:
         files:
           - package-lock.json
         prefix: npm
       paths:
         - node_modules/
     script:
       - npm install
       - npm run build
       - cp -a dist/. public/
     artifacts:
       paths:
         - public
     rules:
       - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
   ```

## Netlify {#netlify}

### Netlify CLI {#netlify-cli}

1. ثبّت [Netlify CLI](https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/) عبر `npm install -g netlify-cli`.
2. أنشئ موقعًا جديدًا باستخدام `netlify init`.
3. انشر باستخدام `netlify deploy`.

سيعرض عليك Netlify CLI عنوان URL للمعاينة لتفحصه. وعندما تكون مستعدًا للانتقال إلى الإنتاج، استخدم الخيار `prod`: `netlify deploy --prod`.

### Netlify مع Git {#netlify-with-git}

1. ادفع شيفرتك إلى git repository (GitHub أو GitLab أو BitBucket أو Azure DevOps).
2. [استورد المشروع](https://app.netlify.com/start) إلى Netlify.
3. اختر الـ branch ومجلد الإخراج، واضبط متغيرات البيئة (environment variable) إن لزم.
4. انقر على **Deploy**.
5. تطبيق Vite الخاص بك منشور الآن!

بعد استيراد مشروعك ونشره، ستنشئ كل عمليات الـ push اللاحقة إلى الـ branches غير الـ branch الخاص بالإنتاج، إضافةً إلى الـ pull requests، [Preview Deployments](https://docs.netlify.com/deploy/deploy-types/deploy-previews/)، وستؤدي كل التغييرات على الـ Production Branch (وهو عادةً “main”) إلى [Production Deployment](https://docs.netlify.com/deploy/deploy-overview/#definitions).

## Vercel {#vercel}

### Vercel CLI {#vercel-cli}

1. ثبّت [Vercel CLI](https://vercel.com/cli) عبر `npm i -g vercel` ثم شغّل `vercel` للنشر.
2. سيكتشف Vercel أنك تستخدم Vite ويفعّل الإعدادات الصحيحة لعملية النشر.
3. تطبيقك منشور الآن! (مثل [vite-vue-template.vercel.app](https://vite-vue-template.vercel.app/))

### Vercel مع Git {#vercel-with-git}

1. ادفع شيفرتك إلى git repository الخاص بك (GitHub أو GitLab أو Bitbucket).
2. [استورد مشروع Vite الخاص بك](https://vercel.com/new) إلى Vercel.
3. سيكتشف Vercel أنك تستخدم Vite ويفعّل الإعدادات الصحيحة لعملية النشر.
4. تطبيقك منشور الآن! (مثل [vite-vue-template.vercel.app](https://vite-vue-template.vercel.app/))

بعد استيراد مشروعك ونشره، ستنشئ كل عمليات الـ push اللاحقة إلى الـ branches [Preview Deployments](https://vercel.com/docs/deployments/environments#preview-environment-pre-production)، وستؤدي كل التغييرات على الـ Production Branch (وهو عادةً “main”) إلى [Production Deployment](https://vercel.com/docs/deployments/environments#production-environment).

لمعرفة المزيد، اطّلع على [Git Integration](https://vercel.com/docs/concepts/git) في Vercel.

## Cloudflare {#cloudflare}

### Cloudflare Workers {#cloudflare-workers}

يوفّر [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/) تكاملًا مع Cloudflare Workers، ويستخدم الـ Environment API في Vite لتشغيل الشيفرة التي تعمل على الخادم (server) في بيئة التشغيل (runtime) الخاصة بـ Cloudflare Workers أثناء التطوير.

لإضافة Cloudflare Workers إلى مشروع Vite قائم، ثبّت الـ plugin وأضفه إلى ملف الإعدادات:

```bash
$ npm install --save-dev @cloudflare/vite-plugin
```

```js [vite.config.js]
import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [cloudflare()],
})
```

```jsonc [wrangler.jsonc]
{
  "name": "my-vite-app",
}
```

بعد تشغيل `npm run build`، يمكنك نشر تطبيقك بالأمر `npx wrangler deploy`.

ويمكنك أيضًا إضافة الـ backend APIs إلى تطبيق Vite بسهولة للتواصل بأمان مع موارد Cloudflare. وتعمل هذه الـ APIs في بيئة التشغيل Workers أثناء التطوير، وتُنشر مع الـ frontend. وللاطلاع على شرح كامل خطوة بخطوة، انظر [الدرس التعليمي الخاص بـ Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/tutorial/).

### Cloudflare Pages {#cloudflare-pages}

#### Cloudflare Pages مع Git {#cloudflare-pages-with-git}

يتيح لك Cloudflare Pages النشر مباشرةً على Cloudflare دون الحاجة إلى إدارة ملف Wrangler.

1. ادفع شيفرتك إلى git repository الخاص بك (GitHub أو GitLab).
2. سجّل الدخول إلى لوحة تحكم Cloudflare، واختر حسابك من **Account Home** > **Workers & Pages**.
3. اختر **Create a new Project** وخيار **Pages**، ثم اختر Git.
4. اختر مشروع git الذي تريد نشره وانقر على **Begin setup**.
5. اختر الـ preset المناسب لإطار العمل (framework) في إعدادات البناء بحسب إطار العمل الذي اخترته مع Vite. وإلا فأدخل أوامر البناء لمشروعك ومجلد الإخراج المتوقع.
6. ثم احفظ وانشر!
7. تطبيقك منشور الآن! (مثل `https://<PROJECTNAME>.pages.dev/`)

بعد استيراد مشروعك ونشره، ستنشئ كل عمليات الـ push اللاحقة إلى الـ branches [Preview Deployments](https://developers.cloudflare.com/pages/platform/preview-deployments/) ما لم تحدد غير ذلك في [branch build controls](https://developers.cloudflare.com/pages/platform/branch-build-controls/). وستؤدي كل التغييرات على الـ Production Branch (وهو عادةً "main") إلى Production Deployment.

ويمكنك أيضًا إضافة نطاقات مخصصة وضبط إعدادات بناء مخصصة على Pages. لمعرفة المزيد، اطّلع على [Cloudflare Pages Git Integration](https://developers.cloudflare.com/pages/configuration/git-integration/).

## Google Firebase {#google-firebase}

1. ثبّت [firebase-tools](https://www.npmjs.com/package/firebase-tools) عبر `npm i -g firebase-tools`.

2. أنشئ الملفين التاليين في جذر مشروعك:

   ::: code-group

   ```json [firebase.json]
   {
     "hosting": {
       "public": "dist",
       "ignore": [],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

   ```js [.firebaserc]
   {
     "projects": {
       "default": "<YOUR_FIREBASE_ID>"
     }
   }
   ```

   :::

3. بعد تشغيل `npm run build`، انشر باستخدام الأمر `firebase deploy`.

## Surge {#surge}

1. ثبّت [surge](https://www.npmjs.com/package/surge) عبر `npm i -g surge`.
2. شغّل `npm run build`.
3. انشر على surge بكتابة `surge dist`.

ويمكنك أيضًا النشر على [نطاق مخصص](https://surge.sh/help/adding-a-custom-domain) بتنفيذ `surge dist yourdomain.com`.

## Azure Static Web Apps {#azure-static-web-apps}

يمكنك نشر تطبيق Vite بسرعة باستخدام خدمة [Static Web Apps](https://aka.ms/staticwebapps) من Microsoft Azure. وتحتاج إلى:

- حساب Azure ومفتاح اشتراك (subscription key). ويمكنك إنشاء [حساب Azure مجاني من هنا](https://azure.microsoft.com/free).
- شيفرة تطبيقك مرفوعة إلى [GitHub](https://github.com).
- الـ [SWA Extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-azurestaticwebapps) في [Visual Studio Code](https://code.visualstudio.com).

ثبّت الـ extension في VS Code وانتقل إلى جذر تطبيقك. افتح الـ extension المسمّى Static Web Apps، وسجّل الدخول إلى Azure، وانقر على علامة '+' لإنشاء Static Web App جديد. وسيُطلب منك تحديد مفتاح الاشتراك المراد استخدامه.

اتبع المعالج الذي يبدأه الـ extension لتسمية تطبيقك، واختيار preset لإطار العمل (framework)، وتحديد جذر التطبيق (وهو عادةً `/`) وموقع الملفات المبنية `/dist`. وسينفّذ المعالج خطواته وينشئ GitHub action في الـ repository الخاص بك داخل مجلد `.github`.

وسيعمل الـ action على نشر تطبيقك (تابع تقدّمه في تبويب Actions في الـ repository الخاص بك)، وعند اكتماله بنجاح يمكنك عرض تطبيقك على العنوان الظاهر في نافذة تقدّم الـ extension بالنقر على الزر 'Browse Website' الذي يظهر بعد تشغيل الـ GitHub action.

## Render {#render}

يمكنك نشر تطبيق Vite الخاص بك كـ Static Site على [Render](https://render.com/).

1. أنشئ [حساب Render](https://dashboard.render.com/register).

2. من [Dashboard](https://dashboard.render.com/)، انقر على الزر **New** ثم اختر **Static Site**.

3. اربط حسابك على GitHub/GitLab أو استخدم repository عامًا.

4. حدّد اسم المشروع والـ branch.
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

5. انقر على **Create Static Site**. وسيُنشر تطبيقك على `https://<PROJECTNAME>.onrender.com/`.

افتراضيًا، يؤدي أي commit جديد يُدفع إلى الـ branch المحدد إلى بدء عملية نشر جديدة تلقائيًا. ويمكن ضبط [Auto-Deploy](https://render.com/docs/deploys#configuring-auto-deploys) من إعدادات المشروع.

ويمكنك أيضًا إضافة [نطاق مخصص](https://render.com/docs/custom-domains) إلى مشروعك.

## Flightcontrol {#flightcontrol}

انشر موقعك الثابت باستخدام [Flightcontrol](https://www.flightcontrol.dev/?ref=docs-vite) باتباع هذه [التعليمات](https://www.flightcontrol.dev/docs/reference/examples/vite?ref=docs-vite).

## xmit Static Site Hosting {#xmit-static-site-hosting}

انشر موقعك الثابت باستخدام [xmit](https://xmit.co) باتباع هذا [الدليل](https://xmit.dev/guides/vite-quickstart/).

## Zephyr Cloud {#zephyr-cloud}

[Zephyr Cloud](https://zephyr-cloud.io) منصة نشر تتكامل مباشرةً مع عملية البناء لديك، وتوفّر توزيعًا عالميًا على الـ edge لتطبيقات module federation وغيرها من أنواع التطبيقات.

ينتهج Zephyr أسلوبًا مختلفًا عن مزوّدي الخدمات السحابية الآخرين. فهو يتكامل مباشرةً مع عملية البناء في Vite، وبذلك ينشر Zephyr Cloud تطبيقك تلقائيًا في كل مرة تبني فيها تطبيقك أو تشغّل الـ dev server له.

اتبع الخطوات الواردة في [دليل النشر مع Vite](https://docs.zephyr-cloud.io/bundlers/vite) للبدء.

## EdgeOne Pages {#edgeone-pages}

انشر موقعك الثابت باستخدام [EdgeOne Pages](https://edgeone.ai/products/pages) باتباع هذه [التعليمات](https://pages.edgeone.ai/document/vite).
