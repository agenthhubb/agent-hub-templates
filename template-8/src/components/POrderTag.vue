<script setup lang="ts">
import { orderStatus, type Order } from '@templates/storefront'

const props = defineProps<{ status: Order['status'] }>()
const tone: Record<string, string> = { amber: 'bg-amber-400/20 text-amber-600', blue: 'bg-primary/15 text-primary', green: 'bg-mint/30 text-emerald-700 dark:text-mint', red: 'bg-rose-500/15 text-rose-600' }
</script>

<template>
  <span class="p-badge py-1" :class="tone[orderStatus[props.status].tone]">{{ orderStatus[props.status].label }}</span>
</template>
