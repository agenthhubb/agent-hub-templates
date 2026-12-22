<script setup lang="ts">
import { fa, useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

useHead({ title: 'درباره — مینو' })
const rules = [['کم انتخاب می‌کنیم', 'هر فصل فقط چند شیء جدید. هر کدام را قبلش هفته‌ها استفاده کرده‌ایم.'], ['قیمت منصفانه', 'بدون تخفیف‌های ساختگی. قیمت همان است که باید باشد.'], ['بسته‌بندی ساده', 'کارتن بازیافتی، بدون پلاستیک اضافه.'], ['بعد از خرید هم هستیم', 'گارانتی، تعمیر، و جواب واقعی از آدم واقعی.']]
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'درباره' }]" />
    <h1 class="max-w-5xl border-b border-rule pb-10 text-5xl font-black leading-[1.2] md:text-8xl">ما فروشگاه کوچکی هستیم با سلیقه‌ای <span class="text-accent">سخت‌گیر.</span></h1>
    <div class="grid gap-10 py-14 lg:grid-cols-12">
      <p class="label lg:col-span-3">از ۱۴۰۱<br>تهران</p>
      <div class="max-w-2xl space-y-6 text-lg leading-[2.1] lg:col-span-9">
        <p>مینو از خستگی شروع شد: خستگی از فروشگاه‌هایی با هزاران کالا و هیچ راهنمایی. ما تصمیم گرفتیم برعکس عمل کنیم.</p>
        <p>هر شیء در مینو از فیلتر یک سؤال ساده رد شده است: «آیا خودمان این را می‌خریم؟» اگر جواب نه باشد، اینجا نیست.</p>
      </div>
    </div>
    <div class="grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-4">
      <div v-for="(r, i) in rules" :key="r[0]" class="bg-bg p-8"><p class="num text-xs text-mute">{{ fa(String(i + 1).padStart(2, '0')) }}</p><p class="mt-8 text-2xl font-black">{{ r[0] }}</p><p class="mt-3 text-sm leading-7 text-mute">{{ r[1] }}</p></div>
    </div>
  </div>
</template>
