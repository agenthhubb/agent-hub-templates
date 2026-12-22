<script setup lang="ts">
import { Package, Truck, CheckCircle2, Wallet, ChevronLeft, LogIn } from 'lucide-vue-next'
import { fa, orderLines, orders, toman, useAuth, useHead, useWishlist, type Order } from '@templates/storefront'
import AccountShell from '@/components/AccountShell.vue'
import OrderBadge from '@/components/OrderBadge.vue'
import ProductRail from '@/components/ProductRail.vue'

useHead({ title: 'حساب کاربری | ساتیا' })
const auth = useAuth()
const wish = useWishlist()
const stat = (s: Order['status']) => orders.filter((o) => o.status === s).length
</script>

<template>
  <AccountShell title="پیشخوان">
    <div v-if="!auth.loggedIn.value" class="card mb-5 flex flex-wrap items-center gap-4 bg-gradient-to-l from-primary-soft to-surface p-5"><LogIn class="size-6 text-primary" /><p class="flex-1 text-sm">برای دیدن سفارش‌های واقعی خودتان وارد شوید. داده‌های زیر نمونه هستند.</p><RouterLink to="/auth?redirect=/account" class="btn btn-primary h-10">ورود / ثبت‌نام</RouterLink></div>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <div v-for="c in [[Package, 'در حال پردازش', stat('processing'), 'bg-amber-500/12 text-amber-600'], [Truck, 'ارسال شده', stat('shipped'), 'bg-sky-500/12 text-sky-600'], [CheckCircle2, 'تحویل شده', stat('delivered'), 'bg-primary-soft text-primary'], [Wallet, 'کیف پول', '۲٫۴م', 'bg-violet-500/12 text-violet-600']] as const" :key="c[1]" class="card p-4">
        <span class="grid size-11 place-items-center rounded-xl" :class="c[3]"><component :is="c[0]" class="size-5" /></span>
        <p class="mt-3 text-2xl font-black">{{ typeof c[2] === 'number' ? fa(c[2]) : c[2] }}</p><p class="text-xs text-muted">{{ c[1] }}</p>
      </div>
    </div>
    <div class="card mt-5 p-5">
      <div class="mb-4 flex items-center justify-between"><h2 class="font-black">آخرین سفارش‌ها</h2><RouterLink to="/account/orders" class="flex items-center text-xs font-bold text-primary">همه<ChevronLeft class="size-4" /></RouterLink></div>
      <div class="divide">
        <RouterLink v-for="o in orders.slice(0, 3)" :key="o.id" :to="`/account/orders/${o.id}`" class="flex flex-wrap items-center gap-4 py-3 hover:text-primary">
          <div class="flex -space-x-3 space-x-reverse"><img v-for="l in orderLines(o)" :key="l.productId" :src="l.product.image" alt="" class="size-11 rounded-xl border-2 border-surface object-cover"></div>
          <div class="flex-1"><p class="text-sm font-black" dir="ltr" style="text-align: right">{{ o.id }}</p><p class="text-xs text-muted">{{ o.date }}</p></div>
          <OrderBadge :status="o.status" /><b class="text-sm">{{ toman(o.total) }}</b>
        </RouterLink>
      </div>
    </div>
    <div v-if="wish.items.value.length" class="mt-5"><ProductRail :products="wish.items.value" title="علاقه‌مندی‌های شما" to="/account/wishlist" /></div>
  </AccountShell>
</template>
