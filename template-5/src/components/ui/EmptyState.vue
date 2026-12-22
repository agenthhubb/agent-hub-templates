<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import type { IconName } from './icons'
import TailButton from './TailButton.vue'

/** "Nothing here yet" panel (empty cart, wishlist, compare…): a mint icon circle on the grey panel. */
defineProps<{ icon: IconName; title: string; text?: string; action?: { label: string; href: string } }>()
</script>

<template>
  <div class="relative isolate overflow-hidden rounded-panel bg-mist px-6 py-14 text-center md:py-20">
    <span class="absolute -top-20 -left-20 -z-10 size-60 rounded-full bg-mint/70" aria-hidden="true" />
    <span class="absolute -right-12 -bottom-24 -z-10 size-64 rounded-full bg-mint/40" aria-hidden="true" />
    <span class="mx-auto grid size-20 place-items-center rounded-full bg-mint text-primary ring-8 ring-mint-line/50 md:size-24">
      <AppIcon :name="icon" :size="38" />
    </span>
    <p class="mt-7 text-[18px] font-black text-heading md:text-[22px]">{{ title }}</p>
    <p v-if="text" class="mx-auto mt-2 max-w-md text-[13px] leading-[2] text-ink/70 md:text-[15px]">{{ text }}</p>
    <TailButton v-if="action" class="mt-7" :label="action.label" :href="action.href" size="lg" />
  </div>
</template>
