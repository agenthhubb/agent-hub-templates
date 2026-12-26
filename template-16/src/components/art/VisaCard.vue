<script setup lang="ts">
import { computed, useId } from 'vue'

/** A made-up visa sticker marked «نمونه», for the case cards. Upload a real (blurred) scan with the `image` field. */
const props = defineProps<{ tone?: string }>()
const id = useId()
const tones: Record<string, [string, string]> = { blue: ['#22407f', '#162d5e'], green: ['#1f5a40', '#143f2c'], gold: ['#caa03c', '#a47d22'], red: ['#7c2434', '#5b1725'] }
const pair = computed(() => tones[props.tone ?? 'blue'] ?? tones.blue!)
</script>

<template>
  <svg viewBox="0 0 170 170" class="size-full" aria-hidden="true">
    <rect width="170" height="170" :fill="pair[1]" /><path d="M0 0h170L0 170Z" :fill="pair[0]" /><circle cx="150" cy="20" r="46" fill="#fff" opacity=".05" /><circle cx="18" cy="150" r="34" fill="#fff" opacity=".05" />
    <defs>
      <pattern :id="`${id}-w`" width="12" height="6" patternUnits="userSpaceOnUse"><path d="M0 3c3-3 3 3 6 0s3 3 6 0" fill="none" stroke="#9cb6b0" stroke-width=".6" opacity=".7" /></pattern>
      <clipPath :id="`${id}-c`"><rect x="16" y="34" width="138" height="88" rx="5" /></clipPath>
    </defs>
    <g :clip-path="`url(#${id}-c)`">
      <rect x="16" y="34" width="138" height="88" fill="#e9efe9" /><rect x="16" y="34" width="138" height="88" :fill="`url(#${id}-w)`" />
      <rect x="16" y="34" width="138" height="10" :fill="pair[0]" opacity=".75" /><path d="M22 39h34M124 39h24" stroke="#fff" stroke-width="2" opacity=".85" />
      <rect x="23" y="51" width="31" height="40" rx="2" fill="#cdd6d6" /><circle cx="38.500" cy="65" r="7" fill="#8b989b" /><path d="M25 91c0-10 6-16 13.500-16S52 81 52 91Z" fill="#8b989b" />
      <g stroke="#7f8e92" stroke-width="2.600" stroke-linecap="round" opacity=".75"><path d="M62 54h24M62 63h40M62 72h30M62 81h36M62 90h22" /></g>
      <circle cx="131" cy="69" r="13" fill="none" :stroke="pair[0]" stroke-width="1.600" opacity=".55" /><circle cx="131" cy="69" r="8" fill="none" :stroke="pair[0]" opacity=".55" />
      <rect x="16" y="98" width="138" height="24" fill="#f6f8f6" /><path d="M22 106h126M22 114h112" stroke="#56666b" stroke-width="3" stroke-dasharray="5 2 3 2 7 2" opacity=".7" />
      <text x="85" y="86" text-anchor="middle" font-size="27" font-weight="900" fill="#b2383b" opacity=".28" transform="rotate(-18 85 80)">نمونه</text>
    </g>
    <path d="M16 140h52M16 149h34" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8" /><path d="M126 152v-9a7 7 0 0 1 14 0v9h-3.500v-9a3.500 3.500 0 0 0-7 0v9Z" fill="#e8c266" />
  </svg>
</template>
