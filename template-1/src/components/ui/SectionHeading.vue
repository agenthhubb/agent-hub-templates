<script setup lang="ts">
import { RichText } from '@templates/core'

/** Title with the short accent dash above its start (green on cream, white on yellow panels). */
withDefaults(defineProps<{ title: string; tone?: 'accent' | 'light'; as?: string }>(), { tone: 'accent', as: 'h2' })
</script>

<template>
  <div class="relative inline-block pt-3">
    <span
      class="absolute start-0 top-0 h-[6px] w-[22px] rounded-full"
      :class="tone === 'light' ? 'bg-white' : 'bg-accent'"
      aria-hidden="true"
    />
    <RichText :as="as" :text="title" class="text-[20px] font-medium leading-tight md:text-[24px] xl:text-[26px]"
      :class="tone === 'light' ? 'text-on-primary' : 'text-ink'" />
  </div>
</template>
