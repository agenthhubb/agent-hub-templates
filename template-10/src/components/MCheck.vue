<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
defineProps<{ label: string }>()
</script>

<template>
  <label class="flex cursor-pointer items-center justify-between gap-3 py-3.5 text-sm">
    <span>{{ label }}</span>
    <input v-model="model" type="checkbox" class="peer sr-only">
    <span class="grid size-5 place-items-center border border-rule text-xs transition peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white">{{ model ? '✓' : '' }}</span>
  </label>
</template>
