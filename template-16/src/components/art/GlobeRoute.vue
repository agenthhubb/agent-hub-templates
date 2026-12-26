<script setup lang="ts">
import WorldDots from './WorldDots.vue'
</script>

<!-- The dotted map with a dashed route around it (footer, offices). -->
<template>
  <div class="relative" aria-hidden="true">
    <WorldDots class="w-full" />
    <svg viewBox="0 0 640 300" class="absolute inset-0 size-full" fill="none" stroke="currentColor"><ellipse cx="330" cy="150" rx="300" ry="128" transform="rotate(-7 330 150)" stroke-width="2" stroke-dasharray="7 8" /><path d="m498 22 34 6-15 9-1 17-10-12-17 3 10-11Z" fill="currentColor" stroke="none" /></svg>
  </div>
</template>
