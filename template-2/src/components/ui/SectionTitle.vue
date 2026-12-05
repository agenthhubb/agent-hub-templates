<script setup lang="ts">
import { RichText } from '@templates/core'

/** Bold section title. A line break in the text (\n) is kept, as in the design's two-line titles. */
withDefaults(defineProps<{ title: string; as?: string; size?: 'md' | 'lg' }>(), { as: 'h2', size: 'lg' })
</script>

<template>
  <RichText
    :as="as"
    :text="title"
    class="font-black whitespace-pre-line text-ink"
    :class="size === 'lg' ? 'text-[19px] leading-[1.75] md:text-[23px] xl:text-[26px]' : 'text-[17px] leading-[1.8] md:text-[19px] xl:text-[21px]'"
  />
</template>
