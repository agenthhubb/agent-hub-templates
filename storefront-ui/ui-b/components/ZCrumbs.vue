<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="flex flex-wrap items-center gap-2 py-5 text-xs font-semibold text-muted">
    <NuxtLink to="/" class="hover:text-ink">خانه</NuxtLink>
    <template v-for="(i, idx) in items" :key="idx">
      <span class="opacity-40">/</span>
      <NuxtLink v-if="i.to" :to="i.to" class="hover:text-ink">{{ i.label }}</NuxtLink>
      <span v-else class="line-clamp-1 text-ink">{{ i.label }}</span>
    </template>
  </nav>
</template>
