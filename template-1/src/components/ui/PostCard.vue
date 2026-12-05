<script setup lang="ts">
import { formatDayMonth, SmartLink, type Post } from '@templates/core'
import AppIcon from './AppIcon.vue'

defineProps<{ post: Post; href: string }>()
</script>

<template>
  <SmartLink :to="href" class="group flex h-full flex-col rounded-card bg-surface p-2.5 shadow-card md:p-3">
    <div class="aspect-[16/10] overflow-hidden rounded-media">
      <img :src="post.cover" :alt="post.title" loading="lazy" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div class="flex flex-1 items-end gap-3 px-2 pt-4 pb-2 md:px-3 md:pt-5">
      <div class="min-w-0 flex-1">
        <h3 class="line-clamp-2 text-[14px] leading-[1.85] font-bold md:text-[15px]">{{ post.title }}</h3>
        <p class="mt-2 text-[12px] text-ink-muted md:text-[13px]">{{ formatDayMonth(post.date) }}</p>
      </div>
      <span class="grid size-10 shrink-0 place-items-center rounded-chip bg-primary text-on-primary transition-transform duration-200 group-hover:-translate-x-1 md:size-11" aria-hidden="true">
        <AppIcon name="arrow-left" :size="20" />
      </span>
    </div>
  </SmartLink>
</template>
