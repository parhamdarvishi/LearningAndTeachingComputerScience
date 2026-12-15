<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import topicsData from '../../generated/topics.json'

interface TopicNote {
  title: string
  url: string
  chapter: number | null
  section: string | null
  style: boolean
  fileBase: string
  fallback?: boolean
}
interface TopicSection {
  title: string
  notes: string[]
}
interface Topic {
  folder: string
  slug: string
  lang: string
  title: string
  summary: string
  url: string
  noteCount: number
  sections: TopicSection[]
  notes: TopicNote[]
  indexFile: string
}

const props = defineProps<{ showAll?: boolean; lang?: string }>()
// generated data is keyed by language: { en: Topic[], fa: Topic[] }
const allTopics = topicsData as unknown as Record<string, Topic[]>
const { localeIndex } = useData()
const lang = computed(() => props.lang || (localeIndex.value === 'fa' ? 'fa' : 'en'))
const topics = computed<Topic[]>(() => allTopics[lang.value] ?? allTopics.en ?? [])
const isFa = computed(() => lang.value === 'fa')

// `show-all` duplicates this component on /topics: keep its tab state isolated
const activeSlug = ref<string>('')
const active = computed(() => topics.value.find((t) => t.slug === activeSlug.value) ?? topics.value[0])
const activeKey = computed(() => activeSlug.value || topics.value[0]?.slug || '')

const chapters = computed(() =>
  (active.value?.notes ?? []).filter((n) => !n.style)
)

function select(slug: string) {
  activeSlug.value = slug
}

function shortTitle(title: string) {
  return title.replace(/^CSharp Pro$/, 'C#').replace(/^DotnetNet Aspire$/, '.NET Aspire')
}

/** Map a wikilink file name from the index to the generated page URL. */
function topicNoteUrl(topic: Topic, fileBase: string): string {
  const hit = topic.notes.find((n) => n.fileBase.toLowerCase() === fileBase.toLowerCase())
  if (hit) return withBase(hit.url)
  const slug = fileBase
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return withBase(`${topic.url}${slug}.html`)
}

function noteLabel(topic: Topic, fileBase: string): string {
  const hit = topic.notes.find((n) => n.fileBase.toLowerCase() === fileBase.toLowerCase())
  if (hit) return hit.chapter !== null ? `${String(hit.chapter).padStart(2, '0')} · ${hit.title}` : hit.title
  return fileBase
}

const text = computed(() =>
  isFa.value
    ? { open: 'مشاهده‌ی موضوع', notes: 'یادداشت', sections: 'بخش', topics: 'موضوع‌ها' }
    : { open: 'Open topic →', notes: 'notes', sections: 'sections', topics: 'Topics' }
)
</script>

<template>
  <section class="vp-topic-tabs" :class="{ 'vp-topic-tabs--all': props.showAll }">
    <div class="vp-topic-tabs__bar" role="tablist" :aria-label="text.topics">
      <button
        v-for="t in topics"
        :key="t.slug"
        class="vp-topic-tabs__tab"
        :class="{ 'is-active': t.slug === activeKey }"
        role="tab"
        :aria-selected="t.slug === activeKey"
        :title="`${t.title} · ${t.noteCount} ${text.notes}`"
        @click="select(t.slug)"
      >
        {{ shortTitle(t.title) }}
      </button>
    </div>

    <div v-if="active" class="vp-topic-tabs__panel" role="tabpanel">
      <header class="vp-topic-tabs__head">
        <div>
          <h2 class="vp-topic-tabs__title">{{ active.title }}</h2>
          <p v-if="active.summary" class="vp-topic-tabs__summary">{{ active.summary }}</p>
        </div>
        <a class="vp-topic-tabs__open" :href="withBase(active.url)">
          {{ text.open }}
        </a>
      </header>

      <div class="vp-topic-tabs__meta">
        <span>{{ active.noteCount }} {{ text.notes }}</span>
        <span v-if="active.sections.length">· {{ active.sections.length }} {{ text.sections }}</span>
      </div>

      <template v-if="active.sections.length">
        <section
          v-for="(s, si) in active.sections"
          :key="si"
          class="vp-topic-tabs__section"
        >
          <h3 class="vp-topic-tabs__section-title">{{ s.title }}</h3>
          <div class="vp-topic-tabs__grid">
            <a
              v-for="(name, ni) in s.notes"
              :key="ni"
              class="vp-topic-tabs__card"
              :href="topicNoteUrl(active, name)"
            >
              {{ noteLabel(active, name) }}
            </a>
          </div>
        </section>
      </template>

      <template v-else>
        <div class="vp-topic-tabs__grid">
          <a
            v-for="n in chapters"
            :key="n.url"
            class="vp-topic-tabs__card"
            :href="withBase(n.url)"
          >
            {{ n.chapter !== null ? `${String(n.chapter).padStart(2, '0')} · ` : '' }}{{ n.title }}
          </a>
        </div>
      </template>
    </div>
  </section>
</template>
