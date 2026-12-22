<script setup lang="ts">
defineProps<{ title: string; text?: string }>()
</script>

<template>
  <div class="card flex flex-col items-center px-6 py-16 text-center">
    <div class="mb-5 grid size-20 place-items-center rounded-[1.75rem] bg-brand-50 text-brand-500 dark:bg-brand-500/10 [&>svg]:size-9"><slot name="icon" /></div>
    <p class="text-lg font-bold">{{ title }}</p>
    <p v-if="text" class="mt-2 max-w-sm text-sm leading-6 text-muted">{{ text }}</p>
    <div class="mt-6"><slot /></div>
  </div>
</template>
