import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import TopicTabs from './components/TopicTabs.vue'
import ChapterTabs from './components/ChapterTabs.vue'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import TranslationNote from './components/TranslationNote.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import Breadcrumbs from './components/Breadcrumbs.vue'
import 'katex/dist/katex.min.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // language switcher in the top navigation bar (desktop)
      'nav-bar-content-after': () => h(LanguageSwitcher),
      // and in the mobile nav screen (rendered below the nav items)
      'nav-screen-content-after': () => h(LanguageSwitcher),
      // breadcrumbs + chapter tabs + translation notice above every note
      'doc-before': () => h('div', { class: 'lp-doc-before' }, [h(Breadcrumbs), h(ChapterTabs), h(TranslationNote)]),
      // thin reading-progress bar at the top of the page
      'layout-bottom': () => h(ReadingProgress),
    })
  },
  enhanceApp({ app }) {
    app.component('TopicTabs', TopicTabs)
    app.component('ChapterTabs', ChapterTabs)
    app.component('LanguageSwitcher', LanguageSwitcher)
    app.component('TranslationNote', TranslationNote)
    app.component('ReadingProgress', ReadingProgress)
    app.component('Breadcrumbs', Breadcrumbs)
  },
} satisfies Theme
