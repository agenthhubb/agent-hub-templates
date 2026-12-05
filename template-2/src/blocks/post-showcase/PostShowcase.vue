<script setup lang="ts">
import { formatDayMonth, SmartLink, useCatalog } from '@templates/core'
import { computed } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import ViewMoreLink from '@/components/ui/ViewMoreLink.vue'
import type { PostShowcaseProps } from '.'

const props = defineProps<PostShowcaseProps>()
const catalog = useCatalog()
const posts = computed(() => [...catalog.value.posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3))
const href = (slug: string) => `${props.basePath.replace(/\/$/, '')}/${slug}`
</script>

<template>
  <section class="page-container">
    <div class="flex items-start justify-between gap-4">
      <div>
        <SectionTitle :title="title" size="md" />
        <p class="mt-2 max-w-xl text-[13px] leading-[2] text-ink/75 md:text-[14px]">{{ text }}</p>
      </div>
      <div class="hidden sm:block"><ViewMoreLink :label="viewMore.label" :href="viewMore.href" /></div>
    </div>

    <div v-if="posts.length" class="mt-7 grid gap-5 md:mt-9 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)] xl:gap-6">
      <!-- featured -->
      <article class="group flex flex-col rounded-panel bg-surface p-3 shadow-soft md:p-4">
        <SmartLink :to="href(posts[0]!.slug)" class="block aspect-[16/9] overflow-hidden rounded-[20px]">
          <img :src="posts[0]!.cover" :alt="posts[0]!.title" loading="lazy" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </SmartLink>
        <div class="flex flex-1 flex-col px-2 pt-5 pb-2 md:px-3">
          <h3 class="text-[16px] leading-[1.8] font-bold md:text-[18px]"><SmartLink :to="href(posts[0]!.slug)" class="hover:text-primary">{{ posts[0]!.title }}</SmartLink></h3>
          <p class="mt-2 line-clamp-2 text-[13px] leading-[2] text-ink/70">{{ posts[0]!.excerpt }}</p>
          <div class="mt-auto flex items-center justify-between pt-5">
            <span class="text-[12px] text-ink-muted">{{ formatDayMonth(posts[0]!.date) }}</span>
            <SmartLink :to="href(posts[0]!.slug)" class="inline-flex h-10 items-center rounded-chip bg-espresso px-6 text-[12px] font-medium text-white transition hover:opacity-90">{{ readLabel }}</SmartLink>
          </div>
        </div>
      </article>

      <!-- side -->
      <div class="grid gap-5 xl:gap-6">
        <article v-for="post in posts.slice(1)" :key="post.id" class="group flex gap-4 rounded-panel bg-surface p-3 shadow-soft md:p-4">
          <SmartLink :to="href(post.slug)" class="aspect-[1.1] w-[42%] shrink-0 overflow-hidden rounded-[18px] sm:w-[44%]">
            <img :src="post.cover" :alt="post.title" loading="lazy" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </SmartLink>
          <div class="flex min-w-0 flex-1 flex-col py-1 md:py-3">
            <h3 class="line-clamp-2 text-[13px] leading-[1.8] font-bold md:text-[15px]"><SmartLink :to="href(post.slug)" class="hover:text-primary">{{ post.title }}</SmartLink></h3>
            <p class="mt-2 line-clamp-2 text-[12px] leading-[2] text-ink/65 md:text-[13px]">{{ post.excerpt }}</p>
            <SmartLink :to="href(post.slug)" class="mt-auto inline-flex h-9 w-fit items-center rounded-chip bg-espresso px-5 text-[12px] font-medium text-white transition hover:opacity-90 md:h-10 md:px-7">{{ readLabel }}</SmartLink>
          </div>
        </article>
      </div>
    </div>
    <ViewMoreLink :label="viewMore.label" :href="viewMore.href" class="mt-6 sm:hidden" />
  </section>
</template>
