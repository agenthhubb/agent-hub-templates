<script setup lang="ts">
import { ShieldCheck, BadgePercent, Headphones, Truck, Phone, Mail, MapPin, Instagram, Send, Linkedin, ArrowUp } from 'lucide-vue-next'
import { categories } from '@templates/storefront'
import Logo from '@/components/Logo.vue'
import Marquee from '@/components/Marquee.vue'

const perks = [[ShieldCheck, 'ضمانت اصالت', 'تضمین اصل بودن کالا'], [BadgePercent, 'بهترین قیمت', 'خرید با قیمت رقابتی'], [Headphones, 'پشتیبانی خوب', 'همه روزه پاسخگوییم'], [Truck, 'ارسال سریع', 'تحویل سریع سفارش‌ها']] as const
const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="mt-16 border-t-2 border-edge bg-surface"><Marquee />
    <div class="wrap py-10">
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div v-for="p in perks" :key="p[1]" class="flex items-center gap-3 rounded-2xl border border-line p-4">
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><component :is="p[0]" class="size-5" /></span>
          <div><p class="text-sm font-black">{{ p[1] }}</p><p class="text-[11px] text-muted">{{ p[2] }}</p></div>
        </div>
      </div>
      <div class="mt-10 grid gap-10 md:grid-cols-12">
        <div class="md:col-span-4">
          <Logo />
          <ul class="mt-5 space-y-3 text-sm text-muted">
            <li class="flex items-center gap-2"><Phone class="size-4" />۰۲۱-۹۱۰۰۰۰۰۰</li>
            <li class="flex items-center gap-2"><Mail class="size-4" />support@piko.example</li>
            <li class="flex items-center gap-2"><MapPin class="size-4" />تهران، خیابان ولیعصر، پلاک ۱۰</li>
          </ul>
        </div>
        <div v-for="col in [{ t: 'دسترسی سریع', l: [['/shop', 'فروشگاه'], ['/blog', 'مجله'], ['/compare', 'مقایسه'], ['/faq', 'سوالات متداول']] }, { t: 'محبوب‌ها', l: categories.slice(0, 4).map((c) => [`/shop?category=${c.slug}`, c.title]) }]" :key="col.t" class="md:col-span-2">
          <p class="mb-4 font-black">{{ col.t }}</p>
          <ul class="space-y-2.5 text-sm text-muted"><li v-for="l in col.l" :key="l[1]"><RouterLink :to="l[0]" class="hover:text-primary">{{ l[1] }}</RouterLink></li></ul>
        </div>
        <div class="md:col-span-4">
          <p class="mb-4 font-black">نماد اعتماد</p>
          <div class="flex gap-3"><span v-for="n in ['نماد', 'ساماندهی']" :key="n" class="grid size-24 place-items-center rounded-2xl border border-line text-center text-[11px] font-bold text-muted"><ShieldCheck class="mx-auto mb-1 size-7 text-primary" />{{ n }}</span></div>
        </div>
      </div>
      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <div class="flex items-center gap-2 text-sm"><span class="text-muted">ما را دنبال کنید:</span><a v-for="(s, i) in [Instagram, Send, Linkedin]" :key="i" href="#" class="icon-btn border border-line" aria-label="شبکه اجتماعی"><component :is="s" class="size-4" /></a></div>
        <button class="btn btn-ghost h-10 text-xs" @click="top">بازگشت به بالا <ArrowUp class="size-4" /></button>
      </div>
      <p class="mt-6 text-center text-xs text-muted">© ۱۴۰۵ پیکو — رابط کاربری نمونه؛ برندها و کالاها فرضی‌اند.</p>
    </div>
  </footer>
</template>
