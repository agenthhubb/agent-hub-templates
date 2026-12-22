<script setup lang="ts">
import { ArrowUpLeft } from 'lucide-vue-next'
import { fa, getProductById, orders, useHead, useRecent, useWishlist } from '@templates/storefront'
import AccountFrame from '@/components/AccountFrame.vue'
import ZCard from '@/components/ZCard.vue'
import ZOrderTag from '@/components/ZOrderTag.vue'
import ZRail from '@/components/ZRail.vue'

useHead({ title: 'حساب کاربری | زیگ' })
const wish = useWishlist()
const recent = useRecent()
const active = orders.filter((o) => o.status === 'processing' || o.status === 'shipped')
</script>

<template>
  <AccountFrame>
    <div class="grid gap-3 md:grid-cols-4">
      <div class="rounded-[1.5rem] bg-ink p-6 text-page md:col-span-2">
        <p class="eyebrow !text-page/50">کیف پول زیگ</p>
        <p class="mt-8 text-4xl font-black">{{ fa(2_400_000) }} <span class="text-sm text-page/50">تومان</span></p>
        <button class="z-btn z-btn-lime mt-6 h-11">افزایش موجودی</button>
      </div>
      <div class="z-panel p-6"><p class="eyebrow">سفارش فعال</p><p class="mt-8 text-5xl font-black">{{ fa(active.length) }}</p></div>
      <div class="z-panel p-6"><p class="eyebrow">امتیاز باشگاه</p><p class="mt-8 text-5xl font-black">{{ fa(1250) }}</p></div>
    </div>

    <section class="mt-12">
      <div class="mb-4 flex items-center justify-between"><h2 class="text-2xl font-black">در راه</h2><RouterLink to="/account/orders" class="text-sm font-bold underline underline-offset-4">همه سفارش‌ها</RouterLink></div>
      <div class="grid gap-3 md:grid-cols-2">
        <RouterLink v-for="o in active" :key="o.id" :to="`/account/orders/${o.id}`" class="group z-panel flex items-center gap-4 p-5">
          <div class="flex -space-x-4 space-x-reverse">
            <img v-for="it in o.items" :key="it.productId" :src="getProductById(it.productId)?.image" alt="" class="size-16 rounded-2xl border-4 border-card object-cover">
          </div>
          <div class="flex-1">
            <ZOrderTag :status="o.status" />
            <p class="mt-2 text-sm font-black" dir="ltr" style="text-align:right">{{ o.id }}</p>
            <p class="text-xs text-muted">{{ o.date }}</p>
          </div>
          <ArrowUpLeft class="size-5 transition group-hover:-translate-x-1" />
        </RouterLink>
      </div>
    </section>

    <section v-if="wish.items.value.length" class="mt-12">
      <h2 class="mb-4 text-2xl font-black">ذخیره‌شده‌ها</h2>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4"><ZCard v-for="p in wish.items.value.slice(0, 4)" :key="p.id" :product="p" /></div>
    </section>
    <ZRail v-if="recent.items.value.length" :products="recent.items.value" title="اخیراً دیده‌اید" class="mt-12" />
  </AccountFrame>
</template>
