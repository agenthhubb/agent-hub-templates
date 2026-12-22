<script setup lang="ts">
import { RichText } from '@templates/core'

/**
 * Section title of the design: heavy ink with the `**bold**` words in green —
 * "جدیدترین **محصولات**".
 */
withDefaults(defineProps<{ title: string; as?: string; size?: 'md' | 'lg' }>(), { as: 'h2', size: 'lg' })
</script>

<template>
  <component :is="as" class="shrink-0 leading-[1.5] font-black text-heading [--emphasis:var(--theme-primary)]" :class="size === 'lg' ? 'text-[19px] md:text-[23px] xl:text-[26px]' : 'text-[17px] md:text-[20px]'">
    <RichText as="span" :text="title" />
  </component>
</template>
