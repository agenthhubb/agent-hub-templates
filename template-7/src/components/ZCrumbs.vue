<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="flex flex-wrap items-center gap-2 py-5 text-xs font-semibold text-muted">
    <RouterLink to="/" class="hover:text-ink">خانه</RouterLink>
    <template v-for="(i, idx) in items" :key="idx">
      <span class="opacity-40">/</span>
      <RouterLink v-if="i.to" :to="i.to" class="hover:text-ink">{{ i.label }}</RouterLink>
      <span v-else class="line-clamp-1 text-ink">{{ i.label }}</span>
    </template>
  </nav>
</template>
