<script setup lang="ts">
/**
 * ReadingProgress — a thin progress bar at the top of the page showing how
 * far the reader has scrolled through the article. Rendered only on doc
 * pages (the default theme adds class `Layout`; home pages hide it via CSS).
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'

const progress = ref(0)
let ticking = false

function compute() {
  ticking = false
  if (typeof document === 'undefined') return
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  const y = doc.scrollTop || document.body.scrollTop || 0
  progress.value = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0
}

function onScroll() {
  if (ticking) return
  ticking = true
  window.requestAnimationFrame(compute)
}

onMounted(() => {
  compute()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <div class="lp-reading-progress" role="progressbar" aria-label="Reading progress" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(progress)">
    <div class="lp-reading-progress__bar" :style="{ width: progress + '%' }" />
  </div>
</template>
