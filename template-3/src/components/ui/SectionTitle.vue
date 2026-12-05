<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed } from 'vue'

/**
 * Section title of the design: a red bar at the start, the first line bold and
 * the second line (after a line break) lighter and muted — "محصولات / تخفیف‌دار".
 * `**word**` in the first line renders bold.
 */
const props = withDefaults(defineProps<{ title: string; as?: string; size?: 'md' | 'lg' }>(), { as: 'h2', size: 'lg' })
const lines = computed(() => props.title.split('\n'))
const head = computed(() => lines.value[0] ?? '')
const sub = computed(() => lines.value.slice(1).join(' '))
</script>

<template>
  <component :is="as" class="relative flex shrink-0 flex-col justify-center ps-4 md:ps-5" :class="sub ? 'min-h-12 md:min-h-[3.4rem]' : 'min-h-8 md:min-h-10'">
    <span class="absolute inset-y-0 start-0 w-[5px] rounded-full bg-primary md:w-1.5" aria-hidden="true" />
    <RichText
      as="span"
      :text="head"
      class="leading-[1.45] font-black text-ink"
      :class="size === 'lg' ? 'text-[17px] md:text-[20px] xl:text-[22px]' : 'text-[16px] md:text-[18px] xl:text-[20px]'"
    />
    <span v-if="sub" class="leading-[1.45] font-normal text-ink/75" :class="size === 'lg' ? 'text-[14px] md:text-[16px] xl:text-[18px]' : 'text-[13px] md:text-[15px] xl:text-[16px]'">{{ sub }}</span>
  </component>
</template>
