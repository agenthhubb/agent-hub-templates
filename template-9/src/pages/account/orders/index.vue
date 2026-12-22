<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fa, orderLines, orderStatus, orders, useHead, type Order } from '@templates/storefront'
import VAccount from '@/components/VAccount.vue'
import VStatus from '@/components/VStatus.vue'

const router = useRouter()
useHead({ title: 'سفارش‌ها | ولت' })
const filter = ref<'all' | Order['status']>('all')
const list = computed(() => (filter.value === 'all' ? orders : orders.filter((o) => o.status === filter.value)))
</script>

<template>
  <VAccount title="سفارش‌ها" code="orders">
    <div class="mb-3 flex flex-wrap gap-1.5">
      <button class="v-chip" :class="filter === 'all' && 'v-chip-on'" @click="filter = 'all'">همه ({{ fa(orders.length) }})</button>
      <button v-for="(v, k) in orderStatus" :key="k" class="v-chip" :class="filter === k && 'v-chip-on'" @click="filter = k">{{ v.label }}</button>
    </div>
    <div class="panel overflow-x-auto">
      <table class="w-full min-w-[640px] text-sm">
        <thead class="mono border-b border-edge bg-panel-2 text-[10px] text-dim"><tr><th class="p-3 text-right">ORDER</th><th class="p-3 text-right">DATE</th><th class="p-3 text-right">ITEMS</th><th class="p-3 text-right">STATUS</th><th class="p-3 text-left">TOTAL</th></tr></thead>
        <tbody class="rows">
          <tr v-for="o in list" :key="o.id" class="cursor-pointer hover:bg-panel-2" @click="router.push(`/account/orders/${o.id}`)">
            <td class="mono p-3 font-bold text-volt"><RouterLink :to="`/account/orders/${o.id}`">{{ o.id }}</RouterLink></td>
            <td class="p-3 text-dim">{{ o.date }}</td>
            <td class="p-3"><div class="flex gap-1"><img v-for="l in orderLines(o)" :key="l.productId" :src="l.product.image" alt="" class="size-9 rounded object-cover"></div></td>
            <td class="p-3"><VStatus :status="o.status" /></td>
            <td class="mono p-3 text-left font-bold">{{ fa(o.total) }}</td>
          </tr>
        </tbody>
      </table>
      <p v-if="!list.length" class="mono p-8 text-center text-sm text-dim">NO ORDERS</p>
    </div>
  </VAccount>
</template>
