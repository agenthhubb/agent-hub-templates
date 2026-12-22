<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowUpLeft, Zap } from 'lucide-vue-next'
import { fa, getProduct, photo, useCountdown } from '@templates/storefront'

const left = useCountdown()
const deal = getProduct('sonora-buds-pro-2')!
const slides = [
  { title: ['صدا', 'را از نو', 'بشنو.'], text: 'هدفون‌های روگوشی با حذف نویز هوشمند و ۴۰ ساعت شارژ.', to: '/shop?category=audio', image: photo('headphoneYellow', 1400), bg: 'bg-[#f0d64a]' },
  { title: ['کار', 'کمتر،', 'کارایی بیشتر.'], text: 'لپ‌تاپ‌های سبک برای کسانی که همیشه در حرکت‌اند.', to: '/shop?category=laptop', image: photo('laptopSilver', 1400), bg: 'bg-[#cfd6dd]' },
  { title: ['زمان', 'روی', 'مچ تو.'], text: 'ساعت‌های هوشمند با پایش سلامت و بدنه آلومینیومی.', to: '/shop?category=watch', image: photo('watchWhite', 1400), bg: 'bg-[#e8c3c0]' },
]
const i = ref(0)
let t: ReturnType<typeof setInterval> | undefined
onMounted(() => (t = setInterval(() => (i.value = (i.value + 1) % slides.length), 7000)))
onBeforeUnmount(() => clearInterval(t))
</script>

<template>
  <section class="grid gap-3 lg:grid-cols-12 lg:grid-rows-2">
    <!-- main -->
    <div class="relative min-h-[460px] overflow-hidden rounded-[2rem] text-[#121212] lg:col-span-8 lg:row-span-2 lg:min-h-[620px]" :class="slides[i]!.bg">
      <Transition name="fade" mode="out-in">
        <div :key="i" class="absolute inset-0">
          <img :src="slides[i]!.image" alt="" class="absolute inset-0 size-full object-cover opacity-50 mix-blend-multiply md:opacity-100">
          <div class="relative flex h-full flex-col justify-between p-7 md:p-12">
            <p class="eyebrow !text-[#121212]/70">کالکشن زمستان ۱۴۰۵</p>
            <div>
              <h1 class="text-[3.25rem] font-black leading-[0.95] tracking-tight md:text-[6.5rem]">
                <span v-for="(w, k) in slides[i]!.title" :key="k" class="block">{{ w }}</span>
              </h1>
              <p class="mt-5 max-w-xs text-sm font-semibold opacity-75 md:text-base">{{ slides[i]!.text }}</p>
              <RouterLink :to="slides[i]!.to" class="z-btn mt-7 bg-[#121212] text-white">همین حالا ببین <ArrowUpLeft class="size-4" /></RouterLink>
            </div>
          </div>
        </div>
      </Transition>
      <div class="absolute bottom-7 left-7 flex gap-2 md:bottom-12 md:left-12">
        <button v-for="(_, k) in slides" :key="k" class="h-1.5 rounded-full bg-[#121212] transition-all" :class="k === i ? 'w-10' : 'w-3 opacity-30'" :aria-label="`اسلاید ${k + 1}`" @click="i = k" />
      </div>
    </div>

    <!-- deal tile -->
    <RouterLink :to="`/product/${deal.slug}`" class="group relative overflow-hidden rounded-[2rem] bg-[#121212] p-6 text-white lg:col-span-4">
      <div class="relative z-10 flex h-full flex-col">
        <p class="flex items-center gap-2 text-xs font-bold text-lime"><Zap class="size-4 fill-lime" /> پیشنهاد امروز</p>
        <p class="mt-2 max-w-[60%] text-xl font-black leading-snug">{{ deal.en }}</p>
        <p class="mt-1 text-sm opacity-60"><del>{{ fa(deal.oldPrice!) }}</del></p>
        <p class="text-2xl font-black text-lime">{{ fa(deal.price) }}</p>
        <div class="relative z-10 mt-auto flex w-fit gap-1.5 pt-6" dir="ltr">
          <span v-for="(v, k) in left" :key="k" class="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-lg font-black">{{ v }}</span>
        </div>
      </div>
      <img :src="deal.image" :alt="deal.title" class="absolute -bottom-6 -left-6 size-56 rounded-full object-cover transition duration-700 group-hover:scale-110">
    </RouterLink>

    <!-- category tile -->
    <RouterLink to="/shop?category=gaming" class="group relative min-h-56 overflow-hidden rounded-[2rem] bg-violet p-6 text-white lg:col-span-4">
      <img :src="photo('console', 900)" alt="" class="absolute inset-0 size-full object-cover opacity-40 mix-blend-luminosity transition duration-700 group-hover:scale-105">
      <div class="relative flex h-full flex-col justify-between">
        <p class="eyebrow !text-white/70">Gaming Week</p>
        <div class="flex items-end justify-between">
          <p class="text-3xl font-black leading-tight">بازی<br>شروع شد.</p>
          <span class="grid size-12 place-items-center rounded-full bg-white text-[#121212] transition group-hover:rotate-45"><ArrowUpLeft class="size-5" /></span>
        </div>
      </div>
    </RouterLink>
  </section>
</template>
