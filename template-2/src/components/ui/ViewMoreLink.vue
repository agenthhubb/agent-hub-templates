<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'

/** Dark square arrow + two-line label ("مشاهده محصولات بیشتر"). */
defineProps<{ label: string; href: string }>()
</script>

<template>
  <SmartLink :to="href" class="group inline-flex shrink-0 items-center gap-3 md:gap-4">
    <span class="grid size-12 place-items-center rounded-control bg-espresso text-white transition-transform duration-200 group-hover:-translate-x-1 md:size-16 md:rounded-[18px]">
      <AppIcon name="arrow-left" :size="22" />
    </span>
    <span class="max-w-[9.5em] text-[13px] leading-[1.7] font-extrabold md:text-[15px]">{{ label }}</span>
  </SmartLink>
</template>
