<script setup lang="ts">
import { useId } from 'vue'

/** glossy 3D torus; follows the theme's highlight colour */
withDefaults(defineProps<{ float?: boolean }>(), { float: true })
const id = useId()
</script>

<template>
  <svg viewBox="0 0 120 104" aria-hidden="true" class="pointer-events-none" :class="{ 'animate-float': float }">
    <defs>
      <radialGradient :id="`${id}-b`" cx="0.32" cy="0.28" r="0.85">
        <stop offset="0" style="stop-color: color-mix(in srgb, var(--color-highlight) 30%, white)" />
        <stop offset="0.45" style="stop-color: var(--color-highlight)" />
        <stop offset="1" style="stop-color: color-mix(in srgb, var(--color-highlight) 70%, #1a1a5a)" />
      </radialGradient>
      <linearGradient :id="`${id}-h`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color: color-mix(in srgb, var(--color-highlight) 75%, #1a1a5a)" />
        <stop offset="1" style="stop-color: color-mix(in srgb, var(--color-highlight) 40%, white)" />
      </linearGradient>
      <filter :id="`${id}-blur`" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <mask :id="`${id}-m`">
        <rect width="120" height="104" fill="#fff" />
        <ellipse cx="60" cy="47" rx="17" ry="10" fill="#000" transform="rotate(-24 60 47)" />
      </mask>
    </defs>
    <g transform="rotate(-24 60 52)">
      <ellipse cx="60" cy="52" rx="50" ry="38" :fill="`url(#${id}-b)`" :mask="`url(#${id}-m)`" />
      <ellipse cx="60" cy="46" rx="18.5" ry="11" :fill="`url(#${id}-h)`" opacity="0.9" />
      <ellipse cx="60" cy="49" rx="17" ry="10" fill="none" stroke="white" stroke-opacity="0.35" stroke-width="1.5" />
      <path
        d="M24 40c8-14 26-22 44-20"
        stroke="white"
        stroke-width="7"
        stroke-linecap="round"
        fill="none"
        opacity="0.75"
        :filter="`url(#${id}-blur)`"
      />
    </g>
  </svg>
</template>
