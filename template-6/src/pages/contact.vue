<script setup lang="ts">
import { ref } from 'vue'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-vue-next'
import { useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'تماس با ما | تکانو' })
const sent = ref(false)
const channels = [
  { icon: Phone, title: 'تلفن پشتیبانی', value: '۰۲۱-۹۱۰۰۰۰۰۰' },
  { icon: Mail, title: 'ایمیل', value: 'support@tekano.example' },
  { icon: MapPin, title: 'دفتر مرکزی', value: 'تهران، خیابان ولیعصر، برج نمونه' },
  { icon: Clock, title: 'ساعات پاسخ‌گویی', value: 'همه‌روزه ۸ تا ۲۴' },
]
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'تماس با ما' }]" />
    <h1 class="text-3xl font-black">تماس با ما</h1>
    <p class="mt-2 text-muted">سوال، پیشنهاد یا انتقادی دارید؟ خوشحال می‌شویم بشنویم.</p>
    <div class="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
      <div class="space-y-3">
        <div v-for="c in channels" :key="c.title" class="card flex items-center gap-4 p-5">
          <span class="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/10"><component :is="c.icon" class="size-5" /></span>
          <div><p class="text-xs text-muted">{{ c.title }}</p><p class="mt-0.5 font-bold">{{ c.value }}</p></div>
        </div>
        <div class="card grid aspect-[16/9] place-items-center bg-[radial-gradient(circle_at_center,var(--color-brand-100),transparent_60%)] text-sm text-muted">
          <span class="flex items-center gap-2"><MapPin class="size-5 text-brand-500" /> نقشه دفتر مرکزی</span>
        </div>
      </div>
      <form v-if="!sent" class="card grid gap-4 p-6 md:grid-cols-2" @submit.prevent="sent = true">
        <div><label class="label" for="cn">نام</label><input id="cn" class="input" required autocomplete="name"></div>
        <div><label class="label" for="cp">شماره تماس</label><input id="cp" class="input" dir="ltr" inputmode="tel"></div>
        <div class="md:col-span-2"><label class="label" for="cs">موضوع</label><select id="cs" class="input"><option>پیگیری سفارش</option><option>مرجوعی کالا</option><option>همکاری</option><option>سایر</option></select></div>
        <div class="md:col-span-2"><label class="label" for="cm">پیام</label><textarea id="cm" rows="6" class="input" required /></div>
        <button class="btn btn-primary md:col-span-2"><Send class="size-4" /> ارسال پیام</button>
      </form>
      <div v-else class="card grid place-items-center p-10 text-center">
        <div><p class="text-xl font-black text-emerald-600">پیام شما ارسال شد</p><p class="mt-2 text-sm text-muted">کارشناسان ما حداکثر ظرف ۲۴ ساعت پاسخ می‌دهند.</p></div>
      </div>
    </div>
  </div>
</template>
