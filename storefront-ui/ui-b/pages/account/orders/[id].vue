<script setup lang="ts">
const route = useRoute()
const order = orders.find((o) => o.id === route.params.id)
if (!order) throw createError({ statusCode: 404, statusMessage: 'سفارش پیدا نشد', fatal: true })
useHead({ title: `سفارش ${order.id} | زیگ` })
const steps = ['ثبت', 'آماده‌سازی', 'ارسال', 'تحویل']
const reached = { processing: 1, shipped: 2, delivered: 3, cancelled: -1 }[order.status]
const lines = order.items.map((it) => ({ ...it, product: getProductById(it.productId)! }))
</script>

<template>
  <AccountFrame>
    <NuxtLink to="/account/orders" class="text-sm font-bold text-muted underline underline-offset-4">→ همه سفارش‌ها</NuxtLink>
    <div class="mt-6 grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-8">
        <div class="flex flex-wrap items-center gap-4">
          <h2 class="text-3xl font-black" dir="ltr">{{ order!.id }}</h2>
          <ZOrderTag :status="order!.status" />
        </div>
        <p class="mt-1 text-sm text-muted">ثبت‌شده در {{ order!.date }}</p>

        <ol v-if="reached >= 0" class="mt-8 grid grid-cols-4 gap-2">
          <li v-for="(s, i) in steps" :key="s" class="text-xs font-bold" :class="i <= reached ? '' : 'text-muted'">
            <span class="mb-3 block h-1.5 rounded-full" :class="i <= reached ? 'bg-ink' : 'bg-line'" />{{ s }}
          </li>
        </ol>
        <p v-if="order!.tracking" class="mt-6 rounded-2xl bg-soft p-4 text-sm font-semibold">کد رهگیری: <b>{{ order!.tracking }}</b></p>

        <ul class="rule mt-8 border-y border-line">
          <li v-for="l in lines" :key="l.productId" class="flex items-center gap-4 py-5">
            <img :src="l.product.image" alt="" class="size-20 rounded-2xl object-cover">
            <NuxtLink :to="`/product/${l.product.slug}`" class="flex-1 text-sm font-bold leading-7 hover:underline">{{ l.product.title }} <span class="text-muted">× {{ fa(l.qty) }}</span></NuxtLink>
            <span class="font-black">{{ fa(l.product.price * l.qty) }}</span>
          </li>
        </ul>
      </div>
      <aside class="space-y-3 lg:col-span-4">
        <div class="z-panel p-6"><p class="eyebrow">ارسال به</p><p class="mt-3 text-sm leading-7">{{ order!.address }}</p></div>
        <div class="z-panel p-6"><p class="eyebrow">مبلغ کل</p><p class="mt-3 text-3xl font-black">{{ toman(order!.total) }}</p></div>
        <button class="z-btn z-btn-line w-full">دریافت فاکتور</button>
        <NuxtLink to="/contact" class="z-btn z-btn-soft w-full">مشکلی هست؟</NuxtLink>
      </aside>
    </div>
  </AccountFrame>
</template>
