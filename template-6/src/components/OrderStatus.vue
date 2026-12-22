<script setup lang="ts">
import { computed } from 'vue'
import { orderStatus, type Order } from '@templates/storefront'

const props = defineProps<{ status: Order['status'] }>()
const tones: Record<string, string> = {
  amber: 'bg-amber-500/10 text-amber-600',
  blue: 'bg-sky-500/10 text-sky-600',
  green: 'bg-emerald-500/10 text-emerald-600',
  red: 'bg-brand-500/10 text-brand-600',
}
const s = computed(() => orderStatus[props.status])
</script>

<template>
  <span class="badge py-1" :class="tones[s.tone]">{{ s.label }}</span>
</template>
