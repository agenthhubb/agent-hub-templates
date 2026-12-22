<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight, Zap } from 'lucide-vue-next'
import { HScroll, byTag, useCountdown } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const left = useCountdown()
const list = byTag('special')
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section class="sale-band relative overflow-hidden rounded-[1.75rem] p-4 md:p-6">
    <svg class="pointer-events-none absolute -left-10 -top-16 size-72 text-white/[.06]" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" stroke-width="24" /></svg>
    <div class="relative mb-4 flex flex-wrap items-center justify-between gap-3 text-white">
      <div class="flex items-center gap-3">
        <span class="grid size-11 place-items-center rounded-lg border border-accent/60"><Zap class="size-5 text-accent" /></span>
        <div><p class="text-xl font-black">فروش ویژه</p><p class="text-xs text-white/70">فقط تا پایان امروز</p></div>
        <div class="ms-3 flex items-center gap-1 text-sm font-black" dir="ltr"><template v-for="(v, k, n) in left" :key="k"><span v-if="n">:</span><span class="rounded-md border border-accent/50 px-2 py-1 text-accent">{{ v }}</span></template></div>
      </div>
      <div class="flex items-center gap-1.5">
        <RouterLink to="/shop?discounted=1" class="btn h-9 bg-white/15 px-3 text-xs text-white hover:bg-white/25">مشاهده همه</RouterLink>
        <button class="grid size-9 place-items-center rounded-xl bg-white/15 text-white" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
        <button class="grid size-9 place-items-center rounded-lg bg-accent text-deep" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
      </div>
    </div>
    <HScroll ref="rail" class="relative -mx-1.5">
      <div v-for="p in list" :key="p.id" class="w-[48%] shrink-0 snap-start p-1.5 sm:w-[33.3%] md:w-[25%] xl:w-[20%]">
        <ProductCard :product="p" sold class="!border-0" />
      </div>
    </HScroll>
  </section>
</template>
