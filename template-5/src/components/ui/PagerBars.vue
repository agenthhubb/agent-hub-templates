<script setup lang="ts">
import { toFaDigits } from '@templates/core'

/**
 * The design's pager: short pale vertical bars, the current page a taller green one.
 */
withDefaults(defineProps<{ count: number; current: number; label?: string }>(), { label: 'صفحه‌های اسلایدر' })
defineEmits<{ go: [index: number] }>()
</script>

<template>
  <div v-if="count > 1" class="flex items-center justify-center" role="group" :aria-label="label">
    <button
      v-for="i in count"
      :key="i"
      type="button"
      class="group grid h-7 w-[13px] place-items-center"
      :aria-label="`صفحهٔ ${toFaDigits(i)}`"
      :aria-current="i - 1 === current ? 'true' : undefined"
      @click="$emit('go', i - 1)"
    >
      <span
        class="block rounded-full transition-all duration-300"
        :class="i - 1 === current ? 'h-[19px] w-[5px] bg-primary' : 'h-[12px] w-[3px] bg-mint-deep group-hover:bg-smoke'"
      />
    </button>
  </div>
</template>
