<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'
import type { IconName } from './icons'

/** "Nothing here yet" panel (empty cart, wishlist, compare…). */
defineProps<{ icon: IconName; title: string; text?: string; action?: { label: string; href: string } }>()
</script>

<template>
  <div class="relative isolate overflow-hidden rounded-panel bg-mist px-6 py-14 text-center md:py-20">
    <span class="absolute -top-16 -left-16 -z-10 size-56 rounded-full bg-primary/[0.06]" aria-hidden="true" />
    <span class="absolute -right-10 -bottom-20 -z-10 size-64 rounded-full bg-accent/[0.05]" aria-hidden="true" />
    <span class="mx-auto grid size-20 place-items-center rounded-[22px] bg-surface text-heading shadow-card md:size-24">
      <AppIcon :name="icon" :size="38" />
    </span>
    <p class="mt-6 text-[18px] font-black md:text-[22px]">{{ title }}</p>
    <p v-if="text" class="mx-auto mt-2 max-w-md text-[13px] leading-[2] text-ink-muted md:text-[15px]">{{ text }}</p>
    <SmartLink
      v-if="action"
      :to="action.href"
      class="mt-7 inline-flex h-12 items-center gap-2 rounded-control bg-primary px-7 text-[14px] font-bold text-on-primary transition hover:brightness-95"
    >
      {{ action.label }}
      <AppIcon name="arrow-left" :size="18" />
    </SmartLink>
  </div>
</template>
