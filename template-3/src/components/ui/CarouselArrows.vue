<script setup lang="ts">
import AppIcon from './AppIcon.vue'

/**
 * Previous / next buttons. `outline`: white outlined squares on a red panel;
 * `plain`: bare chevrons; `light`: bare white chevrons. In RTL "previous" points right.
 */
withDefaults(defineProps<{ canPrev: boolean; canNext: boolean; variant?: 'outline' | 'plain' | 'light'; label?: string }>(), { variant: 'outline', label: '' })
defineEmits<{ prev: []; next: [] }>()
</script>

<template>
  <div class="flex gap-3 md:gap-4" :aria-label="label || undefined" role="group">
    <button
      v-for="dir in ['prev', 'next'] as const"
      :key="dir"
      type="button"
      class="grid shrink-0 place-items-center transition disabled:cursor-default disabled:opacity-40"
      :class="{
        'size-10 rounded-control border-[1.5px] border-on-primary/90 text-on-primary hover:bg-on-primary hover:text-primary disabled:hover:bg-transparent disabled:hover:text-on-primary md:size-[54px]': variant === 'outline',
        'size-10 rounded-full text-ink hover:bg-mist': variant === 'plain',
        'size-10 rounded-full text-on-primary hover:bg-on-primary/15': variant === 'light',
      }"
      :disabled="dir === 'prev' ? !canPrev : !canNext"
      :aria-label="dir === 'prev' ? 'قبلی' : 'بعدی'"
      @click="dir === 'prev' ? $emit('prev') : $emit('next')"
    >
      <AppIcon :name="dir === 'prev' ? 'chevron-right' : 'chevron-left'" :size="variant === 'outline' ? 22 : 26" />
    </button>
  </div>
</template>
