<script setup lang="ts">
import { ArrowUpLeft } from 'lucide-vue-next'
import { photo } from '@templates/storefront'

const big = { kicker: 'جشنواره زمستانه', title: 'هدفون‌های بی‌سیم تا ۲۰٪ ارزان‌تر', to: '/shop?category=audio', img: photo('headphoneYellow', 1200) }
const tiles = [
  { t: 'گوشی‌های تازه', s: 'از ۱۸ میلیون', to: '/shop?category=mobile', img: photo('phoneColor', 600), c: 'bg-tint-b' },
  { t: 'ساعت هوشمند', s: 'تا ۱۵٪ تخفیف', to: '/shop?category=watch', img: photo('smartwatch', 600), c: 'bg-tint-a' },
  { t: 'میز کار', s: 'ارسال رایگان', to: '/shop?category=laptop', img: photo('laptopDesk', 600), c: 'bg-[#e8ecff]' },
  { t: 'گیمینگ', s: 'کنسول و دسته', to: '/shop?category=gaming', img: photo('console', 600), c: 'bg-[#ffe8e8]' },
]
</script>

<template>
  <section class="grid gap-3 md:grid-cols-4 md:grid-rows-2">
    <RouterLink :to="big.to" class="group relative col-span-2 row-span-2 min-h-72 overflow-hidden rounded-[1.75rem] bg-ink">
      <img :src="big.img" alt="" class="absolute inset-0 size-full object-cover opacity-90 transition duration-700 group-hover:scale-105">
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white md:p-8">
        <div><span class="badge bg-accent text-zinc-900">{{ big.kicker }}</span><p class="mt-3 max-w-sm text-2xl font-black leading-[1.5] md:text-3xl">{{ big.title }}</p></div>
        <span class="grid size-12 shrink-0 place-items-center rounded-full bg-white text-zinc-900 transition group-hover:-rotate-45"><ArrowUpLeft class="size-5" /></span>
      </div>
    </RouterLink>
    <RouterLink v-for="t in tiles" :key="t.t" :to="t.to" class="group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-[1.75rem] p-4 text-zinc-900" :class="t.c">
      <div class="relative z-10"><p class="font-black">{{ t.t }}</p><p class="mt-0.5 text-xs opacity-60">{{ t.s }}</p></div>
      <img :src="t.img" alt="" class="absolute -bottom-6 -left-6 size-32 rounded-full object-cover shadow-xl transition duration-500 group-hover:-translate-y-1 group-hover:rotate-6">
      <span class="relative z-10 grid size-8 place-items-center rounded-full bg-white/80"><ArrowUpLeft class="size-4" /></span>
    </RouterLink>
  </section>
</template>
