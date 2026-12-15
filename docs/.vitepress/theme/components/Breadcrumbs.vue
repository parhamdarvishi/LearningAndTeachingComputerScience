<script setup lang="ts">
/**
 * Breadcrumbs — Home › Topic › Note, generated from the content structure
 * (topics.json), never hardcoded per lesson.
 */
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import topicsData from '../../generated/topics.json'

interface TopicNote {
  title: string
  url: string
  chapter: number | null
  fallback?: boolean
}
interface Topic {
  folder: string
  slug: string
  lang: string
  title: string
  url: string
  notes: TopicNote[]
  indexFile: string
}
const allTopics = topicsData as unknown as Record<string, Topic[]>

const { page, localeIndex } = useData()
const lang = computed(() => (localeIndex.value === 'fa' ? 'fa' : 'en'))
const isFa = computed(() => lang.value === 'fa')
const topics = computed<Topic[]>(() => allTopics[lang.value] ?? [])

const localPath = computed(() => {
  const rel = page.value.relativePath.replace(/^\.?\//, '').replace(/\.md$/, '.html')
  return rel.replace(/^(en|fa)\//, '')
})

const topic = computed(() => topics.value.find((t) => localPath.value.startsWith(t.slug + '/')))
const note = computed(() => topic.value?.notes.find((n) => n.url.endsWith('/' + localPath.value)) ?? null)
const isHome = computed(() => page.value.frontmatter?.layout === 'home')
const isTopicsPage = computed(() => localPath.value === 'topics.html')
const isTopicIndex = computed(() => topic.value && (localPath.value === topic.value.slug + '/index.html' || localPath.value === topic.value.slug + '/' || note.value === null))

const homeText = computed(() => (isFa.value ? 'خانه' : 'Home'))
const topicsText = computed(() => (isFa.value ? 'موضوع‌ها' : 'Topics'))
</script>

<template>
  <nav v-if="!isHome" class="lp-breadcrumbs" :aria-label="isFa ? 'مسیر صفحه' : 'Breadcrumb'">
    <a :href="withBase(`/${lang}/`)">{{ homeText }}</a>
    <span class="lp-breadcrumbs__sep" aria-hidden="true">/</span>
    <template v-if="isTopicsPage">
      <span aria-current="page">{{ topicsText }}</span>
    </template>
    <template v-else-if="topic">
      <span class="lp-breadcrumbs__sep" aria-hidden="true">/</span>
      <a v-if="!isTopicIndex" :href="withBase(topic.url)">{{ topic.title }}</a>
      <span v-else aria-current="page">{{ topic.title }}</span>
      <template v-if="note">
        <span class="lp-breadcrumbs__sep" aria-hidden="true">/</span>
        <span aria-current="page">
          {{ note.chapter !== null ? String(note.chapter).padStart(2, '0') + ' · ' : '' }}{{ note.title }}
        </span>
      </template>
    </template>
    <template v-else>
      <span class="lp-breadcrumbs__sep" aria-hidden="true">/</span>
      <a :href="withBase(`/${lang}/topics`)">{{ topicsText }}</a>
    </template>
  </nav>
</template>
