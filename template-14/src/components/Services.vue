<script setup lang="ts">
import { ShieldCheck, Truck, RotateCcw, Headphones } from 'lucide-vue-next'

const items = [[ShieldCheck, 'ضمانت اصالت', 'Authentic'], [Truck, 'ارسال رایگان', 'Free Delivery'], [RotateCcw, '۷ روز بازگشت', 'Easy Returns'], [Headphones, 'مشاوره خرید', 'Concierge']] as const
</script>

<template>
  <section class="grid grid-cols-2 border-y border-line md:grid-cols-4">
    <div v-for="(x, i) in items" :key="x[1]" class="flex items-center justify-center gap-3 py-6" :class="{ 'md:border-r md:border-line': i }">
      <component :is="x[0]" class="size-6 text-accent" stroke-width="1.5" />
      <div><p class="text-sm font-bold">{{ x[1] }}</p><p class="kicker !text-[9px] !text-muted">{{ x[2] }}</p></div>
    </div>
  </section>
</template>
