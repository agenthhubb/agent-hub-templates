<script setup lang="ts">
import { byTag, useCountdown } from '@templates/storefront'
import PCard from '@/components/PCard.vue'

const left = useCountdown()
const list = byTag('special')
</script>

<template>
  <section class="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary to-[#b06cf0] p-5 text-white md:p-8">
    <div class="pointer-events-none absolute -left-10 -top-10 size-64 rounded-full bg-white/10 blur-2xl" />
    <div class="relative mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-2xl font-black md:text-3xl">⚡ پیشنهادهای لحظه‌ای</p>
        <p class="mt-1 text-sm text-white/75">قیمت‌ها فقط تا پایان امروز معتبرند</p>
      </div>
      <div class="flex items-center gap-2" dir="ltr">
        <template v-for="(v, k, idx) in left" :key="k">
          <span v-if="idx" class="font-black">:</span>
          <span class="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-xl font-black backdrop-blur">{{ v }}</span>
        </template>
      </div>
    </div>
    <div class="no-scrollbar relative -mx-1.5 flex snap-x overflow-x-auto">
      <div v-for="p in list" :key="p.id" class="w-[48%] shrink-0 snap-start px-1.5 text-ink sm:w-[33%] md:w-[25%] xl:w-[20%]">
        <PCard :product="p" />
      </div>
    </div>
  </section>
</template>
