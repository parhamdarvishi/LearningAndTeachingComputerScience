import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import container from 'markdown-it-container'
import { katex } from '@mdit/plugin-katex'
import fixHtmlNesting from './markdown-fix-html.mts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const readGenerated = (file: string) => JSON.parse(fs.readFileSync(path.join(__dirname, 'generated', file), 'utf8'))

/**
 * Generated data (scripts/sync-docs.mjs):
 *  - topics.json        { en: Topic[], fa: Topic[] }
 *  - translations.json  translationKey → { en: {url,title,fallback}, fa: {url,title,fallback} }
 *  - site-data.json     { languages, topics }
 */
const topicsByLang: Record<string, any[]> = readGenerated('topics.json')
const translations: Record<string, any> = readGenerated('translations.json')
const siteData = readGenerated('site-data.json')

const SITE_HOST = 'https://parhamdarvishi.github.io/LearningAndTeachingComputerScience'
const GITHUB = 'https://github.com/parhamdarvishi/LearningAndTeachingComputerScience'

/**
 * Public base path.
 *
 * GitHub Pages serves this repo as a *project* site at
 * /LearningAndTeachingComputerScience/, so every asset URL and internal link
 * must be prefixed with it — otherwise the stylesheets/scripts 404 and the page
 * renders blank. Derived from SITE_HOST so the two can't drift apart.
 *
 * Hosts that serve the site from the domain root (Vercel, Netlify) set
 * `BASE_PATH=/` in their build environment.
 */
const DEFAULT_BASE = new URL(SITE_HOST).pathname.replace(/\/?$/, '/') // '/LearningAndTeachingComputerScience/'
const base = (() => {
  const env = process.env.BASE_PATH
  if (!env) return DEFAULT_BASE
  return env.replace(/\/?$/, '/')
})()
export const BASE = base

/** Per-language UI strings (must stay in sync with LANG_TEXT in sync-docs.mjs). */
const STRINGS: Record<string, any> = {
  en: {
    label: 'English',
    languageMenuLabel: 'Change language',
    home: 'Home',
    topics: 'Topics',
    navTopics: [
      { text: 'C#', link: '/en/csharp/' },
      { text: 'Architecture', link: '/en/clean-architecture/' },
      { text: 'System Design', link: '/en/system-design/' },
    ],
    outline: 'On this page',
    searchPlaceholder: 'Search notes',
    searchButton: 'Search notes',
    prev: 'Previous note',
    next: 'Next note',
    editText: 'Edit this note on GitHub',
    footer: {
      message: 'Notes by Parham Darvishi. Built with VitePress from an Obsidian vault.',
      copyright: 'Learning & Teaching',
    },
    description:
      'Computer Science notes — .NET, C#, architecture, distributed systems, Linux and more. Chapter-by-chapter, built with VitePress.',
    unavailable: 'This note is not translated yet.',
  },
  fa: {
    label: 'فارسی',
    languageMenuLabel: 'تغییر زبان',
    home: 'خانه',
    topics: 'موضوع‌ها',
    navTopics: [
      { text: 'C#', link: '/fa/csharp/' },
      { text: 'معماری', link: '/fa/clean-architecture/' },
      { text: 'طراحی سیستم', link: '/fa/system-design/' },
    ],
    outline: 'در این صفحه',
    searchPlaceholder: 'جستجوی یادداشت‌ها',
    searchButton: 'جستجوی یادداشت‌ها',
    prev: 'یادداشت قبلی',
    next: 'یادداشت بعدی',
    editText: 'ویرایش این یادداشت در گیت‌هاب',
    footer: {
      message: 'یادداشت‌های پـرهام درویشی. ساخته‌شده با VitePress از یک مخزن Obsidian.',
      copyright: 'آموزش و یادگیری',
    },
    description:
      'یادداشت‌های علوم رایانه — .NET، C#، معماری، سیستم‌های توزیع‌شده، لینوکس و بیشتر. فصل‌به‌فصل، ساخته‌شده با VitePress.',
    unavailable: 'این یادداشت هنوز ترجمه نشده است.',
  },
}


/** Sidebar for one language: one entry per topic, chapters nested under their index. */
function buildSidebar(lang: string) {
  return (topicsByLang[lang] || []).map((t) => ({
    text: t.title,
    link: t.url,
    collapsed: true,
    items: t.notes
      .filter((n: any) => !n.style)
      .map((n: any) => ({
        text: n.chapter !== null ? `${String(n.chapter).padStart(2, '0')} · ${n.title}` : n.title,
        link: n.url,
      })),
  }))
}

/** Local search configuration per language. */
function localeSearch(lang: string) {
  const fa = lang === 'fa'
  return {
    provider: 'local' as const,
    options: {
      detailedView: true,
      translations: {
        button: { buttonText: STRINGS[lang].searchButton, buttonAriaLabel: STRINGS[lang].searchButton },
        modal: {
          noResultsText: fa ? 'نتیجه‌ای پیدا نشد' : 'No results found',
          resetButtonTitle: fa ? 'پاک‌کردن جستجو' : 'Reset search',
          footer: {
            selectText: fa ? 'انتخاب' : 'to select',
            navigateText: fa ? 'حرکت' : 'to navigate',
            closeText: fa ? 'بستن' : 'to close',
          },
        },
      },
    },
  }
}

/** Shared theme configuration for one language. */
function themeFor(lang: string) {
  const s = STRINGS[lang]
  const fa = lang === 'fa'
  return {
    nav: [
      { text: s.home, link: `/${lang}/` },
      { text: s.topics, link: `/${lang}/topics` },
      ...s.navTopics,
    ],
    sidebar: buildSidebar(lang),
    outline: { level: [2, 3] as [number, number], label: s.outline },
    search: localeSearch(lang),
    docFooter: { prev: s.prev, next: s.next },
    editLink: { pattern: `${GITHUB}/edit/main/docs/:path`, text: s.editText },
    footer: s.footer,
    langMenuLabel: s.languageMenuLabel,
    returnToTopLabel: fa ? 'بازگشت به بالا' : 'Return to top',
    sidebarMenuLabel: fa ? 'منو' : 'Menu',
    darkModeSwitchLabel: fa ? 'حالت شب' : 'Appearance',
    lightModeSwitchTitle: fa ? 'تغییر به حالت روشن' : 'Switch to light theme',
    darkModeSwitchTitle: fa ? 'تغییر به حالت تیره' : 'Switch to dark theme',
    notFound: {
      title: fa ? 'صفحه پیدا نشد' : 'Page Not Found',
      quote: fa ? 'صفحه‌ای که دنبال آن بودید وجود ندارد.' : 'The page you were looking for does not exist.',
      linkLabel: fa ? 'رفتن به خانه' : 'go to home',
      linkText: fa ? '← بازگشت به خانه' : '← Back to home',
    },
  }
}

/** Canonical + hreflang + OpenGraph metadata per page. */
function headForPage(page: string) {
  const route = '/' + page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
  const langMatch = route.match(/^\/(en|fa)\//)
  const lang = langMatch ? langMatch[1] : 'en'
  const url = `${SITE_HOST}${route}`
  const canonical = route === '/index.html' || route === '/' ? `${SITE_HOST}/` : url

  let entry: any = null
  for (const e of Object.values(translations)) {
    if (e[lang] && route.endsWith(e[lang].url)) {
      entry = e
      break
    }
  }
  const alternates: Array<['link', Record<string, string>]> = []
  if (entry) {
    for (const code of Object.keys(entry)) {
      alternates.push(['link', { rel: 'alternate', hreflang: code, href: `${SITE_HOST}${entry[code].url}` }])
    }
    alternates.push(['link', { rel: 'alternate', hreflang: 'x-default', href: `${SITE_HOST}${(entry.en || entry.fa).url}` }])
  } else {
    for (const code of ['en', 'fa']) {
      alternates.push(['link', { rel: 'alternate', hreflang: code, href: `${SITE_HOST}/${code}/` }])
    }
    alternates.push(['link', { rel: 'alternate', hreflang: 'x-default', href: `${SITE_HOST}/en/` }])
  }
  return [
    ['link', { rel: 'canonical', href: canonical }],
    ...alternates,
    ['meta', { property: 'og:url', content: canonical }],
    ['meta', { property: 'og:locale', content: lang === 'fa' ? 'fa_IR' : 'en_US' }],
    ['meta', { property: 'og:locale:alternate', content: lang === 'fa' ? 'en_US' : 'fa_IR' }],
  ]
}

export default defineConfig({
  base,
  lang: 'en-US',
  title: 'Learning & Teaching',
  titleTemplate: ':title · Learning & Teaching',
  description:
    'Computer Science notes — .NET, C#, architecture, distributed systems, Linux and more. Chapter-by-chapter, built with VitePress.',
  cleanUrls: false,
  // `localhost` links in the notes are example URLs from the source material
  // (and one OCR-mangled markdown link in the C# source note).
  ignoreDeadLinks: [/^https?:\/\/localhost/, /%5Bparameters%5D/],
  lastUpdated: false,
  sitemap: { hostname: `${SITE_HOST}/` },
  head: [
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'og:site_name', content: 'Learning & Teaching' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    // Persian typography — Vazirmatn (loaded only for the fa locale pages via i18n.css)
    ['link', { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossorigin: '' }],
  ],
  locales: {
    en: {
      label: 'English',
      lang: 'en-US',
      dir: 'ltr',
      description: STRINGS.en.description,
      themeConfig: themeFor('en'),
    },
    fa: {
      label: 'فارسی',
      lang: 'fa-IR',
      dir: 'rtl',
      description: STRINGS.fa.description,
      themeConfig: themeFor('fa'),
    },
  },
  themeConfig: {
    // Site-wide defaults; per-locale values come from `locales.<lang>.themeConfig`.
    nav: themeFor('en').nav,
    sidebar: themeFor('en').sidebar,
    search: localeSearch('en'),
    socialLinks: [
      { icon: 'github', link: GITHUB },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/parham-darvishi-26b6b8161/' },
    ],
  },
  transformHead(context) {
    return headForPage(context.page)
  },
  markdown: {
    lineNumbers: false,
    theme: { light: 'github-light', dark: 'github-dark' },
    container: {
      tipLabel: 'TIP',
    },
    config(md) {
      md.use(fixHtmlNesting)
      // LaTeX math: $inline$ and $$display$$ via KaTeX
      md.use(katex, { throwOnError: false })

      md.use(container, 'callout', {
        render(tokens, idx) {
          const token = tokens[idx]
          const info = token.info.trim().slice('callout'.length).trim()
          const m = info.match(/^(\w+)(?:\s+([\s\S]*))?$/)
          const type = (m ? m[1] : 'note').toLowerCase()
          const title = m && m[2] ? m[2] : ''
          if (token.nesting === 1) {
            const titleHtml = title ? `<p class="vp-callout__title">${md.renderInline(title)}</p>` : ''
            return `<div class="vp-callout vp-callout--${type}" role="note">${titleHtml}\n`
          }
          return '</div>\n'
        },
      })

      // Inline tags (#topic/sub-tag) → <span class="vp-tag">
      md.inline.ruler.after('emphasis', 'vp-tag', (state, silent) => {
        const src = state.src
        const start = state.pos
        if (src[start] !== '#' || (start > 0 && !/[\s(]/.test(src[start - 1]))) return false
        const m = /^#([a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)+)/i.exec(src.slice(start))
        if (!m) return false
        if (!silent) {
          const token = state.push('html_inline', '', 0)
          token.content = `<span class="vp-tag">#${m[1]}</span>`
        }
        state.pos += m[0].length
        return true
      })
    },
  },
})

