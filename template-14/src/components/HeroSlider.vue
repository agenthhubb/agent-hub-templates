<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowUpLeft } from 'lucide-vue-next'
import { fa, photo } from '@templates/storefront'

const slides = [
  { kicker: 'Winter Edit', title: 'صدای ناب،\nبی‌سیم و بی‌دغدغه', text: 'هدفون‌های منتخب با تا ۲۰٪ تخفیف ویژه زمستان.', cta: 'خرید هدفون', to: '/shop?category=audio', img: photo('headphoneYellow', 1000) },
  { kicker: 'New Arrivals', title: 'گوشی‌های تازه\nبا گارانتی معتبر', text: 'جدیدترین پرچم‌دارها، با ضمانت اصالت ساتیا.', cta: 'مشاهده گوشی‌ها', to: '/shop?category=mobile', img: photo('phoneColor', 1000) },
  { kicker: 'Work Studio', title: 'میز کاری\nدر خور شما', text: 'لپ‌تاپ‌ها و لوازم جانبی با ارسال رایگان.', cta: 'خرید لپ‌تاپ', to: '/shop?category=laptop', img: photo('laptopDesk', 1000) },
]
const i = ref(0)
let t: ReturnType<typeof setInterval> | undefined
const play = () => {
  clearInterval(t)
  t = setInterval(() => (i.value = (i.value + 1) % slides.length), 6000)
}
onMounted(play)
onBeforeUnmount(() => clearInterval(t))
function go(n: number) {
  i.value = n
  play()
}
</script>

<template>
  <section>
    <div class="sale-band relative overflow-hidden rounded-[1.25rem] text-white">
      <div class="relative min-h-[340px] md:aspect-[5/2] md:min-h-0">
        <TransitionGroup name="fade">
          <RouterLink v-for="(s, n) in slides" v-show="n === i" :key="n" :to="s.to" class="absolute inset-0 grid grid-cols-[1fr_auto] items-center gap-6 p-6 md:px-12">
            <div class="relative z-10 min-w-0">
              <p class="kicker" dir="ltr" style="text-align: right">{{ s.kicker }}</p>
              <p class="mt-4 whitespace-pre-line text-2xl font-black leading-[1.5] md:text-[2.6rem]">{{ s.title }}</p>
              <p class="mt-3 hidden max-w-sm text-sm leading-7 text-white/65 sm:block">{{ s.text }}</p>
              <span class="mt-6 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-bold text-accent">{{ s.cta }} <ArrowUpLeft class="size-4" /></span>
            </div>
            <div class="gold-frame isolate w-32 rounded-[1rem] sm:w-48 md:w-64"><img :src="s.img" alt="" class="aspect-[4/5] w-full rounded-[1rem] object-cover"></div>
          </RouterLink>
        </TransitionGroup>
      </div>
      <div class="absolute bottom-5 right-6 flex items-center gap-3 md:right-12">
        <button v-for="(_, n) in slides" :key="n" class="text-xs font-bold transition" :class="n === i ? 'text-accent' : 'text-white/40 hover:text-white/70'" :aria-label="`اسلاید ${n + 1}`" @click="go(n)">{{ fa(String(n + 1).padStart(2, '0')) }}</button>
        <span class="h-px w-16 bg-white/20"><span class="block h-full bg-accent transition-all duration-500" :style="{ width: ((i + 1) / slides.length) * 100 + '%' }" /></span>
      </div>
    </div>
  </section>
</template>
