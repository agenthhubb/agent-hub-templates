<script setup lang="ts">
import { ShoppingCart, MapPin, CreditCard, Check } from 'lucide-vue-next'

defineProps<{ step: 1 | 2 | 3 }>()
const steps = [
  { n: 1, label: 'سبد خرید', icon: ShoppingCart },
  { n: 2, label: 'ارسال', icon: MapPin },
  { n: 3, label: 'پرداخت', icon: CreditCard },
]
</script>

<template>
  <ol class="card flex items-center gap-2 p-4">
    <template v-for="(s, i) in steps" :key="s.n">
      <li class="flex items-center gap-2 text-sm" :class="s.n <= step ? 'font-bold text-brand-600' : 'text-muted'">
        <span class="grid size-8 place-items-center rounded-full" :class="s.n < step ? 'bg-brand-500 text-white' : s.n === step ? 'bg-brand-50 text-brand-600 ring-2 ring-brand-500 dark:bg-brand-500/10' : 'bg-page'">
          <Check v-if="s.n < step" class="size-4" /><component :is="s.icon" v-else class="size-4" />
        </span>
        <span class="hidden sm:inline">{{ s.label }}</span>
      </li>
      <li v-if="i < steps.length - 1" class="h-0.5 flex-1 rounded-full" :class="s.n < step ? 'bg-brand-500' : 'bg-line'" aria-hidden="true" />
    </template>
  </ol>
</template>
