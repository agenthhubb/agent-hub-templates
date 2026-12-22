<script setup lang="ts">
import { orderStatus, type Order } from '@templates/storefront'

const props = defineProps<{ status: Order['status'] }>()
</script>

<template>
  <span class="inline-flex items-center gap-1.5 text-xs"><span class="size-2" :class="{ 'bg-accent': props.status === 'processing', 'bg-fg': props.status === 'shipped', 'bg-emerald-600': props.status === 'delivered', 'border border-mute': props.status === 'cancelled' }" />{{ orderStatus[props.status].label }}</span>
</template>
