<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
defineProps<{ label: string }>()
</script>

<template>
  <label class="flex cursor-pointer items-center justify-between gap-3 py-3 text-sm font-semibold">
    <span>{{ label }}</span>
    <input v-model="model" type="checkbox" class="peer sr-only">
    <span class="relative h-6 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-primary after:absolute after:right-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" />
  </label>
</template>
