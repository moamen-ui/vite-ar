import { createRequire } from 'node:module'
import type { HeadConfig } from 'vitepress'
import { transformerTwoslash } from '@shikijs/vitepress-twoslash'
import { defineConfig } from 'vitepress'
import { graphvizMarkdownPlugin } from 'vitepress-plugin-graphviz'
import {
  groupIconMdPlugin,
  groupIconVitePlugin,
} from 'vitepress-plugin-group-icons'
import { highlightArabic, searchTerm } from './search.ts'

// The English docs this translation is based on: the one file to change at a sync.
const upstream = createRequire(import.meta.url)('./translation-base.json')
const viteMajorVersion = +upstream.version.split('.')[0]

// Where the site is published and what is added to it: the one file to change for another address.
const settings = createRequire(import.meta.url)('./site.json')
const { url: site, repo } = settings
const base = new URL(site).pathname
const description = 'ترجمة عربية غير رسمية من المجتمع لتوثيق Vite'

const versionLinks = [
  { text: 'توثيق Vite الأصلي (بالإنجليزية)', link: 'https://vite.dev' },
  {
    text: 'توثيق ما لم يصدر بعد (بالإنجليزية)',
    link: 'https://main.vite.dev',
  },
]
for (let i = viteMajorVersion - 1; i >= 2; i--) {
  versionLinks.push({
    text: `توثيق Vite ${i} (بالإنجليزية)`,
    link: `https://v${i}.vite.dev`,
  })
}

export default defineConfig({
  base,
  lang: 'ar',
  dir: 'rtl',
  title: 'Vite بالعربية',
  description,
  cleanUrls: true,
  sitemap: { hostname: site },
  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: `${base}logo-without-border.svg`,
      },
    ],
    [
      'link',
      {
        rel: 'preload',
        href: `${base}fonts/thmanyahsans-Regular.woff2`,
        as: 'font',
        type: 'font/woff2',
        crossorigin: '',
      },
    ],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'ar' }],
    ['meta', { property: 'og:site_name', content: 'Vite بالعربية' }],
    ['meta', { name: 'theme-color', content: '#646cff' }],
    // Page views (GoatCounter) and readers' remarks (PinSay); does nothing on other hosts.
    ...(settings.counter || settings.pinsay
      ? [
          [
            'script',
            {
              defer: '',
              src: `${base}stats.js`,
              ...(!settings.counter && { 'data-counter': 'off' }),
              ...(!settings.pinsay && { 'data-pinsay': 'off' }),
            },
          ] as HeadConfig,
        ]
      : []),
    // Room for the strip at the top.
    ...(settings.strip
      ? []
      : [
          [
            'style',
            {},
            ':root:root{--vp-layout-top-height:0px}',
          ] as HeadConfig,
        ]),
  ],

  locales: {
    root: { label: 'العربية', lang: 'ar', dir: 'rtl' },
    en: { label: 'English', lang: 'en', link: 'https://vite.dev' },
  },

  themeConfig: {
    logo: '/logo-without-border.svg',
    i18nRouting: false,
    editLink: {
      pattern: `${repo}/edit/main/docs/:path`,
      text: 'اقترح تعديلًا على ترجمة هذه الصفحة',
    },
    outline: { level: [2, 3], label: 'في هذه الصفحة' },
    docFooter: { prev: 'الصفحة السابقة', next: 'الصفحة التالية' },
    darkModeSwitchLabel: 'المظهر',
    lightModeSwitchTitle: 'التبديل إلى المظهر الفاتح',
    darkModeSwitchTitle: 'التبديل إلى المظهر الداكن',
    sidebarMenuLabel: 'القائمة',
    returnToTopLabel: 'العودة إلى الأعلى',
    langMenuLabel: 'تغيير اللغة',
    navMenuLabel: 'التنقل الرئيسي',
    mobileMenuLabel: 'القائمة',
    extraMenuLabel: 'خيارات أخرى',
    skipToContentLabel: 'انتقل إلى المحتوى',
    externalLinkIcon: false,
    notFound: {
      title: 'الصفحة غير موجودة',
      quote: 'ربما تغيّر عنوان الصفحة، أو كُتب الرابط خطأً.',
      linkLabel: 'العودة إلى الصفحة الرئيسية',
      linkText: 'الصفحة الرئيسية',
    },

    socialLinks: [{ icon: 'github', link: repo }],

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: { processTerm: searchTerm },
          searchOptions: {
            boostDocument(page: string) {
              if (page.includes('/guide/glossary')) return 1
              if (page.includes('/guide/')) return 2 // Prefer guide pages
              if (page.includes('/config/')) return 1.5 // Then config pages
              if (page.includes('/blog/')) return 0 // Do not index blog posts
              return 1
            },
          },
        },
        translations: {
          button: { buttonText: 'بحث', buttonAriaLabel: 'البحث في التوثيق' },
          modal: {
            displayDetails: 'عرض التفاصيل',
            resetButtonTitle: 'مسح البحث',
            backButtonTitle: 'إغلاق البحث',
            noResultsText: 'لا توجد نتائج لـ',
            footer: {
              selectText: 'للاختيار',
              selectKeyAriaLabel: 'مفتاح الإدخال',
              navigateText: 'للتنقل',
              navigateUpKeyAriaLabel: 'سهم إلى الأعلى',
              navigateDownKeyAriaLabel: 'سهم إلى الأسفل',
              closeText: 'للإغلاق',
              closeKeyAriaLabel: 'مفتاح الخروج',
            },
          },
        },
      },
    },

    nav: [
      { text: 'الدليل', link: '/guide/', activeMatch: '/guide/' },
      { text: 'الإعدادات', link: '/config/', activeMatch: '/config/' },
      { text: 'الـ plugins', link: '/plugins/', activeMatch: '/plugins/' },
      {
        text: 'موارد',
        items: [
          { text: 'المصطلحات', link: '/guide/glossary' },
          { text: 'الفريق', link: '/team' },
          { text: 'المدونة', link: '/blog' },
          { text: 'الإصدارات', link: '/releases' },
          { text: 'شكر وتقدير', link: '/acknowledgements' },
          {
            text: 'قواعد السلوك (بالإنجليزية)',
            link: 'https://github.com/vitejs/.github/blob/main/CODE_OF_CONDUCT.md',
          },
          {
            text: 'سجل الـ plugins (بالإنجليزية)',
            link: 'https://registry.vite.dev/plugins',
          },
          {
            text: 'الفيلم الوثائقي عن Vite (بالإنجليزية)',
            link: 'https://www.youtube.com/watch?v=bmWQqAKLgT4',
          },
          {
            text: 'مجتمع Vite (بالإنجليزية)',
            items: [
              { text: 'GitHub', link: 'https://github.com/vitejs/vite' },
              { text: 'Discord', link: 'https://chat.vite.dev' },
              {
                text: 'Bluesky',
                link: 'https://bsky.app/profile/vite.dev',
              },
              {
                text: 'Mastodon',
                link: 'https://elk.zone/m.webtoo.ls/@vite',
              },
              { text: 'X', link: 'https://x.com/vite_js' },
              {
                text: 'Awesome Vite',
                link: 'https://github.com/vitejs/awesome-vite',
              },
              { text: 'ViteConf', link: 'https://viteconf.org' },
              { text: 'DEV Community', link: 'https://dev.to/t/vite' },
            ],
          },
        ],
      },
      {
        text: `v${upstream.version}`,
        items: [
          {
            text: 'سجل التغييرات (بالإنجليزية)',
            link: 'https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md',
          },
          {
            text: 'المساهمة في Vite (بالإنجليزية)',
            link: 'https://github.com/vitejs/vite/blob/main/CONTRIBUTING.md',
          },
          { items: versionLinks },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'مقدمة',
          items: [
            { text: 'البدء', link: '/guide/' },
            { text: 'فلسفة المشروع', link: '/guide/philosophy' },
            { text: 'لماذا Vite؟', link: '/guide/why' },
            { text: 'المصطلحات', link: '/guide/glossary' },
          ],
        },
        {
          text: 'الدليل',
          items: [
            { text: 'الميزات', link: '/guide/features' },
            { text: 'سطر الأوامر (CLI)', link: '/guide/cli' },
            { text: 'استخدام الـ plugins', link: '/guide/using-plugins' },
            {
              text: 'الـ pre-bundling للـ dependencies',
              link: '/guide/dep-pre-bundling',
            },
            { text: 'التعامل مع الـ assets الثابتة', link: '/guide/assets' },
            { text: 'البناء للإنتاج', link: '/guide/build' },
            { text: 'نشر موقع ثابت', link: '/guide/static-deploy' },
            { text: 'متغيرات البيئة والأوضاع', link: '/guide/env-and-mode' },
            { text: 'الـ SSR (Server-Side Rendering)', link: '/guide/ssr' },
            {
              text: 'التكامل مع الـ backend',
              link: '/guide/backend-integration',
            },
            {
              text: 'استكشاف الأخطاء وإصلاحها',
              link: '/guide/troubleshooting',
            },
            { text: 'الأداء', link: '/guide/performance' },
            {
              text: `الـ migration من v${viteMajorVersion - 1}`,
              link: '/guide/migration',
            },
            { text: 'التغييرات الكاسرة', link: '/changes/' },
          ],
        },
        {
          text: 'الـ APIs',
          items: [
            { text: 'الـ Plugin API', link: '/guide/api-plugin' },
            { text: 'الـ HMR API', link: '/guide/api-hmr' },
            { text: 'الـ JavaScript API', link: '/guide/api-javascript' },
            { text: 'مرجع الإعدادات', link: '/config/' },
          ],
        },
        {
          text: 'الـ Environment API',
          items: [
            { text: 'مقدمة', link: '/guide/api-environment' },
            { text: 'نسخ البيئات', link: '/guide/api-environment-instances' },
            { text: 'للـ plugins', link: '/guide/api-environment-plugins' },
            {
              text: 'لأطر العمل',
              link: '/guide/api-environment-frameworks',
            },
            {
              text: 'لبيئات التشغيل',
              link: '/guide/api-environment-runtimes',
            },
          ],
        },
      ],
      '/config/': [
        {
          text: 'الإعدادات',
          items: [
            { text: 'ضبط Vite', link: '/config/' },
            { text: 'الخيارات المشتركة', link: '/config/shared-options' },
            { text: 'خيارات الخادم', link: '/config/server-options' },
            { text: 'خيارات البناء', link: '/config/build-options' },
            { text: 'خيارات المعاينة', link: '/config/preview-options' },
            {
              text: 'خيارات تحسين الـ dependencies',
              link: '/config/dep-optimization-options',
            },
            { text: 'خيارات الـ SSR', link: '/config/ssr-options' },
            { text: 'خيارات الـ worker', link: '/config/worker-options' },
          ],
        },
      ],
      '/changes/': [
        { text: 'التغييرات الكاسرة', link: '/changes/' },
        {
          text: 'المستقبلية',
          items: [
            {
              text: 'استخدام this.environment في الـ hooks',
              link: '/changes/this-environment-in-hooks',
            },
            {
              text: 'الـ plugin hook المسمّى hotUpdate للـ HMR',
              link: '/changes/hotupdate-hook',
            },
            {
              text: 'الانتقال إلى APIs لكل بيئة',
              link: '/changes/per-environment-apis',
            },
            {
              text: 'الـ SSR باستخدام ModuleRunner API',
              link: '/changes/ssr-using-modulerunner',
            },
            {
              text: 'مشاركة الـ plugins أثناء البناء',
              link: '/changes/shared-plugins-during-build',
            },
          ],
        },
      ],
    },
  },

  // The posts carry their address on vite.dev.
  transformPageData({ frontmatter }) {
    for (const [, attrs] of (frontmatter.head ?? []) as HeadConfig[]) {
      if (attrs.property === 'og:url') {
        attrs.content = attrs.content.replace('https://vite.dev/', site)
      }
    }
  },

  transformHead(ctx) {
    const path = ctx.page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    if (path === '404') return
    ctx.head.push(
      ['link', { rel: 'canonical', href: site + path }],
      ['meta', { property: 'og:title', content: ctx.pageData.title }],
    )
  },

  markdown: {
    // languages used for twoslash and jsdocs in twoslash
    languages: ['ts', 'js', 'json'],
    codeCopyButton: { tooltipText: 'نسخ الشيفرة', copiedText: 'نُسخت' },
    container: {
      tipLabel: 'نصيحة',
      warningLabel: 'تحذير',
      dangerLabel: 'خطر',
      infoLabel: 'معلومة',
      detailsLabel: 'التفاصيل',
      noteLabel: 'ملاحظة',
      importantLabel: 'مهم',
      cautionLabel: 'تنبيه',
    },
    codeTransformers: [
      transformerTwoslash({
        twoslashOptions: {
          compilerOptions: {
            moduleResolution: 100, // bundler
            ignoreDeprecations: '6.0', // remove the options entirely when twoslash doesn't set `baseUrl`
          },
        },
      }),
      // add `style:*` support
      {
        root(hast) {
          const meta = this.options.meta?.__raw
            ?.split(' ')
            .find((m) => m.startsWith('style:'))
          if (meta) {
            const style = meta.slice('style:'.length)
            const rootPre = hast.children.find(
              (n): n is typeof n & { type: 'element'; tagName: 'pre' } =>
                n.type === 'element' && n.tagName === 'pre',
            )
            if (rootPre) {
              rootPre.properties.style += '; ' + style
            }
          }
        },
      },
    ],
    async config(md) {
      md.use(groupIconMdPlugin, { titleBar: { includeSnippet: true } })
      await graphvizMarkdownPlugin(md)
      // «الـ» stays on one line with the English word or the code after it.
      md.core.ruler.push('arabic-article', (state) => {
        for (const { children } of state.tokens) {
          children?.forEach((token, i) => {
            if (token.type !== 'text') return
            token.content = token.content.replace(/ـ (?=[A-Za-z@])/g, 'ـ\u00a0')
            if (children[i + 1]) {
              token.content = token.content.replace(/ـ $/, 'ـ\u00a0')
            }
          })
        }
      })
    },
  },

  vite: {
    plugins: [
      groupIconVitePlugin({
        customIcon: {
          firebase: 'vscode-icons:file-type-firebase',
          '.gitlab-ci.yml': 'vscode-icons:file-type-gitlab',
        },
      }),
      highlightArabic(),
    ],
    optimizeDeps: {
      include: ['@shikijs/vitepress-twoslash/client'],
    },
    define: {
      __VITE_VERSION__: JSON.stringify(upstream.version),
    },
  },
})
