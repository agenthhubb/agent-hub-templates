<script setup lang="ts">
import { orderStatus, type Order } from '@templates/storefront'

const props = defineProps<{ status: Order['status'] }>()
const tone: Record<string, string> = { amber: 'text-amber-500 bg-amber-500/10', blue: 'text-volt bg-volt/10', green: 'text-ok bg-ok/10', red: 'text-hot bg-hot/10' }
</script>

<template>
  <span class="v-tag gap-1.5 py-1" :class="tone[orderStatus[props.status].tone]"><span class="size-1.5 rounded-full bg-current" />{{ orderStatus[props.status].label }}</span>
</template>
