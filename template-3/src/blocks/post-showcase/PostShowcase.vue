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

/* newest first; on an article page, leave the article being read out */
const posts = computed(() =>
  [...catalog.value.posts]
    .filter((p) => p.slug !== route.params.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3),
)
const href = (slug: string) => `${props.basePath.replace(/\/$/, '')}/${slug}`
</script>

<template>
  <section v-if="posts.length" class="page-container">
    <SectionHeader :title="title" :view-more="viewMore" />
    <div class="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 md:mt-10 md:gap-6 lg:grid-cols-[minmax(0,0.87fr)_minmax(0,1fr)] lg:gap-[45px] xl:mt-[92px] xl:px-12">
      <PostCard :post="posts[0]!" :href="href(posts[0]!.slug)" :read-label="readLabel" />
      <div v-if="posts.length > 1" class="grid gap-4 md:gap-6 xl:gap-[34px]">
        <PostCard v-for="p in posts.slice(1)" :key="p.id" :post="p" :href="href(p.slug)" layout="row" :read-label="readLabel" />
      </div>
    </div>
  </section>
</template>
