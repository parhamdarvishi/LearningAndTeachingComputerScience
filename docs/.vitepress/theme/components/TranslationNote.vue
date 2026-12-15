<script setup lang="ts">
/**
 * TranslationNote — a small notice above the article when the page is:
 *  - a fallback (the note is not translated yet, so the original is shown)
 *  - outdated (the source changed after the last translation/review)
 *
 * The notice links to the other language version and disappears once the
 * translation is complete and in sync.
 */
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import translationsData from '../../generated/translations.json'

interface TranslationEntry {
  url: string
  title: string
  fallback?: boolean
}
type TranslationMap = Record<string, Record<string, TranslationEntry>>
const translations = translationsData as TranslationMap

const { page, localeIndex } = useData()
const lang = computed(() => (localeIndex.value === 'fa' ? 'fa' : 'en'))
const other = computed(() => (lang.value === 'fa' ? 'en' : 'fa'))

const localPath = computed(() => {
  const p = page.value.relativePath.replace(/^\.?\//, '').replace(/\.md$/, '.html')
  return p.replace(/^(en|fa)\//, '')
})

const isFallback = computed(() => page.value.frontmatter?.translationStatus === 'fallback')
const isOutdated = computed(() => page.value.frontmatter?.translationOutdated === true)

/** Link to the same note in the other language (without the /lang prefix). */
const otherUrl = computed(() => {
  const suffix = '/' + localPath.value
  for (const e of Object.values(translations)) {
    const hit = e[lang.value]
    if (hit && hit.url.endsWith(suffix) && e[other.value] && !e[other.value].fallback) return withBase(e[other.value].url)
  }
  return withBase(`/${other.value}/`)
})

const otherLabel = computed(() => (other.value === 'fa' ? 'مشاهده به فارسی' : 'Read in English'))
const text = computed(() => {
  if (isFallback.value) {
    return lang.value === 'fa'
      ? 'این یادداشت هنوز به فارسی ترجمه نشده و متن اصلی انگلیسی نمایش داده می‌شود.'
      : 'This note has not been translated into English yet — the original text is shown.'
  }
  return lang.value === 'fa'
    ? 'متن اصلی این یادداشت پس از ترجمه تغییر کرده است؛ ممکن است نسخه‌ی فارسی قدیمی باشد.'
    : 'The source note changed after this translation was made; the English text may be outdated.'
})
</script>

<template>
  <aside v-if="isFallback || isOutdated" class="lp-translation-note" :class="{ 'is-fallback': isFallback, 'is-outdated': !isFallback && isOutdated }" role="note">
    <span class="lp-translation-note__icon" aria-hidden="true">{{ isFallback ? 'ℹ' : '⟳' }}</span>
    <span class="lp-translation-note__text">{{ text }}</span>
    <a v-if="isFallback" class="lp-translation-note__link" :href="otherUrl">{{ otherLabel }}</a>
  </aside>
</template>
