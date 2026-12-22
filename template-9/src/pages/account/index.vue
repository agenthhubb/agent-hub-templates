<script setup lang="ts">
import { fa, orders, useCompare, useHead, useWishlist } from '@templates/storefront'
import VAccount from '@/components/VAccount.vue'
import VStatus from '@/components/VStatus.vue'

useHead({ title: 'حساب کاربری | ولت' })
const wish = useWishlist()
const compare = useCompare()
const spent = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0)
</script>

<template>
  <VAccount title="داشبورد" code="dashboard">
    <div class="panel grid grid-cols-2 md:grid-cols-4">
      <div v-for="(s, n) in [['ORDERS', String(orders.length)], ['WISHLIST', 'w'], ['COMPARE', 'c'], ['SPENT (M)', String(Math.round(spent / 1e6))]]" :key="s[0]" class="p-5" :class="{ 'border-edge md:border-r': n }">
        <p class="mono text-[10px] text-dim">{{ s[0] }}</p>
        <p class="mono mt-2 text-3xl font-extrabold"><template v-if="s[1] === 'w'">{{ wish.ids.value.length }}</template><template v-else-if="s[1] === 'c'">{{ compare.ids.value.length }}</template><template v-else>{{ s[1] }}</template></p>
      </div>
    </div>
    <div class="panel mt-4 overflow-hidden">
      <p class="kicker border-b border-edge p-4">// recent_orders</p>
      <RouterLink v-for="o in orders.slice(0, 3)" :key="o.id" :to="`/account/orders/${o.id}`" class="flex items-center gap-4 border-b border-edge p-4 last:border-0 hover:bg-panel-2">
        <p class="mono text-sm font-bold">{{ o.id }}</p><VStatus :status="o.status" /><p class="flex-1 text-left text-xs text-dim">{{ o.date }}</p><p class="mono hidden font-bold sm:block">{{ fa(o.total) }}</p>
      </RouterLink>
    </div>
  </VAccount>
</template>
