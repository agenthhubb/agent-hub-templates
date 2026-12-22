<script setup lang="ts">
import { ref } from 'vue'
import { categories } from '@templates/storefront'

const email = ref('')
const ok = ref(false)
</script>

<template>
  <footer class="mt-32 border-t border-rule">
    <div class="frame grid gap-12 py-14 md:grid-cols-12">
      <div class="md:col-span-5">
        <p class="text-3xl font-black leading-tight md:text-4xl">کم، ولی خوب.</p>
        <p class="mt-4 max-w-sm text-sm leading-7 text-mute">مینو گزیده‌ای کوچک از اشیای دیجیتالی است که خودمان استفاده می‌کنیم. بدون شلوغی، بدون تبلیغ.</p>
        <form v-if="!ok" class="mt-8 flex max-w-sm items-end gap-3" @submit.prevent="ok = !!email">
          <label class="m-field flex-1"><span>ایمیل برای نامه ماهانه</span><input v-model="email" type="email" required dir="ltr" class="m-input"></label>
          <button class="m-btn m-btn-fill h-11">عضویت</button>
        </form>
        <p v-else class="mt-8 text-sm">ثبت شد. ماه بعد می‌بینیمت.</p>
      </div>
      <div v-for="col in [{ t: 'فروشگاه', l: categories.slice(0, 5).map((c) => [`/shop?category=${c.slug}`, c.title]) }, { t: 'کمک', l: [['/faq', 'پرسش‌ها'], ['/account/orders', 'سفارش‌ها'], ['/contact', 'تماس'], ['/about', 'درباره']] }, { t: 'دنبال کنید', l: [['#', 'اینستاگرام'], ['#', 'تلگرام'], ['#', 'لینکدین']] }]" :key="col.t" class="md:col-span-2">
        <p class="label mb-4">{{ col.t }}</p>
        <ul class="space-y-2 text-sm"><li v-for="l in col.l" :key="l[1]"><a v-if="l[0] === '#'" href="#" class="m-link">{{ l[1] }}</a><RouterLink v-else :to="l[0]!" class="m-link">{{ l[1] }}</RouterLink></li></ul>
      </div>
    </div>
    <div class="overflow-hidden border-t border-soft"><p class="frame select-none py-2 text-[24vw] font-black leading-[.85] tracking-tighter md:text-[18vw]" aria-hidden="true">مینو<span class="text-accent">.</span></p></div>
    <div class="frame flex flex-wrap justify-between gap-2 border-t border-soft py-4 text-xs text-mute"><span>© ۱۴۰۵ مینو — رابط نمونه، برندها فرضی‌اند.</span><span>تهران</span></div>
  </footer>
</template>
