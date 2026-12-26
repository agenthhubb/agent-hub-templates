<script setup lang="ts">
import { formatDate, useCatalog } from '@templates/core'
import { computed, ref, watch } from 'vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { ArticleCardsProps } from '.'

const props = defineProps<ArticleCardsProps>()
const catalog = useCatalog()
const tag = ref('')
const shown = ref(props.limit)
watch([() => props.limit, tag], () => (shown.value = props.limit))
const tags = computed(() => [...new Set(catalog.value.posts.flatMap((p) => p.tags ?? []))])
const all = computed(() => [...catalog.value.posts].sort((a, b) => b.date.localeCompare(a.date)).filter((p) => !tag.value || p.tags?.includes(tag.value)))
const posts = computed(() => all.value.slice(0, shown.value))
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" :as="pageTitle ? 'h1' : 'h2'" />
    <div v-if="filters" class="scrollbar-none -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 md:justify-center" role="group" aria-label="موضوع مقاله‌ها"><button v-for="t in ['', ...tags]" :key="t" type="button" class="h-11 shrink-0 rounded-btn border px-4 text-sm font-medium transition-colors" :class="tag === t ? 'border-primary bg-highlight font-bold text-gold-ink' : 'border-line hover:border-primary'" :aria-pressed="tag === t" @click="tag = t">{{ t || 'همه' }}</button></div>
    <ul class="mt-7 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="p in posts" :key="p.id" class="group relative">
        <PhotoBox :src="p.cover" class="zoom aspect-[356/214] rounded-card" />
        <h3 class="mt-4 line-clamp-2 text-[1.0625rem] leading-8 font-extrabold transition-colors group-hover:text-gold-ink"><RouterLink :to="`/mag/${p.slug}`" class="after:absolute after:inset-0">{{ p.title }}</RouterLink></h3>
        <p class="mt-1.5 flex items-center gap-2 text-[0.8125rem] text-ink-muted"><time :datetime="p.date">{{ formatDate(p.date) }}</time><i class="h-3.5 w-0.5 bg-primary" />{{ p.author }}</p>
        <p v-if="excerpt" class="mt-2.5 line-clamp-3 text-sm leading-7 text-ink-muted">{{ p.excerpt }}</p>
      </li>
    </ul>
    <div v-if="(stepLabel && shown < all.length) || moreLabel" class="mt-8 text-center"><BtnLink v-if="stepLabel && shown < all.length" :label="stepLabel" tone="line" icon="plus" @click="shown += 3" /><BtnLink v-else-if="moreLabel" :to="moreHref" :label="moreLabel" tone="line" /></div>
  </section>
</template>

<style scoped>
.zoom :deep(img) { transition: transform 0.5s; }
@media (hover: hover) { .group:hover .zoom :deep(img) { transform: scale(1.04); } }
</style>
