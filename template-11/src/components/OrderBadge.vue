<script setup lang="ts">
import { orderStatus, type Order } from '@templates/storefront'

const props = defineProps<{ status: Order['status'] }>()
const tone: Record<string, string> = { amber: 'bg-amber-500/12 text-amber-600', blue: 'bg-sky-500/12 text-sky-600', green: 'bg-primary-soft text-primary', red: 'bg-hot/10 text-hot' }
</script>

<template>
  <span class="badge py-1" :class="tone[orderStatus[props.status].tone]">{{ orderStatus[props.status].label }}</span>
</template>
