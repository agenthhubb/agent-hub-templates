<script setup lang="ts">
import { computed, ref } from 'vue'
import { orderLines, orders, toman, useHead, type Order } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import OrderBadge from '@/components/OrderBadge.vue'

useHead({ title: 'سفارش‌ها | ساتیا' })
const tab = ref<Order['status'] | 'all'>('all')
const list = computed(() => (tab.value === 'all' ? orders : orders.filter((o) => o.status === tab.value)))
const tabs = [['all', 'همه'], ['processing', 'جاری'], ['shipped', 'ارسال شده'], ['delivered', 'تحویل شده'], ['cancelled', 'لغو شده']] as const
</script>

<template>
  <AccountShell title="سفارش‌ها">
    <div class="card overflow-hidden">
      <div class="no-scrollbar flex gap-1 overflow-x-auto border-b border-line px-3"><button v-for="t in tabs" :key="t[0]" class="relative shrink-0 px-3 py-3.5 text-sm font-bold" :class="tab === t[0] ? 'text-primary' : 'text-muted'" @click="tab = t[0]">{{ t[1] }}<span v-if="tab === t[0]" class="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" /></button></div>
      <div v-if="list.length" class="divide">
        <article v-for="o in list" :key="o.id" class="p-5">
          <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"><OrderBadge :status="o.status" /><span><span class="text-muted">کد:</span> <b dir="ltr">{{ o.id }}</b></span><span class="text-muted">{{ o.date }}</span><b class="ms-auto">{{ toman(o.total) }}</b></div>
          <div class="mt-4 flex flex-wrap items-center gap-3"><img v-for="l in orderLines(o)" :key="l.productId" :src="l.product.image" :alt="l.product.title" class="size-16 rounded-xl object-cover"><RouterLink :to="`/account/orders/${o.id}`" class="btn btn-line ms-auto h-9 px-3 text-xs">مشاهده جزئیات</RouterLink></div>
        </article>
      </div>
      <p v-else class="p-10 text-center text-sm text-muted">سفارشی در این وضعیت ندارید.</p>
    </div>
  </AccountShell>
</template>
