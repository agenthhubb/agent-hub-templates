<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="no-scrollbar mb-4 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-muted">
    <NuxtLink to="/" class="hover:text-primary">خانه</NuxtLink>
    <template v-for="(i, idx) in items" :key="idx"><ChevronLeft class="size-3.5 shrink-0" /><NuxtLink v-if="i.to" :to="i.to" class="hover:text-primary">{{ i.label }}</NuxtLink><span v-else class="line-clamp-1 text-ink">{{ i.label }}</span></template>
  </nav>
</template>
