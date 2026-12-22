<script setup lang="ts">
import { useRoute } from 'vue-router'
import { fa, orderLines, orderReach, orderSteps, orders, toman, useHead } from '@templates/storefront'
import MAccount from '@/components/MAccount.vue'
import MState from '@/components/MState.vue'

const route = useRoute()
const order = orders.find((o) => o.id === route.params.id)
if (!order) throw new Error('سفارش پیدا نشد')
const o = order!
useHead({ title: `${o.id} — مینو` })
const reach = orderReach(o.status)
</script>

<template>
  <MAccount :title="o.id">
    <div class="flex flex-wrap items-center gap-6 text-sm"><MState :status="o.status" /><span class="text-mute">{{ o.date }}</span><span v-if="o.tracking" class="text-mute">رهگیری: <span class="num text-fg">{{ o.tracking }}</span></span></div>
    <ol v-if="reach >= 0" class="mt-10 grid grid-cols-4 border-t border-rule">
      <li v-for="(s, i) in orderSteps" :key="s" class="relative pt-4 text-sm" :class="i <= reach ? 'font-black' : 'text-mute'">
        <span class="absolute inset-x-0 -top-px h-0.5" :class="i <= reach ? 'bg-accent' : ''" />
        <span class="num block text-xs font-normal text-mute">{{ fa(String(i + 1).padStart(2, '0')) }}</span>{{ s }}
      </li>
    </ol>
    <p v-else class="mt-10 border-y border-rule py-6">این سفارش لغو شد. مبلغ به کیف پولت برگشت.</p>
    <div class="mt-14 grid gap-12 lg:grid-cols-12">
      <ul class="ruled border-y border-soft lg:col-span-8">
        <li v-for="l in orderLines(o)" :key="l.productId"><RouterLink :to="`/product/${l.product.slug}`" class="flex items-center gap-5 py-5 hover:text-accent"><img :src="l.product.image" alt="" class="aspect-[4/5] w-20 object-cover"><span class="flex-1"><b class="block">{{ l.product.en }}</b><span class="label">{{ l.product.title }}</span></span><span class="num text-sm">× {{ fa(l.qty) }}</span></RouterLink></li>
      </ul>
      <dl class="space-y-6 text-sm lg:col-span-4">
        <div><dt class="label">آدرس تحویل</dt><dd class="mt-2 leading-7">{{ o.address }}</dd></div>
        <div><dt class="label">مبلغ پرداختی</dt><dd class="num mt-2 text-3xl font-black">{{ toman(o.total) }}</dd></div>
      </dl>
    </div>
  </MAccount>
</template>
