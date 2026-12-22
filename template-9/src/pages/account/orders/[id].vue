<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { fa, orderLines, orderReach, orderSteps, orders, useHead } from '@templates/storefront'
import VAccount from '@/components/VAccount.vue'
import VStatus from '@/components/VStatus.vue'

const route = useRoute()
const order = orders.find((o) => o.id === route.params.id)
if (!order) throw new Error('سفارش پیدا نشد')
const o = order!
useHead({ title: `${o.id} | ولت` })
const reach = orderReach(o.status)
const log = computed(() => orderSteps.map((s, i) => ({ s, done: reach >= i, t: ['۰۹:۱۲', '۱۱:۴۰', '۱۸:۰۵', '—'][i] })))
</script>

<template>
  <VAccount :title="o.id" code="order_detail">
    <div class="grid gap-4 md:grid-cols-3">
      <div class="panel p-5 md:col-span-2">
        <div class="flex flex-wrap items-center gap-3"><VStatus :status="o.status" /><span class="text-sm text-dim">{{ o.date }}</span><span v-if="o.tracking" class="mono ms-auto text-xs">TRACK: {{ o.tracking }}</span></div>
        <ol v-if="reach >= 0" class="mono mt-6 space-y-0 border-r-2 border-edge pr-5 text-sm">
          <li v-for="l in log" :key="l.s" class="relative pb-5 last:pb-0">
            <span class="absolute -right-[27px] top-1 size-3 rounded-full border-2" :class="l.done ? 'border-volt bg-volt shadow-[0_0_10px] shadow-volt' : 'border-edge bg-panel'" />
            <p class="font-sans font-bold" :class="!l.done && 'text-dim'">{{ l.s }}</p><p class="text-[11px] text-dim">{{ l.done ? l.t : 'PENDING' }}</p>
          </li>
        </ol>
        <p v-else class="mono mt-6 rounded-lg bg-hot/10 p-4 text-sm text-hot">&gt; ORDER CANCELLED — REFUNDED TO WALLET</p>
      </div>
      <div class="panel p-5"><p class="kicker mb-2">// ship_to</p><p class="text-sm leading-7 text-dim">{{ o.address }}</p><p class="kicker mb-1 mt-5">// total</p><p class="mono text-2xl font-extrabold">{{ fa(o.total) }}</p></div>
    </div>
    <div class="panel mt-4 overflow-hidden">
      <RouterLink v-for="l in orderLines(o)" :key="l.productId" :to="`/product/${l.product.slug}`" class="flex items-center gap-4 border-b border-edge p-4 last:border-0 hover:bg-panel-2">
        <img :src="l.product.image" alt="" class="size-14 rounded-md object-cover"><span class="flex-1 text-sm font-semibold">{{ l.product.title }}</span><span class="mono text-xs text-dim">×{{ l.qty }}</span><span class="mono text-sm font-bold">{{ fa(l.product.price) }}</span>
      </RouterLink>
    </div>
  </VAccount>
</template>
