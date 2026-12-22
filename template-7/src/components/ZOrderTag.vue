<script setup lang="ts">
import { orderStatus, type Order } from '@templates/storefront'

const props = defineProps<{ status: Order['status'] }>()
const tones: Record<string, string> = { amber: 'bg-amber-400 text-[#121212]', blue: 'bg-violet text-white', green: 'bg-lime text-[#121212]', red: 'bg-soft text-muted line-through' }
</script>

<template>
  <span class="z-tag h-6 px-3" :class="tones[orderStatus[props.status].tone]">{{ orderStatus[props.status].label }}</span>
</template>
