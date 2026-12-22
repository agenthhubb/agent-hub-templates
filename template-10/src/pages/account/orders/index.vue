<script setup lang="ts">
import { fa, orderLines, orders, useHead } from '@templates/storefront'
import MAccount from '@/components/MAccount.vue'
import MState from '@/components/MState.vue'

useHead({ title: 'سفارش‌ها — مینو' })
</script>

<template>
  <MAccount title="سفارش‌ها">
    <div class="label hidden grid-cols-[160px_1fr_160px_160px] gap-4 border-b border-rule pb-2 md:grid"><span>شماره</span><span>کالاها</span><span>وضعیت</span><span class="text-left">مبلغ</span></div>
    <ul class="ruled border-b border-soft">
      <li v-for="o in orders" :key="o.id">
        <RouterLink :to="`/account/orders/${o.id}`" class="group grid grid-cols-2 items-center gap-4 py-5 md:grid-cols-[160px_1fr_160px_160px]">
          <div><p class="num font-black group-hover:text-accent">{{ o.id }}</p><p class="label">{{ o.date }}</p></div>
          <div class="order-3 col-span-2 flex gap-2 md:order-none md:col-span-1"><img v-for="l in orderLines(o)" :key="l.productId" :src="l.product.image" alt="" class="aspect-[4/5] w-12 object-cover"></div>
          <div class="text-left md:text-right"><MState :status="o.status" /></div>
          <p class="num hidden text-left md:block">{{ fa(o.total) }}</p>
        </RouterLink>
      </li>
    </ul>
  </MAccount>
</template>
