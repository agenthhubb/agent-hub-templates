<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpLeft } from 'lucide-vue-next'
import { fa, getProductById, orderStatus, orders, toman, useHead, type Order } from '@templates/storefront'
import AccountFrame from '@/components/AccountFrame.vue'
import ZOrderTag from '@/components/ZOrderTag.vue'

useHead({ title: 'سفارش‌ها | زیگ' })
const filter = ref<Order['status'] | 'all'>('all')
const list = computed(() => orders.filter((o) => filter.value === 'all' || o.status === filter.value))
</script>

<template>
  <AccountFrame>
    <div class="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
      <button class="z-pill" :class="filter === 'all' && 'z-pill-on'" @click="filter = 'all'">همه ({{ fa(orders.length) }})</button>
      <button v-for="(v, k) in orderStatus" :key="k" class="z-pill" :class="filter === k && 'z-pill-on'" @click="filter = k">{{ v.label }}</button>
    </div>
    <div class="overflow-hidden rounded-[1.5rem] border border-line">
      <div class="hidden grid-cols-[1fr_1fr_1fr_1fr_40px] gap-4 bg-soft px-6 py-3 text-xs font-black text-muted md:grid">
        <span>سفارش</span><span>تاریخ</span><span>وضعیت</span><span>مبلغ</span><span />
      </div>
      <p v-if="!list.length" class="p-10 text-center text-sm text-muted">سفارشی نیست.</p>
      <RouterLink v-for="o in list" :key="o.id" :to="`/account/orders/${o.id}`" class="group grid grid-cols-2 items-center gap-4 border-t border-line px-6 py-5 first:border-t-0 md:grid-cols-[1fr_1fr_1fr_1fr_40px] md:first:border-t">
        <div class="flex items-center gap-3">
          <img :src="getProductById(o.items[0]!.productId)?.image" alt="" class="size-12 rounded-xl object-cover">
          <span class="text-sm font-black" dir="ltr">{{ o.id }}</span>
        </div>
        <span class="text-sm text-muted">{{ o.date }}</span>
        <span><ZOrderTag :status="o.status" /></span>
        <span class="text-sm font-black">{{ toman(o.total) }}</span>
        <ArrowUpLeft class="hidden size-5 transition group-hover:-translate-x-1 md:block" />
      </RouterLink>
    </div>
  </AccountFrame>
</template>
