<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
defineProps<{ label: string }>()
</script>

<template>
  <label class="flex cursor-pointer items-center justify-between py-3 text-sm">
    <span>{{ label }}</span>
    <input v-model="model" type="checkbox" class="peer sr-only">
    <span class="relative h-6 w-11 rounded-full bg-line transition peer-checked:bg-brand-500 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/20 after:absolute after:right-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" />
  </label>
</template>
