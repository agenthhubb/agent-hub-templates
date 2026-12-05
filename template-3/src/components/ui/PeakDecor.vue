<script setup lang="ts">
/** The soft "spike" rising from the bottom edge of the hero banner and the promo tile. Purely decorative. */
withDefaults(defineProps<{ color?: string }>(), { color: 'rgb(255 255 255 / 0.18)' })
</script>

<template>
  <svg viewBox="0 0 160 100" preserveAspectRatio="none" class="pointer-events-none" aria-hidden="true">
    <path d="M0 100 C40 100 70 92 76 40 C78 18 79 6 80 0 C81 6 82 18 84 40 C90 92 120 100 160 100 Z" :fill="color" />
  </svg>
</template>
