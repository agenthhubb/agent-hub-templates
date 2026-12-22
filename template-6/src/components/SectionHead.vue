<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'

defineProps<{ title: string; subtitle?: string; to?: string; linkLabel?: string }>()
</script>

<template>
  <div class="mb-5 flex items-end justify-between gap-4">
    <div class="flex items-center gap-3">
      <span v-if="$slots.icon" class="grid size-11 place-items-center rounded-2xl border border-line bg-card text-brand-500"><slot name="icon" /></span>
      <div>
        <h2 class="text-lg font-extrabold md:text-xl">{{ title }}</h2>
        <p v-if="subtitle" class="mt-0.5 text-xs text-muted">{{ subtitle }}</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <slot name="actions" />
      <RouterLink v-if="to" :to="to" class="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:gap-2 transition-all">{{ linkLabel ?? 'مشاهده همه' }} <ChevronLeft class="size-4" /></RouterLink>
    </div>
  </div>
</template>
