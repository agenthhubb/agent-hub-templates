<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight, TicketPercent } from 'lucide-vue-next'
import { HScroll, byTag, useCountdown } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const left = useCountdown()
const list = byTag('special')
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section class="ticket flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-l from-primary to-deep text-white lg:flex-row">
    <div class="rings relative flex shrink-0 flex-row items-center justify-between gap-4 border-b-2 border-dashed border-white/30 p-6 lg:w-56 lg:flex-col lg:justify-center lg:border-b-0 lg:border-l-2 lg:text-center">
      <div>
        <TicketPercent class="size-9 text-accent lg:mx-auto" />
        <p class="mt-2 text-2xl font-black">فروش ویژه</p>
        <p class="text-xs text-white/70">فقط تا پایان امروز</p>
      </div>
      <div class="flex gap-1.5" dir="ltr">
        <div v-for="(v, k) in left" :key="k" class="flex flex-col items-center"><span class="grid h-11 w-10 place-items-center rounded-xl bg-white text-lg font-black text-primary shadow-lg">{{ v }}</span><span class="mt-1 text-[10px] text-white/70">{{ { h: 'ساعت', m: 'دقیقه', s: 'ثانیه' }[k] }}</span></div>
      </div>
      <RouterLink to="/shop?discounted=1" class="btn hidden h-9 bg-white/15 px-4 text-xs text-white hover:bg-white/25 lg:mt-2 lg:inline-flex">مشاهده همه</RouterLink>
    </div>
    <div class="relative min-w-0 flex-1 p-3 md:p-5">
      <div class="mb-2 flex justify-end gap-1.5 px-1.5">
        <button class="grid size-9 place-items-center rounded-full bg-white/15" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
        <button class="grid size-9 place-items-center rounded-full bg-white text-primary" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
      </div>
      <HScroll ref="rail" class="-mx-1.5">
        <div v-for="p in list" :key="p.id" class="w-[48%] shrink-0 snap-start p-1.5 sm:w-[33.3%] md:w-[25%]"><ProductCard :product="p" sold class="!border-0 text-ink" /></div>
      </HScroll>
    </div>
  </section>
</template>
