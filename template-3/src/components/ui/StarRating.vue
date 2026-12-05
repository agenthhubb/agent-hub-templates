<script setup lang="ts">
import AppIcon from './AppIcon.vue'

/** Five stars: filled up to the (rounded) rating, outlined after it — as in the design. */
withDefaults(defineProps<{ value: number; size?: number }>(), { size: 16 })
</script>

<template>
  <span class="inline-flex items-center gap-1" role="img" :aria-label="`امتیاز ${value} از ۵`">
    <AppIcon v-for="i in 5" :key="i" :name="i <= Math.round(value) ? 'star' : 'star-outline'" :size="size" class="text-rating" />
  </span>
</template>
