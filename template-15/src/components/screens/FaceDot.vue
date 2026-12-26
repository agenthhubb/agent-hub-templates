<script setup lang="ts">
/** A drawn person for avatars; `tone` varies hair, skin and shirt. */
const props = withDefaults(defineProps<{ tone?: number }>(), { tone: 0 })
const looks = [
  { bg: '#e5dcf5', hair: '#3a2a2a', skin: '#f0c3a0', shirt: '#7c5cc4' },
  { bg: '#dbe9f6', hair: '#1f1f27', skin: '#e2ab85', shirt: '#3b6fb0' },
  { bg: '#fbe3d6', hair: '#6b3d22', skin: '#f5cfb3', shirt: '#d1643c' },
  { bg: '#dff1e6', hair: '#2a2a2a', skin: '#c98d66', shirt: '#2c8a5c' },
  { bg: '#fbdfe8', hair: '#241a22', skin: '#efbf9f', shirt: '#b7336d' },
]
const look = looks[props.tone % looks.length]!
</script>

<template>
  <svg viewBox="0 0 40 40" class="shrink-0 rounded-full" aria-hidden="true">
    <rect width="40" height="40" :fill="look.bg" />
    <path d="M7 40c1-8 6-11.5 13-11.5S32 32 33 40Z" :fill="look.shirt" />
    <path v-if="tone % 2 === 0" d="M10 29V17a10 10 0 0 1 20 0v12Z" :fill="look.hair" />
    <rect x="17" y="23" width="6" height="8" rx="3" :fill="look.skin" />
    <circle cx="20" cy="18.5" r="7" :fill="look.skin" />
    <path d="M12.5 18c-.5-7 3-9.5 7.5-9.5s8 2.5 7.5 9.5c-1-4-3-5.5-7.5-5.5s-6.5 1.5-7.5 5.5Z" :fill="look.hair" />
  </svg>
</template>
