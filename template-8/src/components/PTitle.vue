<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'

defineProps<{ title: string; sub?: string; to?: string; emoji?: string }>()
</script>

<template>
  <div class="mb-6 flex items-end justify-between gap-4">
    <div>
      <h2 class="flex items-center gap-2 text-xl font-black md:text-2xl"><span v-if="emoji" class="grid size-10 place-items-center rounded-2xl bg-card text-lg shadow-sm">{{ emoji }}</span>{{ title }}</h2>
      <p v-if="sub" class="mt-1 text-sm text-muted">{{ sub }}</p>
    </div>
    <slot name="end"><RouterLink v-if="to" :to="to" class="p-btn p-btn-soft h-9 px-4 text-xs">همه <ChevronLeft class="size-4" /></RouterLink></slot>
  </div>
</template>
