<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight, Zap } from 'lucide-vue-next'
import { HScroll, byTag, useCountdown } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const left = useCountdown()
const items = byTag('special')
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section class="relative overflow-hidden rounded-4xl bg-gradient-to-l from-brand-600 to-brand-500 p-4 md:p-6">
    <div class="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-white/10 blur-2xl" />
    <div class="relative flex gap-4">
      <div class="hidden w-48 shrink-0 flex-col items-center justify-center gap-4 text-center text-white lg:flex">
        <Zap class="size-14 fill-white/20" />
        <p class="text-2xl font-black leading-tight">پیشنهاد<br>شگفت‌انگیز</p>
        <div class="flex gap-1.5" dir="ltr">
          <span v-for="(v, k) in left" :key="k" class="grid size-11 place-items-center rounded-xl bg-white text-lg font-black text-brand-600">{{ v }}</span>
        </div>
        <RouterLink to="/shop?discounted=1" class="flex items-center gap-1 text-sm font-semibold">مشاهده همه <ChevronLeft class="size-4" /></RouterLink>
      </div>
      <div class="min-w-0 flex-1">
        <div class="mb-4 flex items-center justify-between text-white lg:hidden">
          <p class="flex items-center gap-2 text-lg font-black"><Zap class="size-6" /> شگفت‌انگیزها</p>
          <div class="flex gap-1" dir="ltr">
            <span v-for="(v, k) in left" :key="k" class="grid size-8 place-items-center rounded-lg bg-white text-sm font-black text-brand-600">{{ v }}</span>
          </div>
        </div>
        <HScroll ref="rail" class="-mx-1">
          <div v-for="p in items" :key="p.id" class="w-[46%] shrink-0 snap-start px-1 sm:w-[32%] md:w-[25%] xl:w-[20%]">
            <ProductCard :product="p" show-timer />
          </div>
        </HScroll>
      </div>
    </div>
    <div class="absolute bottom-6 left-6 hidden gap-1.5 lg:flex">
      <button class="grid size-9 place-items-center rounded-xl bg-white/20 text-white" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
      <button class="grid size-9 place-items-center rounded-xl bg-white/20 text-white" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
    </div>
  </section>
</template>
