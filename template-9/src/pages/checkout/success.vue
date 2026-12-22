<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'
import { fa, useHead } from '@templates/storefront'

useHead({ title: 'سفارش ثبت شد | ولت' })
const route = useRoute()
const id = computed(() => (route.query.id as string) || 'VT-00000')
const amount = computed(() => Number(route.query.amount) || 0)
const lines = computed(() => [`> order.create("${id.value}")`, '> payment.verify() ... OK', `> amount: ${fa(amount.value)} IRT`, '> warehouse.queue() ... OK', '> status: PROCESSING'])
</script>

<template>
  <div class="shell grid min-h-[60dvh] place-items-center">
    <div class="panel glow w-full max-w-xl overflow-hidden">
      <div class="flex items-center gap-1.5 border-b border-edge bg-panel-2 px-4 py-2.5"><span class="size-2.5 rounded-full bg-hot" /><span class="size-2.5 rounded-full bg-amber-400" /><span class="size-2.5 rounded-full bg-ok" /><span class="mono ms-2 text-[11px] text-dim">volt — checkout</span></div>
      <div class="p-6 md:p-8">
        <CheckCircle2 class="size-12 text-ok" />
        <h1 class="mt-4 text-2xl font-black">سفارش با موفقیت ثبت شد</h1>
        <pre class="mono mt-5 overflow-x-auto rounded-lg bg-[#05070c] p-4 text-[12px] leading-6 text-cyan" dir="ltr">{{ lines.join('\n') }}<span class="caret">▍</span></pre>
        <div class="mt-6 flex flex-wrap gap-2"><RouterLink to="/account/orders" class="v-btn v-btn-volt">پیگیری سفارش</RouterLink><RouterLink to="/shop" class="v-btn v-btn-line">ادامه خرید</RouterLink></div>
      </div>
    </div>
  </div>
</template>
