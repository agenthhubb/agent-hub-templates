<script setup lang="ts">
import { useCarousel, useCatalog } from '@templates/core'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import CarouselNav from '@/components/ui/CarouselNav.vue'
import PostCard from '@/components/ui/PostCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ViewAllLink from '@/components/ui/ViewAllLink.vue'
import type { PostCarouselProps } from '.'

const props = defineProps<PostCarouselProps>()
const catalog = useCatalog()
const route = useRoute()
/** on an article page, the article itself is left out ("related" reading) */
const posts = computed(() => catalog.value.posts.filter((p) => p.slug !== route.params.slug).slice(0, props.limit))
const postHref = (slug: string) => `${props.basePath.replace(/\/$/, '')}/${slug}`
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section class="page-container">
    <div class="flex items-end justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
      <SectionHeading :title="title" />
      <CarouselNav class="hidden md:flex" :can-prev="canPrev" :can-next="canNext" @prev="prev" @next="next" />
      <ViewAllLink class="justify-self-end" :label="viewAll.label" :href="viewAll.href" />
    </div>

    <ul ref="track" class="post-track scrollbar-none bleed-x mt-6 flex snap-x snap-mandatory overflow-x-auto pb-8 md:mt-10 lg:mx-0 lg:px-0 xl:mt-[50px]">
      <li v-for="post in posts" :key="post.id" class="post-item shrink-0 snap-start">
        <PostCard :post="post" :href="postHref(post.slug)" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.post-track {
  --per: 1.2;
  --gap: 0.875rem;
  gap: var(--gap);
  margin-bottom: -2rem;
}
.post-item {
  width: calc((100% - (var(--per) - 1) * var(--gap)) / var(--per));
}
@media (width >= 40rem) {
  .post-track { --per: 2.2; }
}
@media (width >= 48rem) {
  .post-track { --per: 2.5; --gap: 1.5rem; }
}
@media (width >= 64rem) {
  .post-track { --per: 3; }
}
@media (width >= 80rem) {
  .post-track { --per: 4; --gap: 34px; }
}
</style>
