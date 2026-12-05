<script setup lang="ts">
import { SmartLink } from '@templates/core'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from './AppIcon.vue'
import type { IconName } from './icons'

/** Friendly "nothing here yet" panel (empty cart, empty wishlist…). */
defineProps<{ icon: IconName; title: string; text?: string; action?: { label: string; href: string } }>()
</script>

<template>
  <div class="relative isolate overflow-hidden rounded-panel bg-tint-soft px-6 py-14 text-center md:py-20">
    <ThemeDonut class="absolute top-8 right-[10%] w-12 md:w-16" />
    <SparkleStar :size="18" twinkle class="absolute bottom-10 left-[14%] text-primary" />
    <span class="mx-auto grid size-20 place-items-center rounded-full bg-primary text-on-primary shadow-card md:size-24">
      <AppIcon :name="icon" :size="36" />
    </span>
    <p class="mt-6 text-[18px] font-extrabold md:text-[22px]">{{ title }}</p>
    <p v-if="text" class="mx-auto mt-2 max-w-md text-[13px] leading-[2] text-ink-muted md:text-[15px]">{{ text }}</p>
    <SmartLink
      v-if="action"
      :to="action.href"
      class="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-bold text-on-primary transition hover:shadow-card"
    >
      {{ action.label }}
      <AppIcon name="arrow-left" :size="18" />
    </SmartLink>
  </div>
</template>
