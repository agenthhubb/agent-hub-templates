<script setup lang="ts">
withDefaults(defineProps<{ src?: string }>(), { src: '' })
</script>

<!-- A gate with a road through it: «گذر». -->
<template>
  <img v-if="src" :src="src" alt="" />
  <svg v-else viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M7 43V24a17 17 0 0 1 34 0v19h-8V24a9 9 0 0 0-18 0v19Z" fill="var(--theme-primary)" />
    <path d="M20 43c0-7 8-8.500 8-14.500 0-3-1.800-4.500-4-4.500" stroke="currentColor" stroke-width="4.600" stroke-linecap="round" />
  </svg>
</template>
