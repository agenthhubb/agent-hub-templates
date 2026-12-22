<script setup lang="ts">
import { useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'
import VTitle from '@/components/VTitle.vue'

useHead({ title: 'درباره ولت' })
const timeline = [['۱۳۹۸', 'شروع به‌عنوان وبلاگ بررسی سخت‌افزار'], ['۱۴۰۰', 'افتتاح فروشگاه آنلاین با ۳۰۰ کالا'], ['۱۴۰۲', 'راه‌اندازی انبار اختصاصی و ارسال اکسپرس'], ['۱۴۰۵', 'بیش از ۶ هزار کالا و ۸ برند رسمی']]
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'about' }]" />
    <section class="panel relative overflow-hidden p-8 md:p-16">
      <div class="pointer-events-none absolute -left-20 -top-20 size-80 rounded-full bg-volt/25 blur-3xl" />
      <p class="kicker relative">// about.volt</p>
      <h1 class="relative mt-3 max-w-3xl text-3xl font-black leading-[1.4] md:text-5xl">ما از مشخصات فنی شروع کردیم. <span class="text-volt">هنوز هم همان‌جاییم.</span></h1>
      <p class="relative mt-5 max-w-2xl leading-8 text-dim">ولت فروشگاهی برای خریداران دقیق است؛ هر کالا قبل از قرار گرفتن در سایت توسط تیم فنی بررسی می‌شود تا اطلاعاتی که می‌بینید دقیق، کامل و قابل مقایسه باشد.</p>
    </section>
    <div class="panel mt-4 grid grid-cols-2 md:grid-cols-4">
      <div v-for="(s, n) in [['6,000+', 'SKU فعال'], ['99.2%', 'دقت مشخصات'], ['<24h', 'ارسال تهران'], ['4.8/5', 'رضایت کاربران']]" :key="s[0]" class="p-6" :class="{ 'border-edge md:border-r': n }"><p class="mono text-2xl font-extrabold text-volt" dir="ltr" style="text-align: right">{{ s[0] }}</p><p class="mt-1 text-sm text-dim">{{ s[1] }}</p></div>
    </div>
    <section class="mt-10">
      <VTitle title="مسیر ما" code="changelog" />
      <ol class="border-r-2 border-edge pr-6">
        <li v-for="t in timeline" :key="t[0]" class="relative pb-8 last:pb-0"><span class="absolute -right-[33px] top-1 size-4 rounded-full border-2 border-volt bg-bg" /><p class="mono text-sm font-bold text-volt">v{{ t[0] }}</p><p class="mt-1">{{ t[1] }}</p></li>
      </ol>
    </section>
  </div>
</template>
