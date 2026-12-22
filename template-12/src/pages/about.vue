<script setup lang="ts">
import { ShieldCheck, Truck, Headphones, Sparkles } from 'lucide-vue-next'
import { useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'درباره آرکا' })
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'درباره ما' }]" />
    <section class="sale-band relative overflow-hidden rounded-[1.75rem] px-6 py-14 text-center text-white md:py-20">
      <h1 class="text-3xl font-black md:text-5xl">هر خرید، یک تجربه گرم</h1>
      <p class="mx-auto mt-4 max-w-xl leading-8 text-white/80">آرکا یعنی «پل و طاق»؛ جایی که خرید آنلاین، اعتماد و سرعت به هم می‌رسند. ما کالاهای اصل را با قیمت منصفانه به دستتان می‌رسانیم.</p>
    </section>
    <div class="-mt-10 grid grid-cols-2 gap-3 px-4 md:grid-cols-4">
      <div v-for="s in [['+۱۲۰ هزار', 'مشتری راضی'], ['+۴ هزار', 'کالای اصل'], ['۳۱', 'شهر با ارسال یک‌روزه'], ['۹۸٪', 'رضایت از پشتیبانی']]" :key="s[1]" class="card relative p-5 text-center shadow-xl"><p class="text-2xl font-black text-primary">{{ s[0] }}</p><p class="mt-1 text-xs text-muted">{{ s[1] }}</p></div>
    </div>
    <div class="mt-12 grid gap-4 md:grid-cols-4">
      <div v-for="v in [[ShieldCheck, 'اصالت کالا', 'همه کالاها اصل و با گارانتی رسمی‌اند.'], [Truck, 'ارسال سریع', 'از انبارهای منطقه‌ای در کمترین زمان.'], [Headphones, 'پشتیبانی واقعی', 'آدم‌های واقعی، هر روز تا نیمه‌شب.'], [Sparkles, 'تازگی', 'هر هفته کالاهای تازه و پیشنهادهای نو.']] as const" :key="v[1]" class="card p-6"><span class="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary"><component :is="v[0]" class="size-6" /></span><p class="mt-4 font-black">{{ v[1] }}</p><p class="mt-2 text-sm leading-7 text-muted">{{ v[2] }}</p></div>
    </div>
  </div>
</template>
