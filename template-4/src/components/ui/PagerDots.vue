<script setup lang="ts">
import { toFaDigits } from '@templates/core'

/**
 * The design's pager: the current page is a long pill, the others small dots.
 * `accent`: orange pill on pale dots; `primary`: green pill on grey-green dots;
 * `onDark`: orange pill on translucent dots (dark panels).
 */
withDefaults(defineProps<{ count: number; current: number; tone?: 'accent' | 'primary' | 'onDark'; size?: 'md' | 'sm'; label?: string }>(), { tone: 'accent', size: 'md', label: 'صفحه‌های اسلایدر' })
defineEmits<{ go: [index: number] }>()
</script>

<template>
  <div v-if="count > 1" class="flex items-center justify-center gap-1" role="group" :aria-label="label">
    <button
      v-for="i in count"
      :key="i"
      type="button"
      class="group grid h-6 place-items-center px-[3px]"
      :aria-label="`صفحهٔ ${toFaDigits(i)}`"
      :aria-current="i - 1 === current ? 'true' : undefined"
      @click="$emit('go', i - 1)"
    >
      <span
        class="block rounded-full transition-all duration-300"
        :class="[
          size === 'md' ? 'h-3 md:h-[15px]' : 'h-2 md:h-2.5',
          size === 'md' ? (i - 1 === current ? 'w-10 md:w-12' : 'w-3 md:w-[15px]') : i - 1 === current ? 'w-7 md:w-8' : 'w-2 md:w-2.5',
          tone === 'primary' && (i - 1 === current ? 'bg-primary' : 'bg-primary-soft group-hover:bg-smoke'),
          tone === 'accent' && (i - 1 === current ? 'bg-accent' : 'bg-accent/25 group-hover:bg-accent/45'),
          tone === 'onDark' && (i - 1 === current ? 'bg-accent' : 'bg-white/30 group-hover:bg-white/50'),
        ]"
      />
    </button>
  </div>
</template>
