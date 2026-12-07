<script setup lang="ts">
import { useCatalog } from '@templates/core'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PostCard from '@/components/ui/PostCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import type { PostShowcaseProps } from '.'

const props = defineProps<PostShowcaseProps>()
const catalog = useCatalog()
const route = useRoute()

/* newest first; on an article page the article itself is left out */
const posts = computed(() =>
  [...(catalog.value.posts ?? [])]
    .filter((p) => p.slug !== route.params.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3),
)
const href = (slug: string) => `${props.basePath.replace(/\/$/, '')}/${slug}`
</script>

<template>
  <section v-if="posts.length" class="page-container">
    <SectionHeader :title="title" :view-more="viewMore" />
    <div class="mt-7 grid grid-cols-[minmax(0,1fr)] gap-6 md:mt-10 lg:grid-cols-[minmax(0,669fr)_minmax(0,566fr)] lg:items-center lg:gap-[6%] xl:mt-[42px] xl:ps-[1.5%]">
      <PostCard :post="posts[0]!" :href="href(posts[0]!.slug)" layout="feature" class="lg:aspect-[669/391]" />
      <ul v-if="posts.length > 1" class="divide-y divide-line">
        <li v-for="p in posts.slice(1)" :key="p.id" class="py-5 first:pt-0 last:pb-0 md:py-6"><PostCard :post="p" :href="href(p.slug)" layout="row" /></li>
      </ul>
    </div>
  </section>
</template>
