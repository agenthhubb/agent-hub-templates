<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpLeft, Instagram, Send, Youtube, Linkedin } from 'lucide-vue-next'
import { categories } from '@templates/storefront'
import ZLogo from '@/components/ZLogo.vue'

const email = ref('')
const done = ref(false)
const cols = [
  { t: 'فروشگاه', l: categories.slice(0, 5).map((c) => [`/shop?category=${c.slug}`, c.title]) },
  { t: 'کمک', l: [['/faq', 'پرسش‌های پرتکرار'], ['/account/orders', 'پیگیری سفارش'], ['/faq', 'بازگشت کالا'], ['/contact', 'تماس با ما']] },
  { t: 'زیگ', l: [['/about', 'درباره ما'], ['/blog', 'ژورنال'], ['/compare', 'مقایسه'], ['/categories', 'همه دسته‌ها']] },
]
</script>

<template>
  <footer class="mt-24">
    <section class="wrap">
      <div class="relative overflow-hidden rounded-[2rem] bg-lime p-8 text-[#121212] md:p-14">
        <p class="max-w-2xl text-3xl font-black leading-tight md:text-6xl md:leading-[1.1]">اول از همه خبردار شو.</p>
        <p class="mt-4 max-w-md text-sm font-medium opacity-70 md:text-base">لانچ‌ها، حراج‌های یک‌روزه و کدهای اختصاصی؛ هفته‌ای یک ایمیل، نه بیشتر.</p>
        <form v-if="!done" class="mt-8 flex max-w-lg gap-2" @submit.prevent="done = !!email">
          <input v-model="email" type="email" required dir="ltr" class="h-14 flex-1 rounded-full border-[1.5px] border-[#121212]/20 bg-white/60 px-6 text-sm outline-none focus:border-[#121212]" placeholder="you@example.com">
          <button class="z-btn h-14 bg-[#121212] px-8 text-white">عضویت</button>
        </form>
        <p v-else class="mt-8 text-lg font-black">✓ ثبت شد. منتظر ایمیل ما باش!</p>
        <svg viewBox="0 0 200 200" class="pointer-events-none absolute -bottom-16 -left-10 size-72 opacity-15 md:size-96" aria-hidden="true"><path d="M40 60h120L40 140h120" fill="none" stroke="#121212" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </div>
    </section>
    <div class="wrap grid gap-10 py-16 md:grid-cols-12">
      <div class="md:col-span-5">
        <ZLogo />
        <p class="mt-4 max-w-sm text-sm leading-7 text-muted">زیگ یک فروشگاه منتخب است؛ کمتر، اما بهتر. هر کالایی که اینجا می‌بینید را خودمان امتحان کرده‌ایم.</p>
        <div class="mt-6 flex gap-1">
          <a v-for="(s, i) in [Instagram, Send, Youtube, Linkedin]" :key="i" href="#" class="z-icon border border-line" aria-label="شبکه اجتماعی"><component :is="s" class="size-[18px]" /></a>
        </div>
      </div>
      <div v-for="c in cols" :key="c.t" class="md:col-span-2">
        <p class="eyebrow mb-4">{{ c.t }}</p>
        <ul class="space-y-3 text-sm font-semibold">
          <li v-for="l in c.l" :key="l[1]"><RouterLink :to="l[0]" class="group inline-flex items-center gap-1 hover:text-violet">{{ l[1] }} <ArrowUpLeft class="size-3.5 opacity-0 transition group-hover:opacity-100" /></RouterLink></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-line">
      <div class="wrap flex flex-col justify-between gap-2 py-6 text-xs text-muted md:flex-row">
        <p>© ۱۴۰۵ زیگ — نمونه رابط کاربری؛ برندها و کالاها فرضی‌اند.</p>
        <p>طراحی‌شده با Vue و Tailwind</p>
      </div>
    </div>
    <p class="pointer-events-none select-none overflow-hidden whitespace-nowrap text-center text-[22vw] font-black leading-[0.8] tracking-tighter text-soft" aria-hidden="true">ZIG STORE</p>
  </footer>
</template>
