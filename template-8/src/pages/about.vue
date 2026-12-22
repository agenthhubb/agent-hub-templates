<script setup lang="ts">
import { useHead } from '@templates/storefront'
import PTitle from '@/components/PTitle.vue'

useHead({ title: 'درباره پرتو' })
const values = [['💜', 'مهربانی', 'پشتیبانی که واقعاً گوش می‌دهد.'], ['⚡', 'سرعت', 'از کلیک تا درِ خانه، در کوتاه‌ترین زمان.'], ['🛡️', 'اصالت', 'فقط کالای اصل با گارانتی معتبر.'], ['🌱', 'پایداری', 'بسته‌بندی کم‌حجم و قابل بازیافت.']]
</script>

<template>
  <div class="box space-y-10">
    <section class="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#efeaff] via-[#fde8f1] to-[#ffe9df] p-8 text-center dark:from-[#1d1840] dark:via-[#2a1631] dark:to-[#2b1a17] md:p-20">
      <p class="text-sm font-bold text-primary">داستان ما</p>
      <h1 class="mx-auto mt-3 max-w-2xl text-3xl font-black leading-[1.5] md:text-5xl md:leading-[1.4]">خرید آنلاین باید <span class="grad-text">نرم و بی‌دغدغه</span> باشد.</h1>
      <p class="mx-auto mt-5 max-w-xl leading-8 text-muted">پرتو از یک ایده ساده شروع شد: فروشگاهی که خرید از آن به‌اندازه خود محصول دلنشین باشد. امروز هزاران نفر هر روز با ما خرید می‌کنند.</p>
    </section>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
      <div v-for="s in [['۱۲۰ هزار', 'مشتری راضی'], ['۶٬۰۰۰+', 'کالای اصل'], ['۳۱', 'استان تحت پوشش'], ['۹۸٪', 'تحویل به‌موقع']]" :key="s[1]" class="tile p-6 text-center"><p class="grad-text text-3xl font-black">{{ s[0] }}</p><p class="mt-1 text-sm text-muted">{{ s[1] }}</p></div>
    </div>
    <section>
      <PTitle title="ارزش‌های ما" emoji="✨" />
      <div class="grid gap-3 md:grid-cols-4"><div v-for="v in values" :key="v[1]" class="tile p-6"><p class="text-4xl">{{ v[0] }}</p><p class="mt-4 font-black">{{ v[1] }}</p><p class="mt-1 text-sm leading-6 text-muted">{{ v[2] }}</p></div></div>
    </section>
  </div>
</template>
