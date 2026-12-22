<script setup lang="ts">
defineProps<{ title: string; text?: string; code?: string }>()
</script>

<template>
  <div class="panel flex flex-col items-center px-6 py-16 text-center">
    <p class="mono text-5xl font-extrabold text-volt">{{ code ?? '404' }}</p>
    <p class="mt-4 text-lg font-black">{{ title }}</p>
    <p v-if="text" class="mt-2 max-w-sm text-sm leading-6 text-dim">{{ text }}</p>
    <div class="mt-6"><slot /></div>
  </div>
</template>
