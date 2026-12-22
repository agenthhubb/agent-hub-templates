<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Check, MapPin, Truck, X } from 'lucide-vue-next'
import { fa, orderLines, orderReach, orderSteps, orders, toman, useHead } from '@templates/storefront'
import PAccount from '@/components/PAccount.vue'
import POrderTag from '@/components/POrderTag.vue'

const route = useRoute()
const order = orders.find((o) => o.id === route.params.id)
if (!order) throw new Error('سفارش پیدا نشد')
const o = order!
useHead({ title: `سفارش ${o.id} | پرتو` })
const reach = orderReach(o.status)
</script>

<template>
  <PAccount :title="`سفارش ${fa(o.id)}`">
    <div class="tile p-6">
      <div class="flex flex-wrap items-center gap-3"><POrderTag :status="o.status" /><span class="text-sm text-muted">ثبت در {{ o.date }}</span></div>
      <ol v-if="reach >= 0" class="mt-8 grid grid-cols-4">
        <li v-for="(s, i) in orderSteps" :key="s" class="relative flex flex-col items-center text-center text-[11px] font-bold">
          <span v-if="i" class="absolute left-1/2 top-[18px] h-1 w-full rounded-full" :class="i <= reach ? 'bg-gradient-to-l from-primary to-primary-2' : 'bg-primary/10'" />
          <span class="relative grid size-10 place-items-center rounded-full" :class="i <= reach ? 'bg-gradient-to-br from-primary to-primary-2 text-white shadow-lg shadow-primary/30' : 'bg-primary/10 text-muted'"><Check class="size-4" /></span>
          <span class="mt-2" :class="i > reach && 'text-muted'">{{ s }}</span>
        </li>
      </ol>
      <p v-else class="mt-6 flex items-center gap-2 rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-600"><X class="size-4" />این سفارش لغو شده و مبلغ به کیف پول برگشت داده شد.</p>
      <p v-if="o.tracking" class="mt-6 flex items-center gap-2 rounded-2xl bg-primary/[.06] p-4 text-sm"><Truck class="size-4 text-primary" />کد رهگیری پست: <b>{{ o.tracking }}</b></p>
    </div>
    <div class="mt-4 grid gap-4 md:grid-cols-3">
      <div class="tile p-5 md:col-span-2">
        <h2 class="mb-3 font-black">کالاها</h2>
        <RouterLink v-for="l in orderLines(o)" :key="l.productId" :to="`/product/${l.product.slug}`" class="flex items-center gap-3 rounded-2xl p-2 hover:bg-primary/[.05]">
          <img :src="l.product.image" alt="" class="size-16 rounded-2xl object-cover"><span class="flex-1 text-sm font-semibold">{{ l.product.title }}</span><span class="text-xs text-muted">×{{ fa(l.qty) }}</span>
        </RouterLink>
      </div>
      <div class="space-y-4">
        <div class="tile p-5"><h2 class="mb-2 flex items-center gap-1.5 font-black"><MapPin class="size-4 text-primary" />آدرس</h2><p class="text-sm leading-7 text-muted">{{ o.address }}</p></div>
        <div class="tile p-5"><p class="text-xs text-muted">مبلغ پرداختی</p><p class="grad-text mt-1 text-2xl font-black">{{ toman(o.total) }}</p></div>
      </div>
    </div>
  </PAccount>
</template>
