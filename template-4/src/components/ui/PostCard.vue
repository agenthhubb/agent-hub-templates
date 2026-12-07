<script setup lang="ts">
import { formatDate, SmartLink, toFaDigits, type Post } from '@templates/core'
import AppIcon from './AppIcon.vue'
import MixedText from './MixedText.vue'

/**
 * Blog cards of the design.
 * `feature`: the cover fills the card, a dark fade carries the white title and the orange date;
 * `row`: square thumbnail at the start, title, then the tag and reading-time pills;
 * `stack`: cover on top, pills, title and date (blog list).
 */
withDefaults(defineProps<{ post: Post; href: string; layout?: 'feature' | 'row' | 'stack' }>(), { layout: 'stack' })
</script>

<template>
  <!-- feature -->
  <article v-if="layout === 'feature'" class="group relative isolate flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-card bg-primary-deep md:min-h-[340px]">
    <img :src="post.cover" :alt="post.title" loading="lazy" class="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
    <span class="absolute inset-x-0 bottom-0 -z-10 h-[62%] bg-gradient-to-t from-black/80 via-black/45 to-transparent" aria-hidden="true" />
    <div class="p-5 md:px-[26px] md:pb-7">
      <h3 class="line-clamp-2 text-[15px] leading-[1.8] font-bold text-white md:text-[18px]">
        <SmartLink :to="href" class="after:absolute after:inset-0 hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8"><MixedText :text="post.title" /></SmartLink>
      </h3>
      <p class="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-accent md:mt-3 md:text-[14px]">
        <AppIcon name="calendar" :size="18" />
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
      </p>
    </div>
  </article>

  <!-- row -->
  <article v-else-if="layout === 'row'" class="group relative flex items-center gap-4 md:gap-[18px]">
    <div class="aspect-square w-[30%] max-w-[148px] shrink-0 overflow-hidden rounded-tile bg-mist">
      <img :src="post.cover" :alt="post.title" loading="lazy" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div class="min-w-0 flex-1">
      <h3 class="line-clamp-2 text-[13.5px] leading-[1.9] text-ink md:text-[15px]">
        <SmartLink :to="href" class="after:absolute after:inset-0 group-hover:text-heading"><MixedText :text="post.title" /></SmartLink>
      </h3>
      <div class="mt-3 flex flex-wrap gap-2 md:mt-[18px] md:gap-3">
        <span v-if="post.tags?.[0]" class="rounded-full bg-accent-pale px-3.5 py-1.5 text-[12px] text-accent-deep md:px-[18px] md:py-2 md:text-[13px]">{{ post.tags[0] }}</span>
        <span v-if="post.readMinutes" class="flex items-center gap-1.5 rounded-full bg-mist-strong px-3.5 py-1.5 text-[12px] text-ink/70 md:px-[18px] md:py-2 md:text-[13px]">
          <AppIcon name="clock" :size="16" /> {{ toFaDigits(post.readMinutes) }} دقیقه
        </span>
      </div>
    </div>
  </article>

  <!-- stack -->
  <article v-else class="group relative flex h-full flex-col rounded-card bg-surface p-3 shadow-soft ring-1 ring-line transition-shadow hover:shadow-card md:p-4">
    <div class="aspect-[1.6/1] overflow-hidden rounded-tile bg-mist">
      <img :src="post.cover" :alt="post.title" loading="lazy" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    <div class="flex flex-1 flex-col px-1 pt-4">
      <div class="flex flex-wrap gap-2">
        <span v-if="post.tags?.[0]" class="rounded-full bg-accent-pale px-3 py-1 text-[11.5px] text-accent-deep md:text-[12.5px]">{{ post.tags[0] }}</span>
        <span v-if="post.readMinutes" class="flex items-center gap-1 rounded-full bg-mist-strong px-3 py-1 text-[11.5px] text-ink/70 md:text-[12.5px]"><AppIcon name="clock" :size="14" /> {{ toFaDigits(post.readMinutes) }} دقیقه</span>
      </div>
      <h3 class="mt-3 line-clamp-2 text-[14.5px] leading-[1.8] font-bold md:text-[16px]">
        <SmartLink :to="href" class="after:absolute after:inset-0 after:rounded-card group-hover:text-heading"><MixedText :text="post.title" /></SmartLink>
      </h3>
      <p class="mt-2 line-clamp-2 text-[12.5px] leading-[1.9] text-ink-muted md:text-[13.5px]">{{ post.excerpt }}</p>
      <p class="mt-auto flex items-center gap-1.5 pt-4 text-[12px] font-medium text-accent md:text-[13px]">
        <AppIcon name="calendar" :size="16" />
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
      </p>
    </div>
  </article>
</template>
