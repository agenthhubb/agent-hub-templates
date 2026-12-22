<script setup lang="ts">
import { ref } from 'vue'
import { Truck, ShieldCheck, RotateCcw, Headphones, Instagram, Send, Linkedin, Youtube } from 'lucide-vue-next'
import { categories } from '@templates/storefront'
import PLogo from '@/components/PLogo.vue'

const perks = [[Truck, 'ارسال سریع', 'تحویل از ۱ روز کاری'], [ShieldCheck, 'اصالت کالا', 'ضمانت بازگشت وجه'], [RotateCcw, 'مرجوعی آسان', '۷ روز مهلت'], [Headphones, 'پشتیبانی', 'همه روزه تا ۲۴']] as const
const email = ref('')
const ok = ref(false)
</script>

<template>
  <footer class="box mt-24 pb-28 lg:pb-8">
    <div class="tile overflow-hidden">
      <div class="grid grid-cols-2 gap-3 p-5 md:grid-cols-4 md:p-8">
        <div v-for="p in perks" :key="p[1]" class="flex items-center gap-3 rounded-3xl bg-primary/[.05] p-4">
          <span class="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-2 text-white"><component :is="p[0]" class="size-5" /></span>
          <div><p class="text-sm font-black">{{ p[1] }}</p><p class="text-[11px] text-muted">{{ p[2] }}</p></div>
        </div>
      </div>
      <div class="grid gap-10 px-5 pb-8 md:grid-cols-12 md:px-8">
        <div class="md:col-span-4">
          <PLogo />
          <p class="mt-4 text-sm leading-7 text-muted">پرتو، خریدی سبک و دلنشین. کالای اصل، قیمت منصفانه و ارسالی که منتظرت نمی‌گذارد.</p>
          <div class="mt-5 flex gap-1"><a v-for="(s, i) in [Instagram, Send, Linkedin, Youtube]" :key="i" href="#" class="p-round bg-primary/[.06]" aria-label="شبکه اجتماعی"><component :is="s" class="size-[18px]" /></a></div>
        </div>
        <div v-for="col in [{ t: 'خرید', l: categories.slice(0, 4).map((c) => [`/shop?category=${c.slug}`, c.title]) }, { t: 'راهنما', l: [['/faq', 'سوالات متداول'], ['/account/orders', 'پیگیری سفارش'], ['/contact', 'تماس با ما'], ['/about', 'درباره ما']] }]" :key="col.t" class="md:col-span-2">
          <p class="mb-4 font-black">{{ col.t }}</p>
          <ul class="space-y-2.5 text-sm text-muted"><li v-for="l in col.l" :key="l[1]"><RouterLink :to="l[0]" class="hover:text-primary">{{ l[1] }}</RouterLink></li></ul>
        </div>
        <div class="md:col-span-4">
          <p class="mb-2 font-black">خبرنامه پرتو</p>
          <p class="mb-4 text-sm text-muted">هر هفته یک ایمیل با بهترین تخفیف‌ها.</p>
          <form v-if="!ok" class="flex gap-2 rounded-full bg-primary/[.06] p-1.5" @submit.prevent="ok = !!email">
            <input v-model="email" type="email" required dir="ltr" class="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" placeholder="email@example.com" aria-label="ایمیل">
            <button class="p-btn p-btn-main h-10">عضویت</button>
          </form>
          <p v-else class="text-sm font-bold text-primary">عضو شدی! ✨</p>
        </div>
      </div>
      <p class="border-t border-line px-8 py-5 text-center text-xs text-muted">© ۱۴۰۵ پرتو — نمونه رابط کاربری؛ برندها و کالاها فرضی‌اند.</p>
    </div>
  </footer>
</template>
