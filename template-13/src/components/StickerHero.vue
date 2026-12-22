<script setup lang="ts">
import { ArrowUpLeft } from 'lucide-vue-next'
import { getProduct, toman } from '@templates/storefront'

const stickers = [
  { p: getProduct('sonora-buds-pro-2')!, cls: 'right-[4%] top-[6%] w-[38%] rotate-[-8deg]' },
  { p: getProduct('aurix-watch-5')!, cls: 'left-[6%] top-[2%] w-[34%] rotate-[7deg]' },
  { p: getProduct('nova-x9-pro')!, cls: 'left-[26%] bottom-[2%] w-[40%] rotate-[-3deg]' },
]
</script>

<template>
  <section class="pop-shadow relative grid overflow-hidden rounded-[2rem] bg-primary text-white md:grid-cols-2">
    <div class="relative z-10 p-7 md:p-12">
      <span class="sticker inline-block -rotate-3 rounded-full bg-accent px-3 py-1 text-xs font-black text-zinc-900">جدید! زمستان ۱۴۰۵</span>
      <h1 class="mt-5 text-4xl font-black leading-[1.35] md:text-6xl">گجت بخر،<br>کیف کن!</h1>
      <p class="mt-4 max-w-sm leading-8 text-white/85">هدفون، ساعت، گوشی و کلی اسباب‌بازی دیجیتال دیگه، با تخفیف‌هایی که هر روز عوض می‌شن.</p>
      <div class="mt-7 flex flex-wrap gap-3"><RouterLink to="/shop" class="btn h-12 border-zinc-900 bg-accent px-6 text-zinc-900 shadow-[4px_4px_0_#1b1530]">بزن بریم <ArrowUpLeft class="size-4" /></RouterLink><RouterLink to="/shop?discounted=1" class="btn h-12 border-white/70 px-6 text-white">تخفیف‌دارها</RouterLink></div>
    </div>
    <div class="relative min-h-80 md:min-h-[26rem]">
      <svg class="absolute inset-0 m-auto size-[90%] text-white/10" viewBox="0 0 200 200" aria-hidden="true"><path fill="currentColor" d="M44.7-61.3C57.5-52.2 67.1-38.4 72.6-22.6 78.1-6.7 79.5 11.1 72.7 25.1 65.9 39.1 50.9 49.3 35.5 57.5 20.1 65.7 4.3 71.9-12.6 72.6-29.5 73.3-47.5 68.4-58.6 56.7-69.7 45-73.9 26.5-74.5 8.5-75.1-9.5-72.1-27-62.6-40.4-53.1-53.8-37.1-63.2-21.1-70.8-5.1-78.4 10.9-84.2 24.6-79.3 38.3-74.4 31.9-70.4 44.7-61.3Z" transform="translate(100 100)" /></svg>
      <RouterLink v-for="s in stickers" :key="s.p.id" :to="`/product/${s.p.slug}`" class="absolute rounded-2xl border-2 border-zinc-900 bg-white p-2 pb-8 shadow-[5px_5px_0_#1b1530] transition hover:z-10 hover:rotate-0 hover:scale-105" :class="s.cls">
        <img :src="s.p.image" :alt="s.p.title" class="aspect-square w-full rounded-xl object-cover">
        <span class="absolute inset-x-2 bottom-1.5 truncate text-center text-[11px] font-black text-zinc-900">{{ toman(s.p.price) }}</span>
      </RouterLink>
      <span class="sticker absolute bottom-[18%] right-[6%] grid size-20 rotate-12 place-items-center rounded-full bg-hot text-center text-sm font-black leading-5 text-white">تا<br>۲۰٪</span>
    </div>
  </section>
</template>
