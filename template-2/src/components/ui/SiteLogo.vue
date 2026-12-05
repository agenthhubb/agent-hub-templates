<script setup lang="ts">
/** The store's logo image, or its name as a heavy wordmark when no image is set. */
defineProps<{ src?: string; name: string }>()
</script>

<template>
  <img v-if="src" :src="src" :alt="name" class="h-9 w-auto md:h-10" />
  <span v-else class="text-[21px] leading-none font-black tracking-[-0.04em] whitespace-nowrap md:text-[25px]">{{ name }}</span>
</template>
