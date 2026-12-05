<script setup lang="ts">
import { formatNumber, formatRelative, type Review } from '@templates/core'
import AppIcon from './AppIcon.vue'

/**
 * One review: avatar | text | rating. Goes side by side when the row itself is wide enough
 * (container query), so it works in a full-width panel and in a narrow product column alike.
 * `compact` uses the date instead of the role (product page).
 */
withDefaults(defineProps<{ review: Review; compact?: boolean }>(), { compact: false })
</script>

<template>
  <div class="@container">
  <div class="flex flex-col gap-4 @xl:flex-row @xl:items-center @xl:gap-0">
    <div class="flex shrink-0 items-center gap-3 @xl:w-[210px] @xl:pe-6" :class="{ '@xl:w-[190px]': compact }">
      <img v-if="review.avatar" :src="review.avatar" alt="" class="size-11 rounded-full md:size-[53px]" :class="{ 'md:size-11': compact }" />
      <div class="min-w-0">
        <p class="truncate text-[15px] font-bold md:text-[17px]" :class="{ 'md:text-[15px]': compact }">{{ review.author }}</p>
        <p class="mt-1 truncate text-[12px] text-ink-muted md:text-[14px]" :class="{ 'md:text-[13px]': compact }">
          {{ compact && review.date ? formatRelative(review.date) : review.role }}
        </p>
      </div>
    </div>
    <span class="hidden h-[52px] w-px shrink-0 bg-primary/80 @xl:block" aria-hidden="true" />
    <p class="flex-1 text-[13px] leading-[1.95] text-ink-muted @xl:px-9 md:text-[15px] xl:text-[16px]" :class="{ 'xl:text-[14px]': compact }">
      {{ review.text }}
    </p>
    <span class="hidden h-[52px] w-px shrink-0 bg-primary/80 @xl:block" aria-hidden="true" />
    <p class="flex shrink-0 items-center gap-2 text-[14px] font-bold @xl:ps-7 md:text-[15px]">
      <AppIcon name="flower" :size="22" class="text-rating" />
      {{ formatNumber(review.rating) }} از {{ formatNumber(5) }}
    </p>
  </div>
  </div>
</template>
