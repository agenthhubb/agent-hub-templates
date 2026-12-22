<script setup lang="ts">
import { ArrowUpLeft, Truck, ShieldCheck } from 'lucide-vue-next'
import { discountPercent, fa, getProduct, useCart, useCountdown } from '@templates/storefront'

const p = getProduct('lumen-book-air-14')!
const left = useCountdown()
const cart = useCart()
</script>

<template>
  <section class="overflow-hidden rounded-[2rem] bg-card">
    <div class="grid lg:grid-cols-2">
      <div class="relative aspect-square bg-soft lg:aspect-auto">
        <img :src="p.images[0]" :alt="p.title" class="absolute inset-0 size-full object-cover">
        <span class="absolute right-6 top-6 grid size-24 place-items-center rounded-full bg-lime text-center text-[#121212]"><span><b class="block text-2xl font-black leading-none">{{ fa(discountPercent(p.price, p.oldPrice)) }}٪</b><span class="text-[10px] font-bold">تخفیف</span></span></span>
      </div>
      <div class="flex flex-col p-7 md:p-12">
        <p class="eyebrow">۰۳ — معامله روز</p>
        <h2 class="mt-3 text-3xl font-black leading-tight md:text-5xl">{{ p.en }}</h2>
        <p class="mt-3 text-sm leading-7 text-muted">{{ p.short }}</p>
        <dl class="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm">
          <div v-for="f in p.features" :key="f[0]" class="bg-card p-4"><dt class="text-xs text-muted">{{ f[0] }}</dt><dd class="mt-1 font-black">{{ f[1] }}</dd></div>
        </dl>
        <div class="mt-6">
          <div class="mb-2 flex justify-between text-xs font-bold"><span>{{ fa(p.soldPercent) }}٪ فروخته شد</span><span class="text-muted">فقط تا پایان امروز</span></div>
          <div class="h-2 overflow-hidden rounded-full bg-soft"><div class="h-full rounded-full bg-ink" :style="{ width: p.soldPercent + '%' }" /></div>
        </div>
        <div class="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <del class="text-sm text-muted">{{ fa(p.oldPrice!) }}</del>
            <p class="text-3xl font-black">{{ fa(p.price) }} <span class="text-sm font-bold text-muted">تومان</span></p>
          </div>
          <div class="flex gap-1.5" dir="ltr">
            <div v-for="(v, k) in left" :key="k" class="text-center"><span class="grid h-14 w-14 place-items-center rounded-2xl bg-soft text-xl font-black">{{ v }}</span><span class="mt-1 block text-[10px] font-bold text-muted">{{ { h: 'ساعت', m: 'دقیقه', s: 'ثانیه' }[k] }}</span></div>
          </div>
        </div>
        <div class="mt-8 flex gap-2">
          <button class="z-btn z-btn-ink flex-1" @click="cart.add(p.id)">افزودن به سبد</button>
          <RouterLink :to="`/product/${p.slug}`" class="z-btn z-btn-soft" aria-label="جزئیات"><ArrowUpLeft class="size-5" /></RouterLink>
        </div>
        <div class="mt-5 flex gap-5 text-xs font-semibold text-muted">
          <span class="flex items-center gap-1.5"><Truck class="size-4" /> ارسال رایگان</span>
          <span class="flex items-center gap-1.5"><ShieldCheck class="size-4" /> گارانتی ۱۸ ماهه</span>
        </div>
      </div>
    </div>
  </section>
</template>
