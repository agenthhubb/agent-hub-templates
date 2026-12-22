<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
defineProps<{ label: string }>()
</script>

<template>
  <label class="flex cursor-pointer items-center justify-between gap-3 py-3 text-sm font-semibold">
    <span>{{ label }}</span>
    <input v-model="model" type="checkbox" class="peer sr-only">
    <span class="relative h-7 w-12 shrink-0 rounded-full bg-primary/15 transition peer-checked:bg-gradient-to-l peer-checked:from-primary peer-checked:to-primary-2 after:absolute after:right-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" />
  </label>
</template>
