<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
import { DynIcon } from '@templates/storefront'

defineProps<{ title: string; sub?: string; icon?: string; to?: string }>()
</script>

<template>
  <div class="mb-5 flex items-end justify-between gap-4">
    <div class="flex items-center gap-3">
      <span v-if="icon" class="sticker grid size-11 -rotate-6 place-items-center rounded-2xl bg-accent text-zinc-900"><DynIcon :name="icon" class="size-5" /></span>
      <div><h2 class="squiggle text-lg font-black md:text-xl">{{ title }}</h2><p v-if="sub" class="mt-0.5 text-xs text-muted">{{ sub }}</p></div>
    </div>
    <slot name="end"><RouterLink v-if="to" :to="to" class="btn btn-line h-9 px-3 text-xs">مشاهده همه <ChevronLeft class="size-4" /></RouterLink></slot>
  </div>
</template>
