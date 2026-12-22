<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronLeft, ChevronRight, ArrowUpLeft } from 'lucide-vue-next'
import { photo } from '@templates/storefront'

const slides = [
  { kicker: 'جشنواره یلدا', title: 'تا ۳۰٪ تخفیف لپ‌تاپ‌ها', text: 'متنوع‌ترین مدل‌ها با گارانتی معتبر و ارسال رایگان', cta: 'خرید لپ‌تاپ', to: '/shop?category=laptop', image: photo('laptopPurple', 1400), tone: 'from-brand-600 to-brand-400' },
  { kicker: 'صدای خالص', title: 'هدفون‌هایی که دنیا را ساکت می‌کنند', text: 'حذف نویز فعال، باتری ۴۰ ساعته، طراحی سبک', cta: 'مشاهده هدفون‌ها', to: '/shop?category=audio', image: photo('headphoneBlack', 1400), tone: 'from-zinc-900 to-zinc-700' },
  { kicker: 'نسل جدید', title: 'گوشی‌های پرچمدار ۱۴۰۵', text: 'خرید اقساطی بدون کارمزد در ۴ قسط', cta: 'خرید گوشی', to: '/shop?category=mobile', image: photo('phoneColor', 1400), tone: 'from-indigo-700 to-sky-500' },
]
const i = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
const go = (n: number) => (i.value = (n + slides.length) % slides.length)
const start = () => {
  clearInterval(timer)
  timer = setInterval(() => go(i.value + 1), 6000)
}
const pause = () => clearInterval(timer)
onMounted(start)
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="relative overflow-hidden rounded-4xl" @mouseenter="pause" @mouseleave="start">
    <div class="relative aspect-[16/10] sm:aspect-[21/9] lg:aspect-[24/9]">
      <TransitionGroup name="hero">
        <div v-for="(s, idx) in slides" v-show="idx === i" :key="idx" class="absolute inset-0 grid grid-cols-1 bg-gradient-to-l md:grid-cols-2" :class="s.tone">
          <div class="relative z-10 flex flex-col justify-center gap-3 p-6 text-white sm:p-10 lg:p-14">
            <span class="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">{{ s.kicker }}</span>
            <h1 class="max-w-md text-2xl font-black leading-tight sm:text-4xl lg:text-5xl">{{ s.title }}</h1>
            <p class="hidden max-w-sm text-sm text-white/80 sm:block">{{ s.text }}</p>
            <RouterLink :to="s.to" class="btn mt-2 w-fit bg-white text-zinc-900 hover:bg-white/90">{{ s.cta }} <ArrowUpLeft class="size-4" /></RouterLink>
          </div>
          <div class="absolute inset-0 md:relative">
            <img :src="s.image" :alt="s.title" class="size-full object-cover opacity-40 md:opacity-100 md:[mask-image:linear-gradient(to_left,transparent,black_35%)]">
          </div>
        </div>
      </TransitionGroup>
    </div>
    <div class="absolute bottom-5 right-6 z-20 flex items-center gap-1.5 sm:right-10 lg:right-14">
      <button v-for="(_, idx) in slides" :key="idx" class="h-2 rounded-full bg-white transition-all" :class="idx === i ? 'w-7' : 'w-2 opacity-50'" :aria-label="`اسلاید ${idx + 1}`" @click="go(idx)" />
    </div>
    <div class="absolute bottom-4 left-4 z-20 hidden gap-2 md:flex">
      <button class="grid size-10 place-items-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30" aria-label="قبلی" @click="go(i - 1)"><ChevronRight class="size-5" /></button>
      <button class="grid size-10 place-items-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30" aria-label="بعدی" @click="go(i + 1)"><ChevronLeft class="size-5" /></button>
    </div>
  </section>
</template>

<style scoped>
.hero-enter-active, .hero-leave-active { transition: opacity .6s; }
.hero-enter-from, .hero-leave-to { opacity: 0; }
</style>
