<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Check, MapPin, Truck, RotateCcw } from 'lucide-vue-next'
import { fa, orderLines, orderReach, orderSteps, orders, toman, useCart, useHead } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import OrderBadge from '@/components/OrderBadge.vue'

const route = useRoute()
const order = orders.find((o) => o.id === route.params.id)
if (!order) throw new Error('سفارش پیدا نشد')
const o = order!
useHead({ title: `سفارش ${o.id} | ساتیا` })
const reach = orderReach(o.status)
const cart = useCart()
const again = () => orderLines(o).forEach((l) => cart.add(l.productId, l.qty))
</script>

<template>
  <AccountShell :title="`سفارش ${o.id}`">
    <div class="card p-5">
      <div class="flex flex-wrap items-center gap-3"><h1 class="text-lg font-black" dir="ltr">{{ o.id }}</h1><OrderBadge :status="o.status" /><span class="text-sm text-muted">{{ o.date }}</span><button class="btn btn-soft ms-auto h-9 px-3 text-xs" @click="again"><RotateCcw class="size-4" />خرید دوباره</button></div>
      <ol v-if="reach >= 0" class="mt-8 flex">
        <li v-for="(s, i) in orderSteps" :key="s" class="relative flex flex-1 flex-col items-center text-center">
          <span v-if="i" class="absolute left-1/2 right-[-50%] top-4 h-1 rounded-full" :class="i <= reach ? 'bg-primary' : 'bg-line'" />
          <span class="relative grid size-9 place-items-center rounded-full border-4 border-surface text-xs font-black" :class="i <= reach ? 'bg-primary text-white' : 'bg-sunken text-muted'"><Check v-if="i <= reach" class="size-4" /><template v-else>{{ fa(i + 1) }}</template></span>
          <span class="mt-2 text-[11px] font-bold" :class="i > reach && 'text-muted'">{{ s }}</span>
        </li>
      </ol>
      <p v-else class="mt-5 rounded-xl bg-hot/10 p-3 text-sm font-bold text-hot">این سفارش لغو شده و مبلغ آن به کیف پول بازگشته است.</p>
    </div>
    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <div class="card flex gap-3 p-5 text-sm"><MapPin class="size-5 shrink-0 text-primary" /><div><p class="font-black">آدرس تحویل</p><p class="mt-1 leading-6 text-muted">{{ o.address }}</p></div></div>
      <div class="card flex gap-3 p-5 text-sm"><Truck class="size-5 shrink-0 text-primary" /><div><p class="font-black">کد رهگیری مرسوله</p><p class="mt-1 text-muted">{{ o.tracking ?? 'پس از ارسال درج می‌شود' }}</p></div></div>
    </div>
    <div class="card divide mt-4 px-5">
      <div v-for="l in orderLines(o)" :key="l.productId" class="flex items-center gap-4 py-4"><img :src="l.product.image" :alt="l.product.title" class="size-16 rounded-xl object-cover"><RouterLink :to="`/product/${l.product.slug}`" class="line-clamp-2 flex-1 text-sm font-bold hover:text-primary">{{ l.product.title }}</RouterLink><span class="text-xs text-muted">×{{ fa(l.qty) }}</span><b class="text-sm">{{ toman(l.product.price * l.qty) }}</b></div>
      <div class="flex justify-between py-4 font-black"><span>مبلغ کل</span><span class="text-primary">{{ toman(o.total) }}</span></div>
    </div>
  </AccountShell>
</template>
