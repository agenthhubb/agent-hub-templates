<script setup lang="ts">
import { ArrowUpLeft, Star } from 'lucide-vue-next'
import { getProduct, toman } from '@templates/storefront'

const picks = [getProduct('sonora-studio-max')!, getProduct('nova-x9-pro')!, getProduct('aurix-watch-5')!]
</script>

<template>
  <section class="relative overflow-hidden rounded-[2.5rem] bg-tint-a px-6 py-10 text-zinc-900 md:px-14 md:py-14">
    <svg class="pointer-events-none absolute -left-24 -top-24 size-[28rem] text-primary/10" viewBox="0 0 200 200" aria-hidden="true"><path d="M20 200V100a80 80 0 0 1 160 0v100" fill="none" stroke="currentColor" stroke-width="14" /><path d="M50 200V100a50 50 0 0 1 100 0v100" fill="none" stroke="currentColor" stroke-width="10" /></svg>
    <div class="relative grid items-center gap-10 lg:grid-cols-2">
      <div>
        <p class="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-sm"><span class="size-2 rounded-full bg-primary" />کلکسیون زمستان ۱۴۰۵</p>
        <h1 class="mt-5 text-3xl font-black leading-[1.5] md:text-5xl md:leading-[1.4]">گجت‌هایی که<br><span class="text-primary">گرمای</span> هر روزت می‌شن</h1>
        <p class="mt-4 max-w-md leading-8 text-zinc-600">هدفون، ساعت و گوشی‌های منتخب، با ضمانت اصالت و ارسال سریع به سراسر کشور.</p>
        <div class="mt-7 flex flex-wrap gap-3"><RouterLink to="/shop" class="btn btn-primary h-12 px-6">شروع خرید <ArrowUpLeft class="size-4" /></RouterLink><RouterLink to="/shop?discounted=1" class="btn h-12 bg-white px-6 text-zinc-900">تخفیف‌های امروز</RouterLink></div>
        <div class="mt-8 flex gap-8 text-sm"><div><p class="text-2xl font-black">+۱۲۰هزار</p><p class="text-zinc-500">مشتری راضی</p></div><div><p class="flex items-center gap-1 text-2xl font-black">۴٫۸<Star class="size-5 fill-star text-star" /></p><p class="text-zinc-500">امتیاز خریداران</p></div></div>
      </div>
      <div class="flex items-end justify-center gap-3 md:gap-5">
        <RouterLink v-for="(p, i) in picks" :key="p.id" :to="`/product/${p.slug}`" class="group relative w-1/3 max-w-[11rem]" :class="['h-56 md:h-72', 'h-72 md:h-96', 'h-48 md:h-64'][i]">
          <img :src="p.image" :alt="p.title" class="arch size-full border-4 border-white object-cover shadow-xl transition duration-500 group-hover:-translate-y-2">
          <span class="absolute inset-x-2 bottom-3 rounded-full bg-white/95 px-2 py-1.5 text-center text-[10px] font-bold shadow md:text-xs">{{ toman(p.price) }}</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
