<script setup lang="ts">
import { computed } from 'vue'
import { discountPercent, fa } from '@templates/storefront'

const props = defineProps<{ price: number; oldPrice?: number; size?: 'sm' | 'md' | 'lg' }>()
const off = computed(() => discountPercent(props.price, props.oldPrice))
</script>

<template>
  <div class="flex flex-col items-end">
    <div v-if="off" class="flex items-center gap-2">
      <del class="text-xs text-muted">{{ fa(oldPrice!) }}</del>
      <span class="badge bg-brand-500 text-white">{{ fa(off) }}٪</span>
    </div>
    <p class="font-extrabold" :class="{ 'text-sm': size === 'sm', 'text-base': !size || size === 'md', 'text-2xl': size === 'lg' }">
      {{ fa(price) }} <span class="text-[11px] font-medium text-muted">تومان</span>
    </p>
  </div>
</template>
