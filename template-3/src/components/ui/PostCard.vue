<script setup lang="ts">
import { formatDate, SmartLink, type Post } from '@templates/core'
import AppIcon from './AppIcon.vue'

/** Blog card: `stack` = image on top (big card, grids); `row` = image at the start, text beside it. */
withDefaults(defineProps<{ post: Post; href: string; layout?: 'stack' | 'row'; readLabel?: string }>(), { layout: 'stack', readLabel: 'ادامه مطلب' })
</script>

<template>
  <article
    class="group relative flex h-full rounded-card bg-surface shadow-soft ring-1 ring-line/70 transition-shadow hover:shadow-card"
    :class="layout === 'stack' ? 'flex-col p-3 md:p-[26px]' : 'items-stretch gap-4 p-3 md:gap-6 md:p-[18px]'"
  >
    <div class="shrink-0 overflow-hidden" :class="layout === 'stack' ? 'aspect-[2.6/1] rounded-tile' : 'aspect-[1.7/1] w-[38%] rounded-[14px] md:w-[200px]'">
      <img :src="post.cover" :alt="post.title" loading="lazy" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div class="flex min-w-0 flex-1 flex-col" :class="layout === 'stack' ? 'px-1 pt-4 md:pt-6' : 'py-1 md:py-1.5'">
      <h3 class="line-clamp-2 leading-[1.75] font-bold" :class="layout === 'stack' ? 'text-[15px] md:text-[18px]' : 'text-[13.5px] md:text-[16px]'">
        <SmartLink :to="href" class="after:absolute after:inset-0 after:rounded-card hover:text-primary">{{ post.title }}</SmartLink>
      </h3>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-3 md:pt-4">
        <span class="flex items-center gap-1.5 text-[11.5px] text-ink-muted md:text-[13px]">
          <AppIcon name="calendar" :size="16" />
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        </span>
        <span class="flex items-center gap-1 text-[12px] font-medium text-primary md:text-[14px]" aria-hidden="true">
          {{ readLabel }} <AppIcon name="chevron-left" :size="16" class="transition-transform group-hover:-translate-x-1" />
        </span>
      </div>
    </div>
  </article>
</template>
