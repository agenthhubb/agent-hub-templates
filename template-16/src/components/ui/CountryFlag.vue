<script setup lang="ts">
import { computed, useId } from 'vue'

/** Round flags drawn in code: stripes come from the table, the rest from the template below. */
const props = withDefaults(defineProps<{ code: string; size?: number }>(), { size: 32 })
const id = useId()

const across: Record<string, string[]> = {
  de: ['#1d1d1b', '#d8232a', '#f6c500'], ru: ['#f4f5f6', '#2453a6', '#d52b1e'], hu: ['#ce2b37', '#f4f5f6', '#3f7f52'], nl: ['#ae1f2d', '#f4f5f6', '#21468b'],
  at: ['#d8232a', '#f4f5f6', '#d8232a'], pl: ['#f4f5f6', '#d4213d'], es: ['#c8232c', '#f7c325', '#f7c325', '#c8232c'],
}
const down: Record<string, string[]> = { fr: ['#21468b', '#f4f5f6', '#d8232a'], ro: ['#1f3f8f', '#f6cf1c', '#cf2030'], it: ['#1f8a4c', '#f4f5f6', '#d02b36'], be: ['#1d1d1b', '#f6d02f', '#d8232a'] }
const star = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const k = i % 2 ? r * 0.4 : r
    return `${(cx + Math.cos(a) * k).toFixed(2)},${(cy + Math.sin(a) * k).toFixed(2)}`
  }).join(' ')
const rows = computed(() => across[props.code])
const columns = computed(() => down[props.code])
</script>

<template>
  <svg viewBox="0 0 32 32" :width="size" :height="size" class="shrink-0 rounded-full" aria-hidden="true">
    <defs><clipPath :id="id"><circle cx="16" cy="16" r="16" /></clipPath></defs>
    <g :clip-path="`url(#${id})`">
      <template v-if="rows"><rect v-for="(c, i) in rows" :key="i" :y="(32 / rows.length) * i" width="32" :height="32 / rows.length + 0.3" :fill="c" /></template>
      <template v-else-if="columns"><rect v-for="(c, i) in columns" :key="i" :x="(32 / columns.length) * i" :width="32 / columns.length + 0.3" height="32" :fill="c" /></template>
      <template v-else-if="code === 'gb' || code === 'au'">
        <rect width="32" height="32" fill="#1f3a7d" />
        <g :transform="code === 'au' ? 'scale(.52)' : undefined">
          <path d="M0 0l32 32M32 0 0 32" stroke="#f4f5f6" stroke-width="6" /><path d="M0 0l32 32M32 0 0 32" stroke="#cf2030" stroke-width="2.2" />
          <path d="M16 0v32M0 16h32" stroke="#f4f5f6" stroke-width="9" /><path d="M16 0v32M0 16h32" stroke="#cf2030" stroke-width="5" />
        </g>
        <g v-if="code === 'au'" fill="#f4f5f6"><polygon :points="star(9, 24, 3.6)" /><polygon :points="star(23, 7, 2.2)" /><polygon :points="star(23, 25, 2.4)" /><polygon :points="star(18.5, 15, 2)" /><polygon :points="star(27.5, 13.5, 2)" /></g>
      </template>
      <template v-else-if="code === 'cn'"><rect width="32" height="32" fill="#d8232a" /><g fill="#f7d13c"><polygon :points="star(11, 14, 5.4)" /><polygon :points="star(19.5, 7.5, 1.9)" /><polygon :points="star(23, 11.5, 1.9)" /><polygon :points="star(23, 16.8, 1.9)" /><polygon :points="star(19.5, 21, 1.9)" /></g></template>
      <template v-else-if="code === 'tr'"><rect width="32" height="32" fill="#d8232a" /><circle cx="13" cy="16" r="7" fill="#f4f5f6" /><circle cx="14.9" cy="16" r="5.6" fill="#d8232a" /><polygon :points="star(21.8, 16, 3.4)" fill="#f4f5f6" /></template>
      <template v-else-if="code === 'jp'"><rect width="32" height="32" fill="#f4f5f6" /><circle cx="16" cy="16" r="7.6" fill="#c8232c" /></template>
      <template v-else-if="code === 'se'"><rect width="32" height="32" fill="#1f62a8" /><path d="M11.5 0v32M0 16h32" stroke="#f7cb15" stroke-width="5.4" /></template>
      <template v-else-if="code === 'ae'"><rect width="32" height="11" fill="#1f8a4c" /><rect y="11" width="32" height="10" fill="#f4f5f6" /><rect y="21" width="32" height="11" fill="#1d1d1b" /><rect width="9.5" height="32" fill="#d8232a" /></template>
      <template v-else-if="code === 'ca'"><rect width="32" height="32" fill="#f4f5f6" /><path d="M0 0h7.5v32H0zM24.5 0H32v32h-7.5z" fill="#d8232a" /><path d="m16 7 1.7 3.2 1.9-1-.8 4.6 2.5-2.4.5 1.4 2.6-.4-1 3 1 .6-4.5 3.6.4 1.6-3.9-.6V25h-.8v-4.4l-3.9.6.4-1.6L7.6 16l1-.6-1-3 2.6.4.5-1.4 2.5 2.4-.8-4.6 1.9 1Z" fill="#d8232a" /></template>
      <template v-else-if="code === 'us'"><rect width="32" height="32" fill="#f4f5f6" /><path v-for="n in 5" :key="n" :d="`M0 ${n * 7.1 - 5.3}h32`" stroke="#c8232c" stroke-width="3.55" /><rect width="16" height="17" fill="#233f7e" /><g fill="#f4f5f6"><circle v-for="n in 12" :key="n" :cx="2.6 + ((n - 1) % 4) * 3.6" :cy="4 + Math.floor((n - 1) / 4) * 4.4" r=".95" /></g></template>
      <rect v-else width="32" height="32" fill="#cfd6d9" />
    </g>
    <circle cx="16" cy="16" r="15.5" fill="none" stroke="#000" stroke-opacity=".1" />
  </svg>
</template>
