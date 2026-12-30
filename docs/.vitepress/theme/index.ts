import TwoslashFloatingVue from '@shikijs/vitepress-twoslash/client'
import Theme from 'vitepress/theme-without-fonts'
import '@shikijs/vitepress-twoslash/style.css'
import 'virtual:group-icons.css'
import 'vitepress-plugin-graphviz/style.css'
import type { EnhanceAppContext } from 'vitepress'
import { h } from 'vue'
import './styles.css'

// components
import NonInheritBadge from './components/NonInheritBadge.vue'
import ScrimbaLink from './components/ScrimbaLink.vue'
import SvgImage from './components/SvgImage.vue'
import TranslationNote from './components/TranslationNote.vue'
import TranslationStrip from './components/TranslationStrip.vue'
import YouTubeVideo from './components/YouTubeVideo.vue'

export default {
  extends: Theme,
  Layout() {
    return h(Theme.Layout, null, {
      'layout-top': () => h(TranslationStrip),
      'layout-bottom': () => h(TranslationNote),
    })
  },
  enhanceApp({ app }: EnhanceAppContext) {
    app.component('SvgImage', SvgImage)
    app.component('YouTubeVideo', YouTubeVideo)
    app.component('NonInheritBadge', NonInheritBadge)
    app.component('ScrimbaLink', ScrimbaLink)
    app.use(TwoslashFloatingVue)
  },
}
