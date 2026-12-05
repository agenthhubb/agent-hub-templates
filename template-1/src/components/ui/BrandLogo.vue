<script setup lang="ts">
/**
 * tone 'ink': the logo is drawn in the current text color (a single-color mark that
 * follows the theme, e.g. dark presets). tone 'original': the uploaded file's own colors.
 * The hidden <img> keeps the logo's natural aspect ratio in both modes.
 */
defineProps<{ src: string; alt: string; tone?: 'ink' | 'original' }>()
</script>

<template>
  <img v-if="tone === 'original'" :src="src" :alt="alt" />
  <span v-else class="relative inline-block" role="img" :aria-label="alt">
    <img :src="src" alt="" aria-hidden="true" class="h-full w-auto opacity-0" />
    <span
      class="absolute inset-0 bg-current"
      :style="{ maskImage: `url(${src})`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }"
    />
  </span>
</template>
