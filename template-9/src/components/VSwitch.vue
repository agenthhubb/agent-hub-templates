<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
defineProps<{ label: string }>()
</script>

<template>
  <label class="flex cursor-pointer items-center justify-between gap-3 py-3 text-sm font-semibold">
    <span>{{ label }}</span>
    <input v-model="model" type="checkbox" class="peer sr-only">
    <span class="relative h-6 w-11 shrink-0 rounded-md border border-edge bg-panel-2 transition peer-checked:border-volt peer-checked:bg-volt/20 after:absolute after:right-0.5 after:top-0.5 after:size-[18px] after:rounded after:bg-dim after:transition peer-checked:after:-translate-x-5 peer-checked:after:bg-volt" />
  </label>
</template>
