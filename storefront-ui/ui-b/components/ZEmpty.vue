<script setup lang="ts">
defineProps<{ title: string; text?: string; mark?: string }>()
</script>

<template>
  <div class="z-panel flex flex-col items-center px-6 py-20 text-center">
    <p class="text-7xl font-black text-soft">{{ mark ?? '∅' }}</p>
    <p class="mt-4 text-xl font-black">{{ title }}</p>
    <p v-if="text" class="mt-2 max-w-sm text-sm leading-6 text-muted">{{ text }}</p>
    <div class="mt-7"><slot /></div>
  </div>
</template>
