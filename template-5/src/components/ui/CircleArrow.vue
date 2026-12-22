<script setup lang="ts">
import AppIcon from './AppIcon.vue'

/**
 * Round outlined arrow of the section headers and sliders. `dir` is the visual
 * direction of the chevron; in RTL "left" moves forward.
 */
withDefaults(defineProps<{ dir: 'left' | 'right'; disabled?: boolean; label: string; size?: 'sm' | 'md' }>(), { disabled: false, size: 'md' })
defineEmits<{ click: [] }>()
</script>

<template>
  <button
    type="button"
    class="grid shrink-0 place-items-center rounded-full border transition"
    :class="[
      size === 'md' ? 'size-8 md:size-[34px]' : 'size-7',
      disabled ? 'cursor-default border-line text-smoke' : 'border-ink/60 text-ink hover:border-primary hover:bg-primary hover:text-on-primary',
    ]"
    :disabled="disabled"
    :aria-label="label"
    @click="$emit('click')"
  >
    <AppIcon :name="dir === 'left' ? 'chevron-left' : 'chevron-right'" :size="size === 'md' ? 15 : 13" />
  </button>
</template>
