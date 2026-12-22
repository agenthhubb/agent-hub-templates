<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'

defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="مسیر" class="flex flex-wrap items-center gap-1.5 py-4 text-xs text-muted">
    <RouterLink to="/" class="hover:text-ink">تکانو</RouterLink>
    <template v-for="(i, idx) in items" :key="idx">
      <ChevronLeft class="size-3.5 opacity-50" />
      <RouterLink v-if="i.to" :to="i.to" class="hover:text-ink">{{ i.label }}</RouterLink>
      <span v-else class="line-clamp-1 text-ink">{{ i.label }}</span>
    </template>
  </nav>
</template>
