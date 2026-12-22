<script setup lang="ts">
import { byTag, useCountdown } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const left = useCountdown()
const list = byTag('special').slice(0, 4)
</script>

<template>
  <section class="sale-band rounded-[2rem] p-5 text-white md:p-8">
    <div class="flex flex-wrap items-end justify-between gap-5">
      <div><p class="sticker inline-block rotate-[-4deg] rounded-lg bg-hot px-3 py-1 text-sm font-black">فلش!</p><h2 class="mt-3 text-3xl font-black md:text-4xl">حراج برق‌آسا</h2><p class="mt-1 text-sm text-white/80">تا تموم نشده بجنب</p></div>
      <div class="flex gap-2" dir="ltr"><div v-for="(v, k) in left" :key="k" class="sticker grid h-20 w-16 place-items-center rounded-2xl bg-white text-3xl font-black text-zinc-900 md:h-24 md:w-20 md:text-4xl">{{ v }}</div></div>
    </div>
    <div class="mt-6 grid grid-cols-2 gap-4 text-ink lg:grid-cols-4"><ProductCard v-for="p in list" :key="p.id" :product="p" sold /></div>
    <div class="mt-6 text-center"><RouterLink to="/shop?discounted=1" class="btn h-11 border-zinc-900 bg-accent px-6 text-zinc-900 shadow-[3px_3px_0_#1b1530]">همه حراجی‌ها</RouterLink></div>
  </section>
</template>
