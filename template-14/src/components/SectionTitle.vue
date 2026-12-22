<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
import { DynIcon } from '@templates/storefront'

defineProps<{ title: string; sub?: string; icon?: string; to?: string }>()
</script>

<template>
  <div class="mb-6 flex items-end justify-between gap-4">
    <div class="flex items-center gap-3">
      <span v-if="icon" class="grid size-10 rotate-45 place-items-center rounded-md border border-accent text-accent"><DynIcon :name="icon" class="size-4 -rotate-45" /></span>
      <div><h2 class="text-lg font-black md:text-xl">{{ title }}</h2><p v-if="sub" class="mt-1 text-xs text-muted">{{ sub }}</p><span class="mt-2 block h-px w-12 bg-accent" /></div>
    </div>
    <slot name="end"><RouterLink v-if="to" :to="to" class="btn btn-line h-9 px-3 text-xs">مشاهده همه <ChevronLeft class="size-4" /></RouterLink></slot>
  </div>
</template>
