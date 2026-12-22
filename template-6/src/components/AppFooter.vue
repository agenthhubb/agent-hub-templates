<script setup lang="ts">
import { ref } from 'vue'
import { Truck, ShieldCheck, Headphones, RotateCcw, Phone, Mail, MapPin, Instagram, Send, Linkedin, Youtube, ArrowUpLeft, ChevronUp } from 'lucide-vue-next'
import { categories, fa } from '@templates/storefront'
import Logo from '@/components/Logo.vue'

const perks = [
  { icon: Truck, title: 'ارسال سریع', desc: 'تحویل اکسپرس در تهران' },
  { icon: ShieldCheck, title: 'ضمانت اصالت', desc: 'تمام کالاها اورجینال' },
  { icon: RotateCcw, title: '۷ روز بازگشت', desc: 'بدون قید و شرط' },
  { icon: Headphones, title: 'پشتیبانی ۲۴/۷', desc: 'همیشه کنارتان هستیم' },
]
const cols = [
  { title: 'با تکانو', links: [['/about', 'درباره ما'], ['/contact', 'تماس با ما'], ['/blog', 'مجله تکانو'], ['/faq', 'سوالات متداول']] },
  { title: 'خدمات مشتریان', links: [['/account/orders', 'پیگیری سفارش'], ['/faq', 'رویه بازگشت کالا'], ['/faq', 'شیوه‌های پرداخت'], ['/compare', 'مقایسه کالا']] },
  { title: 'دسته‌های محبوب', links: categories.slice(0, 4).map((c) => [`/shop?category=${c.slug}`, c.title]) },
]
const email = ref('')
const subscribed = ref(false)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="mt-20 border-t border-line bg-card">
    <div class="container-x">
      <div class="grid grid-cols-2 gap-4 border-b border-line py-8 lg:grid-cols-4">
        <div v-for="p in perks" :key="p.title" class="flex items-center gap-3">
          <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"><component :is="p.icon" class="size-6" /></span>
          <div>
            <p class="text-sm font-bold">{{ p.title }}</p>
            <p class="text-xs text-muted">{{ p.desc }}</p>
          </div>
        </div>
      </div>

      <div class="grid gap-10 py-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <Logo />
          <p class="mt-4 max-w-sm text-sm leading-7 text-muted">تکانو، فروشگاه آنلاین کالای دیجیتال با تمرکز بر تجربه خریدی ساده، سریع و مطمئن. هر روز با تخفیف‌های تازه کنار شما هستیم.</p>
          <ul class="mt-5 space-y-2.5 text-sm">
            <li class="flex items-center gap-2"><Phone class="size-4 text-muted" /> <span dir="ltr">۰۲۱-۹۱۰۰ ۰۰۰۰</span></li>
            <li class="flex items-center gap-2"><Mail class="size-4 text-muted" /> support@tekano.example</li>
            <li class="flex items-center gap-2"><MapPin class="size-4 text-muted" /> تهران، خیابان ولیعصر، برج نمونه</li>
          </ul>
        </div>
        <div v-for="c in cols" :key="c.title" class="lg:col-span-2">
          <p class="mb-4 font-bold">{{ c.title }}</p>
          <ul class="space-y-3 text-sm text-muted">
            <li v-for="l in c.links" :key="l[1]"><RouterLink :to="l[0]" class="transition hover:text-brand-600">{{ l[1] }}</RouterLink></li>
          </ul>
        </div>
        <div class="lg:col-span-2">
          <p class="mb-4 font-bold">نمادهای اعتماد</p>
          <div class="flex gap-3">
            <div v-for="n in 2" :key="n" class="grid size-20 place-items-center rounded-2xl border border-dashed border-line text-[11px] text-muted">نماد {{ fa(n) }}</div>
          </div>
        </div>
      </div>

      <div class="card mb-10 flex flex-col items-start gap-5 bg-page p-6 md:flex-row md:items-center">
        <div class="flex-1">
          <p class="font-bold">از تخفیف‌ها جا نمونی!</p>
          <p class="mt-1 text-sm text-muted">ایمیلت رو بده تا پیشنهادهای ویژه رو زودتر از بقیه بفرستیم.</p>
        </div>
        <form v-if="!subscribed" class="flex w-full gap-2 md:w-auto" @submit.prevent="subscribed = !!email">
          <input v-model="email" type="email" required class="input md:w-72" placeholder="ایمیل شما" dir="ltr">
          <button class="btn btn-primary">عضویت <ArrowUpLeft class="size-4" /></button>
        </form>
        <p v-else class="text-sm font-semibold text-emerald-600">عضویت شما ثبت شد. ممنونیم!</p>
        <div class="flex gap-2">
          <a v-for="(s, i) in [Instagram, Send, Linkedin, Youtube]" :key="i" href="#" class="btn btn-ghost btn-icon" aria-label="شبکه اجتماعی"><component :is="s" class="size-5" /></a>
        </div>
      </div>
    </div>
    <div class="border-t border-line">
      <div class="container-x flex items-center justify-between py-5 text-xs text-muted">
        <p>© ۱۴۰۵ تکانو. نمونه رابط کاربری فروشگاه؛ همه نام‌ها و کالاها فرضی‌اند.</p>
        <button class="btn btn-ghost h-9 px-3 text-xs" @click="toTop"><ChevronUp class="size-4" /> بالای صفحه</button>
      </div>
    </div>
  </footer>
</template>
