<script setup lang="ts">
/**
 * LanguageSwitcher — switches between English and Persian.
 *
 * Uses the generated `translations.json` map (translationKey → per-language
 * URLs, built by scripts/sync-docs.mjs) so switching preserves the current
 * document when a translation exists. When the translation is a fallback
 * (the page shows the original language) or does not exist, the user is sent
 * to the target language's home page instead of a page in the wrong language.
 */
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import translationsData from '../../generated/translations.json'

interface TranslationEntry {
  url: string
  title: string
  fallback?: boolean
}
type TranslationMap = Record<string, Record<string, TranslationEntry>>

const translations = translationsData as TranslationMap
const { localeIndex, page } = useData()
const route = useRoute()

const LANGS = [
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'fa', label: 'فارسی', short: 'FA', dir: 'rtl' },
] as const

const current = computed(() => (localeIndex.value === 'fa' ? 'fa' : 'en'))
const other = computed(() => (current.value === 'fa' ? 'en' : 'fa'))

/** Current page path without the language prefix, e.g. "linux/file-system.html". */
const localPath = computed(() => {
  const p = page.value.relativePath.replace(/^\.?\//, '').replace(/\.md$/, '.html')
  return p.replace(/^(en|fa)\//, '')
})

/** The translation-map entry (all languages) for the current document. */
const entry = computed<Record<string, TranslationEntry> | null>(() => {
  const suffix = '/' + localPath.value
  for (const e of Object.values(translations)) {
    const hit = e[current.value]
    if (hit && hit.url.endsWith(suffix)) return e
  }
  return null
})

/** Fallback page = the content is shown in the other language (not translated yet). */
const isFallback = computed(() => page.value.frontmatter?.translationStatus === 'fallback')

/**
 * The language the reader is *actually reading*. On a fallback page the
 * content is in the other language, so the switcher highlights that one and
 * sends readers to the matching page.
 */
const contentLang = computed(() => (isFallback.value ? other.value : current.value))

/**
 * Target URL for switching to `code`:
 *  - the translated page when it exists (and is a real translation)
 *  - the language home when the translation is missing or only a fallback
 *  - home/topics/topic index pages keep their section
 */
function targetFor(code: string): string {
  // `route.path` is the full location pathname — it already carries the base.
  if (code === contentLang.value) return route.path

  const e = entry.value
  if (e && e[code] && !e[code].fallback) return withBase(e[code].url)
  // No real translation in the target language → language home.
  if (isFallback.value) return withBase(`/${code}/`)

  if (localPath.value === 'index.html') return withBase(`/${code}/`)
  if (localPath.value === 'topics.html') return withBase(`/${code}/topics`)

  const section = localPath.value.split('/')[0]
  if (section) {
    const sectionExists = Object.values(translations).some((t) => t[code] && t[code].url.startsWith(`/${code}/${section}/`))
    if (sectionExists) return withBase(`/${code}/${section}/`)
  }
  return withBase(`/${code}/`)
}

function switchTo(code: string) {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('vp-lang', code)
    } catch {
      /* storage may be disabled */
    }
  }
}

const label = computed(() => (current.value === 'fa' ? 'تغییر زبان' : 'Change language'))
</script>

<template>
  <div class="lp-lang-switch" role="group" :aria-label="label">
    <a
      v-for="l in LANGS"
      :key="l.code"
      class="lp-lang-switch__item"
      :class="{ 'is-active': l.code === contentLang }"
      :href="targetFor(l.code)"
      :hreflang="l.code"
      :lang="l.code"
      :aria-current="l.code === contentLang ? 'true' : undefined"
      :title="l.label"
      @click="switchTo(l.code)"
    >
      {{ l.short }}
    </a>
  </div>
</template>
