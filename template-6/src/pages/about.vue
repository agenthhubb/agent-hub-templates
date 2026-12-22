<script setup lang="ts">
import { Users, Package, MapPin, Award } from 'lucide-vue-next'
import { fa, photo, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'درباره تکانو' })
const stats = [
  { icon: Users, value: '۲ میلیون+', label: 'مشتری راضی' },
  { icon: Package, value: '۱۲ هزار', label: 'کالای متنوع' },
  { icon: MapPin, value: '۴۳۰', label: 'شهر تحت پوشش' },
  { icon: Award, value: '۹ سال', label: 'تجربه' },
]
const values = [
  ['اصالت، خط قرمز ما', 'هر کالایی که در تکانو می‌بینید، از مسیر رسمی تأمین شده و ضمانت اصالت دارد.'],
  ['سرعت در همه‌چیز', 'از پاسخ‌گویی پشتیبانی تا ارسال سفارش؛ وقت شما برای ما ارزشمند است.'],
  ['شفافیت قیمت', 'قیمت‌ها روزانه به‌روزرسانی می‌شوند و هزینه پنهانی در کار نیست.'],
]
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'درباره ما' }]" />
    <section class="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <span class="badge bg-brand-50 text-brand-600 dark:bg-brand-500/10">داستان ما</span>
        <h1 class="mt-4 text-3xl font-black leading-snug md:text-5xl md:leading-tight">خرید دیجیتال را <span class="text-brand-500">ساده</span> کرده‌ایم.</h1>
        <p class="mt-5 leading-8 text-muted">تکانو از یک ایده کوچک شروع شد: اینکه خرید کالای دیجیتال باید به اندازه استفاده از آن لذت‌بخش باشد. امروز با تیمی بیش از ۲۰۰ نفره، هر روز هزاران سفارش را با دقت و سرعت به دست مشتریان می‌رسانیم.</p>
        <div class="mt-8 flex gap-3">
          <RouterLink to="/shop" class="btn btn-primary">شروع خرید</RouterLink>
          <RouterLink to="/contact" class="btn btn-ghost">تماس با ما</RouterLink>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <img :src="photo('deskFlatlay', 700)" alt="" class="aspect-[3/4] w-full rounded-4xl object-cover">
        <img :src="photo('setupFlatlay', 700)" alt="" class="mt-10 aspect-[3/4] w-full rounded-4xl object-cover">
      </div>
    </section>
    <section class="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div v-for="s in stats" :key="s.label" class="card p-6 text-center">
        <component :is="s.icon" class="mx-auto size-8 text-brand-500" />
        <p class="mt-3 text-2xl font-black">{{ s.value }}</p>
        <p class="text-sm text-muted">{{ s.label }}</p>
      </div>
    </section>
    <section class="mt-16">
      <h2 class="mb-6 text-2xl font-black">ارزش‌های ما</h2>
      <div class="grid gap-4 md:grid-cols-3">
        <div v-for="(v, i) in values" :key="v[0]" class="card p-6">
          <p class="text-4xl font-black text-brand-500/30">{{ fa(i + 1) }}</p>
          <p class="mt-3 text-lg font-extrabold">{{ v[0] }}</p>
          <p class="mt-2 text-sm leading-7 text-muted">{{ v[1] }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
