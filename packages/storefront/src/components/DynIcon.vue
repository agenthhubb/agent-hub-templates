<script setup lang="ts">
import { computed } from 'vue'
import { Smartphone, Laptop, Tablet, Watch, Headphones, Speaker, Camera, Gamepad2, Keyboard, Printer, Zap, Truck, Store, CreditCard, Wallet, Receipt, Package, Circle, LayoutGrid, Newspaper, Flame, Sparkles } from 'lucide-vue-next'

const props = defineProps<{ name: string }>()
const map = { Smartphone, Laptop, Tablet, Watch, Headphones, Speaker, Camera, Gamepad2, Keyboard, Printer, Zap, Truck, Store, CreditCard, Wallet, Receipt, Package, LayoutGrid, Newspaper, Flame, Sparkles } as const
const icon = computed(() => map[props.name as keyof typeof map] ?? Circle)
</script>

<template>
  <component :is="icon" />
</template>
