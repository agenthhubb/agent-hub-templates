<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="mono no-scrollbar mb-5 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-[11px] text-dim">
    <NuxtLink to="/" class="hover:text-volt">~</NuxtLink>
    <template v-for="(i, idx) in items" :key="idx">
      <span>/</span>
      <NuxtLink v-if="i.to" :to="i.to" class="hover:text-volt">{{ i.label }}</NuxtLink>
      <span v-else class="line-clamp-1 font-sans text-ink">{{ i.label }}</span>
    </template>
  </nav>
</template>
