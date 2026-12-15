<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import topicsData from '../../generated/topics.json'

interface Note {
  title: string
  url: string
  chapter: number | null
  section: string | null
  style: boolean
  fileBase: string
}
interface Topic {
  folder: string
  slug: string
  lang: string
  title: string
  url: string
  noteCount: number
  notes: Note[]
  indexFile: string
}

const allTopics = topicsData as unknown as Record<string, Topic[]>
const { page, localeIndex } = useData()
const lang = computed(() => (localeIndex.value === 'fa' ? 'fa' : 'en'))
const topics = computed<Topic[]>(() => allTopics[lang.value] ?? allTopics.en ?? [])
const isFa = computed(() => lang.value === 'fa')

// Page path without the language prefix: "<topic>/<file>.md" or "index.md".
const localPath = computed(() => {
  const rel = page.value.relativePath.replace(/^\.?\//, '')
  const stripped = rel.replace(/^(en|fa)\//, '')
  return stripped
})

// The topic of the current page: the first path segment of its relative path.
const topic = computed(() => {
  const slug = localPath.value.split('/')[0]
  return topics.value.find((t) => t.slug === slug) ?? null
})

// /csharp/index.md is the topic's own index page → no chapter tabs there.
const isIndexPage = computed(() => /(^|\/)index\.md$/.test(localPath.value))
const currentUrl = computed(() => localPath.value.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1'))

const items = computed(() => (topic.value ? topic.value.notes.filter((n) => !n.style) : []))

function isCurrent(n: Note) {
  return n.url.replace(/\.html$/, '') === `/${lang.value}/` + currentUrl.value
}

const ariaLabel = computed(() => (isFa.value ? 'فصل‌های این موضوع' : 'Chapters in this topic'))
const homeTitle = computed(() => (isFa.value ? `فهرست ${topic.value?.title ?? ''}` : `${topic.value?.title ?? ''} index`))
</script>

<template>
  <nav
    v-if="topic && items.length && !isIndexPage"
    class="vp-chapter-tabs"
    :aria-label="ariaLabel"
  >
    <a class="vp-chapter-tabs__home" :href="withBase(topic.indexFile)" :title="homeTitle">
      {{ topic.title }}
    </a>
    <span class="vp-chapter-tabs__sep" aria-hidden="true">/</span>
    <div class="vp-chapter-tabs__list">
      <a
        v-for="n in items"
        :key="n.url"
        class="vp-chapter-tabs__tab"
        :class="{ 'is-active': isCurrent(n) }"
        :href="withBase(n.url)"
        :aria-current="isCurrent(n) ? 'page' : undefined"
        :title="n.title"
      >
        <span class="vp-chapter-tabs__num">{{ n.chapter !== null ? String(n.chapter).padStart(2, '0') : '·' }}</span>
        <span class="vp-chapter-tabs__label">{{ n.title }}</span>
      </a>
    </div>
  </nav>
</template>
