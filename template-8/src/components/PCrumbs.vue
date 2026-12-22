<script setup lang="ts">
import { ChevronLeft, Home } from 'lucide-vue-next'

defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="no-scrollbar mb-5 flex items-center gap-1 overflow-x-auto text-xs text-muted">
    <RouterLink to="/" class="glass grid size-8 shrink-0 place-items-center rounded-full" aria-label="خانه"><Home class="size-3.5" /></RouterLink>
    <template v-for="(i, idx) in items" :key="idx">
      <ChevronLeft class="size-3.5 shrink-0 opacity-40" />
      <RouterLink v-if="i.to" :to="i.to" class="glass shrink-0 rounded-full px-3 py-1.5 hover:text-primary">{{ i.label }}</RouterLink>
      <span v-else class="line-clamp-1 rounded-full px-2 font-semibold text-ink">{{ i.label }}</span>
    </template>
  </nav>
</template>
