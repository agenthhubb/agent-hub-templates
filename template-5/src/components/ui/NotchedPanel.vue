<script setup lang="ts">
import { useElementSize } from '@templates/core'
import { computed, ref } from 'vue'
import { notchedPath, type Notch } from '@/composables/notch'

/**
 * A panel whose outline is drawn as an SVG so it can carry the design's round
 * bite (where a circle button or badge sits). The fill is a CSS colour, so it
 * follows the theme or a banner's own colour. `notch` may be a function of the
 * panel's measured size. Content goes in the default slot.
 */
const props = withDefaults(defineProps<{ notch?: Notch | ((width: number, height: number) => Notch) | null; radius?: number; fill?: string; tag?: string }>(), {
  notch: null,
  radius: 26,
  fill: 'var(--theme-primary)',
  tag: 'div',
})

const root = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(root)
const d = computed(() => {
  const n = typeof props.notch === 'function' ? props.notch(width.value, height.value) : props.notch
  return notchedPath(width.value, height.value, props.radius, n)
})
</script>

<template>
  <component :is="tag" ref="root" class="relative isolate">
    <svg class="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible" aria-hidden="true">
      <path v-if="d" :d="d" :style="{ fill }" />
    </svg>
    <slot />
  </component>
</template>
