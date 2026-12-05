<script setup lang="ts">
/** The store's logo image, or its name as a heavy red wordmark when no image is set. */
withDefaults(defineProps<{ src?: string; name: string; tone?: 'brand' | 'light' }>(), { src: undefined, tone: 'brand' })
</script>

<template>
  <img v-if="src" :src="src" :alt="name" class="h-9 w-auto md:h-10" />
  <span v-else class="text-[21px] leading-none font-black tracking-[-0.03em] whitespace-nowrap md:text-[24px]" :class="tone === 'brand' ? 'text-primary' : 'text-on-primary'">{{ name }}</span>
</template>
