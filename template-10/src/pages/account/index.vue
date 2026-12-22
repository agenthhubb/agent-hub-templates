<script setup lang="ts">
import { fa, orderLines, orders, toman, useHead, useRecent, useWishlist } from '@templates/storefront'
import MAccount from '@/components/MAccount.vue'
import MCard from '@/components/MCard.vue'
import MHead from '@/components/MHead.vue'
import MState from '@/components/MState.vue'

useHead({ title: 'حساب — مینو' })
const wish = useWishlist()
const recent = useRecent()
</script>

<template>
  <MAccount title="خلاصه">
    <div class="grid gap-px border border-rule bg-rule md:grid-cols-4">
      <RouterLink to="/account/orders" class="bg-bg p-6 hover:bg-sub"><p class="label">سفارش‌ها</p><p class="num mt-3 text-5xl font-black">{{ fa(orders.length) }}</p></RouterLink>
      <RouterLink to="/account/wishlist" class="bg-bg p-6 hover:bg-sub"><p class="label">نشان‌شده</p><p class="num mt-3 text-5xl font-black">{{ fa(wish.ids.value.length) }}</p></RouterLink>
      <div class="bg-bg p-6"><p class="label">کیف پول</p><p class="num mt-3 text-5xl font-black">۲٫۴<span class="text-lg font-normal text-mute"> م</span></p></div>
      <div class="bg-bg p-6"><p class="label">عضویت از</p><p class="num mt-3 text-5xl font-black">۱۴۰۳</p></div>
    </div>
    <div class="mt-14">
      <MHead title="آخرین سفارش" to="/account/orders" />
      <RouterLink :to="`/account/orders/${orders[0]!.id}`" class="group grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
        <div class="flex gap-2"><img v-for="l in orderLines(orders[0]!)" :key="l.productId" :src="l.product.image" alt="" class="aspect-[4/5] w-24 object-cover"></div>
        <div><p class="num text-lg font-black group-hover:text-accent">{{ orders[0]!.id }}</p><p class="label mt-1">{{ orders[0]!.date }}</p><div class="mt-3"><MState :status="orders[0]!.status" /></div></div>
        <p class="num text-2xl font-black">{{ toman(orders[0]!.total) }}</p>
      </RouterLink>
    </div>
    <div v-if="recent.items.value.length" class="mt-14">
      <MHead title="اخیراً دیده‌ای" />
      <div class="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"><MCard v-for="p in recent.items.value.slice(0, 4)" :key="p.id" :product="p" /></div>
    </div>
  </MAccount>
</template>
