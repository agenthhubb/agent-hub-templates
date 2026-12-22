<script setup lang="ts">
import { computed, ref } from 'vue'
import { orderLines, orders, toman, useHead, type Order } from '@templates/storefront'
import PAccount from '@/components/PAccount.vue'
import PEmpty from '@/components/PEmpty.vue'
import POrderTag from '@/components/POrderTag.vue'

useHead({ title: 'سفارش‌ها | پرتو' })
const tab = ref<'all' | Order['status']>('all')
const list = computed(() => (tab.value === 'all' ? orders : orders.filter((o) => o.status === tab.value)))
const tabs = [['all', 'همه'], ['processing', 'جاری'], ['shipped', 'ارسال‌شده'], ['delivered', 'تحویل‌شده'], ['cancelled', 'لغوشده']] as const
</script>

<template>
  <PAccount title="سفارش‌های من">
    <div class="no-scrollbar mb-4 flex gap-2 overflow-x-auto"><button v-for="t in tabs" :key="t[0]" class="p-chip" :class="tab === t[0] && 'p-chip-on'" @click="tab = t[0]">{{ t[1] }}</button></div>
    <div v-if="list.length" class="space-y-3">
      <RouterLink v-for="o in list" :key="o.id" :to="`/account/orders/${o.id}`" class="tile block p-5 transition hover:-translate-y-0.5">
        <div class="flex flex-wrap items-center gap-3">
          <p class="font-mono font-black" dir="ltr">{{ o.id }}</p><POrderTag :status="o.status" />
          <p class="ms-auto text-xs text-muted">{{ o.date }}</p>
        </div>
        <div class="mt-4 flex items-center justify-between gap-3">
          <div class="flex gap-2"><img v-for="l in orderLines(o)" :key="l.productId" :src="l.product.image" alt="" class="size-16 rounded-2xl object-cover"></div>
          <div class="text-left"><p class="text-[11px] text-muted">مبلغ کل</p><p class="font-black">{{ toman(o.total) }}</p></div>
        </div>
      </RouterLink>
    </div>
    <PEmpty v-else title="سفارشی در این بخش نداری" emoji="📦" />
  </PAccount>
</template>
