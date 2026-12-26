<script setup lang="ts">
import { toFaDigits } from '@templates/core'
defineProps<{ value: number }>()
</script>

<template>
  <div class="flex gap-0.5" role="img" :aria-label="`${toFaDigits(value)} از ۵ ستاره`">
    <svg v-for="n in 5" :key="n" viewBox="0 0 24 24" class="size-5" :class="n <= value ? 'fill-rating' : 'fill-none stroke-line'" stroke-width="1.5" aria-hidden="true"><path d="m12 2.600 2.9 6 6.500.9-4.700 4.600 1.100 6.500-5.800-3.100-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.9Z" /></svg>
  </div>
</template>
