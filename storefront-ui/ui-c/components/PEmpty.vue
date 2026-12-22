<script setup lang="ts">
defineProps<{ title: string; text?: string; emoji?: string }>()
</script>

<template>
  <div class="tile flex flex-col items-center px-6 py-16 text-center">
    <span class="grid size-24 place-items-center rounded-full bg-gradient-to-br from-primary/15 to-peach/25 text-5xl">{{ emoji ?? '🛍️' }}</span>
    <p class="mt-5 text-lg font-black">{{ title }}</p>
    <p v-if="text" class="mt-2 max-w-sm text-sm leading-6 text-muted">{{ text }}</p>
    <div class="mt-6"><slot /></div>
  </div>
</template>
