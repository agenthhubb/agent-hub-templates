<script setup lang="ts">
import { useId } from 'vue'

/** The design's grid of tiny arrowheads, drawn as an SVG pattern that fills its box. */
withDefaults(defineProps<{ gap?: number; size?: number; down?: boolean }>(), { gap: 24, size: 1, down: false })
const id = `tri-${useId()}`
</script>

<template>
  <svg class="pointer-events-none" aria-hidden="true">
    <defs>
      <pattern :id="id" :width="gap" :height="gap" patternUnits="userSpaceOnUse">
        <path :transform="`translate(${gap / 2} ${gap / 2}) scale(${size}${down ? ' -1' : ''})`" d="M0 -4.6 4.2 3.6 0 1.6-4.2 3.6Z" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${id})`" />
  </svg>
</template>
