<script setup lang="ts">
import AppIcon from './AppIcon.vue'

/** Five stars, filled up to the (rounded) rating. */
withDefaults(defineProps<{ value: number; size?: number }>(), { size: 16 })
</script>

<template>
  <span class="inline-flex items-center gap-0.5" role="img" :aria-label="`امتیاز ${value} از ۵`">
    <AppIcon v-for="i in 5" :key="i" name="star" :size="size" :class="i <= Math.round(value) ? 'text-rating' : 'text-ink/15'" />
  </span>
</template>
