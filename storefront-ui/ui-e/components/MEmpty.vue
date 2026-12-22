<script setup lang="ts">
defineProps<{ title: string; text?: string }>()
</script>

<template>
  <div class="border-y border-rule py-20">
    <p class="text-3xl font-black md:text-5xl">{{ title }}</p>
    <p v-if="text" class="mt-4 max-w-md leading-7 text-mute">{{ text }}</p>
    <div class="mt-8"><slot /></div>
  </div>
</template>
