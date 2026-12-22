<script setup lang="ts">
import { PackageOpen } from 'lucide-vue-next'

defineProps<{ title: string; text?: string }>()
</script>

<template>
  <div class="card flex flex-col items-center px-6 py-14 text-center">
    <span class="grid size-20 place-items-center rounded-full bg-primary-soft text-primary"><slot name="icon"><PackageOpen class="size-9" /></slot></span>
    <p class="mt-4 text-lg font-black">{{ title }}</p>
    <p v-if="text" class="mt-2 max-w-sm text-sm leading-6 text-muted">{{ text }}</p>
    <div class="mt-6"><slot /></div>
  </div>
</template>
