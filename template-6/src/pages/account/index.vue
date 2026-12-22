<script setup lang="ts">
import { Package, Truck, CircleCheck, XCircle, ChevronLeft, Gift } from 'lucide-vue-next'
import { fa, getProductById, orders, toman, useHead, useRecent, useWishlist } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import OrderStatus from '@/components/OrderStatus.vue'
import ProductCard from '@/components/ProductCard.vue'
import ProductRow from '@/components/ProductRow.vue'

useHead({ title: 'حساب کاربری | تکانو' })
const wish = useWishlist()
const recent = useRecent()
const stats = [
  { key: 'processing', label: 'جاری', icon: Package, tone: 'text-amber-500' },
  { key: 'shipped', label: 'ارسال شده', icon: Truck, tone: 'text-sky-500' },
  { key: 'delivered', label: 'تحویل شده', icon: CircleCheck, tone: 'text-emerald-500' },
  { key: 'cancelled', label: 'لغو شده', icon: XCircle, tone: 'text-brand-500' },
] as const
</script>

<template>
  <AccountShell title="داشبورد">
    <div class="space-y-6">
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <RouterLink v-for="s in stats" :key="s.key" :to="`/account/orders?status=${s.key}`" class="card flex items-center gap-3 p-4 transition hover:border-brand-300">
          <component :is="s.icon" class="size-8" :class="s.tone" />
          <div><p class="text-2xl font-black">{{ fa(orders.filter((o) => o.status === s.key).length) }}</p><p class="text-xs text-muted">{{ s.label }}</p></div>
        </RouterLink>
      </div>

      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-l from-brand-600 to-brand-500 p-6 text-white">
        <Gift class="absolute -left-4 -top-4 size-32 rotate-12 text-white/10" />
        <p class="text-lg font-black">۱۰٪ تخفیف تولد در راه است!</p>
        <p class="mt-1 text-sm text-white/80">تاریخ تولدتان را در اطلاعات حساب وارد کنید تا کد هدیه برایتان ارسال شود.</p>
        <RouterLink to="/account/profile" class="btn mt-4 bg-white text-zinc-900">تکمیل اطلاعات</RouterLink>
      </div>

      <section class="card p-5">
        <div class="mb-3 flex items-center justify-between">
          <p class="font-extrabold">آخرین سفارش‌ها</p>
          <RouterLink to="/account/orders" class="flex items-center gap-1 text-xs font-semibold text-brand-600">همه <ChevronLeft class="size-4" /></RouterLink>
        </div>
        <div class="divide-line">
          <RouterLink v-for="o in orders.slice(0, 3)" :key="o.id" :to="`/account/orders/${o.id}`" class="flex flex-wrap items-center gap-4 py-4">
            <div class="flex -space-x-3 space-x-reverse">
              <img v-for="it in o.items" :key="it.productId" :src="getProductById(it.productId)?.image" alt="" class="size-12 rounded-xl border-2 border-card object-cover">
            </div>
            <div class="flex-1">
              <p class="text-sm font-bold" dir="ltr" style="text-align:right">{{ o.id }}</p>
              <p class="text-xs text-muted">{{ o.date }}</p>
            </div>
            <OrderStatus :status="o.status" />
            <p class="w-36 text-left text-sm font-bold">{{ toman(o.total) }}</p>
          </RouterLink>
        </div>
      </section>

      <section v-if="wish.items.value.length" class="card p-5">
        <div class="mb-3 flex items-center justify-between">
          <p class="font-extrabold">علاقه‌مندی‌ها</p>
          <RouterLink to="/account/wishlist" class="flex items-center gap-1 text-xs font-semibold text-brand-600">همه <ChevronLeft class="size-4" /></RouterLink>
        </div>
        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
          <ProductCard v-for="p in wish.items.value.slice(0, 4)" :key="p.id" :product="p" />
        </div>
      </section>
      <section v-if="recent.items.value.length" class="card p-5">
        <p class="mb-3 font-extrabold">بازدیدهای اخیر</p>
        <div class="grid gap-x-4 md:grid-cols-2">
          <ProductRow v-for="p in recent.items.value.slice(0, 4)" :key="p.id" :product="p" />
        </div>
      </section>
    </div>
  </AccountShell>
</template>
