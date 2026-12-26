<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'instagram'"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><path d="M16.6 7.4h.01" stroke-width="2.4" /></template>
    <template v-else-if="name === 'linkedin'"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 11v5M8 8h.01M11.5 16v-5m0 2.2c0-1.4 1-2.2 2.2-2.2s2.1.8 2.1 2.3V16" /></template>
    <template v-else-if="name === 'x'"><path d="m5 5 14 14M19 5 5 19" /></template>
    <template v-else-if="name === 'telegram'"><path d="m20.5 4.5-3 15-6-4.6-3 2.8.4-4.7 8.6-7.2L7 12.2l-4-1.4 17.5-6.3Z" /></template>
    <template v-else><rect x="4" y="4" width="16" height="16" rx="3" /><path d="m10 9 5 3-5 3Z" /></template>
  </svg>
</template>
