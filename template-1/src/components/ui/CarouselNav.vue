<script setup lang="ts">
import AppIcon from './AppIcon.vue'

/**
 * Prev/next pair. Enabled buttons are filled, disabled ones outlined — so at the
 * start of a list it looks exactly like the design (filled ">" , outlined "<").
 * `accent` sits on cream, `ink` on the yellow panels.
 */
withDefaults(defineProps<{ canPrev: boolean; canNext: boolean; variant?: 'accent' | 'ink' }>(), { variant: 'accent' })
defineEmits<{ prev: []; next: [] }>()

const base =
  'flex size-11 items-center justify-center rounded-control border-2 transition duration-200 disabled:cursor-default md:size-[52px]'
</script>

<template>
  <div class="flex items-center gap-3.5" dir="rtl">
    <button
      type="button"
      aria-label="بعدی"
      :disabled="!canNext"
      :class="[
        base,
        variant === 'ink'
          ? canNext ? 'border-ink bg-ink text-canvas hover:opacity-85' : 'border-primary-line text-on-primary'
          : canNext ? 'border-accent bg-accent text-on-accent hover:brightness-95' : 'border-tint-soft bg-canvas text-accent/60',
      ]"
      @click="$emit('next')"
    >
      <AppIcon name="chevron-right" :size="20" />
    </button>
    <button
      type="button"
      aria-label="قبلی"
      :disabled="!canPrev"
      :class="[
        base,
        variant === 'ink'
          ? canPrev ? 'border-ink bg-ink text-canvas hover:opacity-85' : 'border-primary-line text-on-primary'
          : canPrev ? 'border-accent bg-accent text-on-accent hover:brightness-95' : 'border-tint-soft bg-canvas text-accent/60',
      ]"
      @click="$emit('prev')"
    >
      <AppIcon name="chevron-left" :size="20" />
    </button>
  </div>
</template>
