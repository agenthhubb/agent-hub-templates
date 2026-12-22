<script setup lang="ts">
import { Star } from 'lucide-vue-next'

defineProps<{ value: number; size?: string }>()
</script>

<template>
  <span class="inline-flex gap-0.5" :aria-label="`امتیاز ${value} از ۵`"><Star v-for="i in 5" :key="i" :class="[size ?? 'size-3.5', i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'fill-primary/10 text-primary/10']" /></span>
</template>
