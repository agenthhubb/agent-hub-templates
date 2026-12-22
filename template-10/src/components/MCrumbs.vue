<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="no-scrollbar flex gap-2 overflow-x-auto whitespace-nowrap py-4 text-xs text-mute">
    <RouterLink to="/" class="hover:text-fg">مینو</RouterLink>
    <template v-for="(i, idx) in items" :key="idx"><span>/</span><RouterLink v-if="i.to" :to="i.to" class="hover:text-fg">{{ i.label }}</RouterLink><span v-else class="line-clamp-1 text-fg">{{ i.label }}</span></template>
  </nav>
</template>
