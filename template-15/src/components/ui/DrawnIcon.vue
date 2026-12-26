<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useInView } from '@/composables/useInView'

/** Line icons that draw themselves when they appear, and again each time `play` changes. */
const props = defineProps<{ name: string; play?: number }>()
const svg = ref<SVGElement | null>(null)
const seen = useInView(svg, { once: true, threshold: 0.6 })

const SPARK = 'M0-6.5C.8-2.2 2.2-.8 6.5 0 2.2.8.8 2.2 0 6.5-.8 2.2-2.2.8-6.5 0-2.2-.8-.8-2.2 0-6.5Z'
const shapes: Record<string, { lines: string[]; sparks: Array<[number, number, number]> }> = {
  copilot: { lines: ['M14 26a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H30l-9 7v-7h-1a6 6 0 0 1-6-6Z', 'M25 33v5M39 33v5'], sparks: [[50, 13, 1]] },
  mind: { lines: ['M22 57v-9c-6-4-10-10-10-18C12 18 21 9 32 9s19 8 20 18l5 10c.7 1.5-.2 3-2 3h-3v6a5 5 0 0 1-5 5h-6v6'], sparks: [[29, 27, 1.15], [41, 35, 0.7]] },
  cost: { lines: ['M8 22l15 15 9-9 22 22', 'M54 35v15H39'], sparks: [[34, 12, 1], [49, 19, 0.65]] },
  sales: { lines: ['M8 49l16-16 9 9 21-23', 'M39 18h16v16'], sparks: [[15, 18, 1], [28, 12, 0.6]] },
  server: { lines: ['M12 16c0-4 9-7 20-7s20 3 20 7-9 7-20 7-20-3-20-7Z', 'M12 16v32c0 4 8 7 18 7', 'M12 32c0 4 7 6.5 16 7', 'M52 16v12'], sparks: [[40, 38, 0.8], [50, 49, 1.15]] },
  update: { lines: ['M18 9h28a9 9 0 0 1 9 9v28a9 9 0 0 1-9 9H18a9 9 0 0 1-9-9V18a9 9 0 0 1 9-9Z', 'M21 30a11.5 11.5 0 0 1 21-4l2 3m0-8v8h-8', 'M43 34a11.5 11.5 0 0 1-21 4l-2-3m0 8v-8h8'], sparks: [] },
}
const shape = shapes[props.name] ?? shapes.copilot!

function draw() {
  if (!svg.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  svg.value.querySelectorAll('.line').forEach((el, i) => el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, delay: i * 180, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'backwards' }))
  svg.value.querySelectorAll('.spark').forEach((el, i) => el.animate([{ transform: 'scale(0) rotate(-90deg)' }, { transform: 'scale(1.25)', offset: 0.7 }, { transform: 'none' }], { duration: 650, delay: 500 + i * 160, easing: 'ease-out', fill: 'backwards' }))
}
watch(seen, (on) => on && draw())
watch(() => props.play, draw)
onMounted(() => seen.value && draw())
</script>

<template>
  <svg ref="svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-for="d in shape.lines" :key="d" class="line" :d="d" pathLength="1" stroke-dasharray="1" />
    <g v-for="([x, y, s], i) in shape.sparks" :key="i" :transform="`translate(${x} ${y}) scale(${s})`"><path class="spark" :d="SPARK" stroke-width="3" /></g>
  </svg>
</template>

<style scoped>
.spark { transform-box: fill-box; transform-origin: center; }
</style>
