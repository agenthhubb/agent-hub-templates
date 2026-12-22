<script setup lang="ts">
import { useCatalog, useCurrentPost } from '@templates/core'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import PostCard from '@/components/ui/PostCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { PostShowcaseProps } from '.'

const props = defineProps<PostShowcaseProps>()
const catalog = useCatalog()
const route = useRoute()
const current = useCurrentPost()
/* on an article page, leave the article itself out */
const posts = computed(() => {
  const all = [...catalog.value.posts].sort((a, b) => b.date.localeCompare(a.date))
  const skip = route.params.slug && current.value ? current.value.id : null
  return all.filter((p) => p.id !== skip).slice(0, props.limit)
})
const href = (slug: string) => `${props.basePath.replace(/\/$/, '')}/${slug}`
const tagHref = (tag?: string) => (tag ? `${props.basePath.replace(/\/$/, '')}?tag=${encodeURIComponent(tag)}` : undefined)

const track = ref<HTMLElement | null>(null)
const { pages, page, go, canPrev, canNext } = usePagedCarousel(track)
</script>

<template>
  <section class="page-container">
    <div class="rounded-panel bg-mist px-4 pt-6 pb-5 sm:px-6 md:px-8 md:pt-9 md:pb-8 xl:px-11 xl:pt-[46px] xl:pb-[50px]">
      <SectionHeader :title="title" :view-more="viewMore" :arrows="pages > 1" :can-prev="canPrev" :can-next="canNext" @prev="go(page - 1)" @next="go(page + 1)" />
      <ul
        ref="track"
        class="scrollbar-none -mx-2 mt-5 grid snap-x snap-mandatory auto-cols-[calc((100%-0.75rem)/1.45)] grid-flow-col gap-3 scroll-px-2 overflow-x-auto px-2 py-2 min-[480px]:auto-cols-[calc((100%-1rem)/2)] min-[480px]:gap-4 md:mt-8 md:auto-cols-[calc((100%-2.5rem)/3)] md:gap-5 lg:auto-cols-[calc((100%-4.5rem)/4)] lg:gap-6 xl:mt-10"
        aria-label="مقاله‌ها"
      >
        <li v-for="p in posts" :key="p.id" class="snap-start"><PostCard :post="p" :href="href(p.slug)" :tag-href="tagHref(p.tags?.[0])" /></li>
      </ul>
    </div>
  </section>
</template>
