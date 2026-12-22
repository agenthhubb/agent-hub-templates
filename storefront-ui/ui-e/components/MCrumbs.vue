<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="no-scrollbar flex gap-2 overflow-x-auto whitespace-nowrap py-4 text-xs text-mute">
    <NuxtLink to="/" class="hover:text-fg">مینو</NuxtLink>
    <template v-for="(i, idx) in items" :key="idx"><span>/</span><NuxtLink v-if="i.to" :to="i.to" class="hover:text-fg">{{ i.label }}</NuxtLink><span v-else class="line-clamp-1 text-fg">{{ i.label }}</span></template>
  </nav>
</template>
