<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Search, ChevronLeft } from 'lucide-vue-next'
import { fa, getProductById, orderStatus, orders, toman, useHead, type Order } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import OrderStatus from '@/components/OrderStatus.vue'

useHead({ title: 'سفارش‌های من | تکانو' })
const route = useRoute()
const tab = ref<Order['status'] | 'all'>((route.query.status as Order['status']) || 'all')
const q = ref('')
const tabs = [{ key: 'all', label: 'همه' }, ...Object.entries(orderStatus).map(([key, v]) => ({ key, label: v.label }))] as { key: Order['status'] | 'all'; label: string }[]
const list = computed(() => orders.filter((o) => (tab.value === 'all' || o.status === tab.value) && o.id.includes(q.value.toUpperCase())))
</script>

<template>
  <AccountShell title="سفارش‌ها">
    <div class="card mb-4 flex flex-wrap items-center gap-2 p-2">
      <div class="no-scrollbar flex gap-1 overflow-x-auto">
        <button v-for="t in tabs" :key="t.key" class="shrink-0 rounded-xl px-4 py-2 text-sm" :class="tab === t.key ? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/10' : 'text-muted'" @click="tab = t.key">
          {{ t.label }} <span class="text-xs opacity-60">{{ fa(t.key === 'all' ? orders.length : orders.filter((o) => o.status === t.key).length) }}</span>
        </button>
      </div>
      <div class="relative ms-auto w-full sm:w-56">
        <Search class="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input v-model="q" class="input h-10 pr-9 text-xs" placeholder="جستجوی کد سفارش">
      </div>
    </div>
    <div class="space-y-3">
      <p v-if="!list.length" class="card p-10 text-center text-sm text-muted">سفارشی در این بخش وجود ندارد.</p>
      <RouterLink v-for="o in list" :key="o.id" :to="`/account/orders/${o.id}`" class="card block p-5 transition hover:border-brand-300">
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-4 text-sm">
          <OrderStatus :status="o.status" />
          <span class="text-muted">{{ o.date }}</span>
          <span class="text-muted">کد: <b class="text-ink" dir="ltr">{{ o.id }}</b></span>
          <span class="text-muted">مبلغ: <b class="text-ink">{{ toman(o.total) }}</b></span>
          <ChevronLeft class="ms-auto size-5 text-muted" />
        </div>
        <div class="mt-4 flex gap-3">
          <img v-for="it in o.items" :key="it.productId" :src="getProductById(it.productId)?.image" :alt="getProductById(it.productId)?.title" class="size-16 rounded-xl bg-page object-cover">
        </div>
      </RouterLink>
    </div>
  </AccountShell>
</template>
