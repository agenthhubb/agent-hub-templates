<script setup lang="ts">
/** four-point twinkle used across the yellow panels */
withDefaults(defineProps<{ size?: number; twinkle?: boolean }>(), { size: 16, twinkle: false })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true" class="pointer-events-none" :class="{ 'animate-twinkle': twinkle }">
    <path d="M12 1.5c.9 5.6 3 8.4 10.5 10.5C15 14.1 12.9 16.9 12 22.5 11.1 16.9 9 14.1 1.5 12 9 9.9 11.1 7.1 12 1.5Z" fill="currentColor" />
  </svg>
</template>
