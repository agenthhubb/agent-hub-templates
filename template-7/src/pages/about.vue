<script setup lang="ts">
import { photo, useHead } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'

useHead({ title: 'درباره زیگ' })
const nums = [['۱۴۰۰', 'سال تأسیس'], ['۶۰۰+', 'کالای منتخب'], ['۴.۹', 'رضایت مشتری'], ['۲۴h', 'ارسال در تهران']]
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'درباره ما' }]" />
    <h1 class="max-w-5xl py-10 text-5xl font-black leading-[1.05] tracking-tighter md:text-[7.5rem] md:leading-[0.95]">کمتر، اما <span class="rounded-[2rem] bg-lime px-4 text-[#121212]">بهتر.</span></h1>
    <div class="grid gap-10 border-t border-line pt-10 md:grid-cols-2">
      <p class="text-xl font-bold leading-10">زیگ با یک ایده ساده شروع شد: به جای هزاران کالا، فقط چیزهایی را بفروشیم که خودمان حاضریم بخریم.</p>
      <div class="space-y-5 text-sm leading-8 text-muted">
        <p>هر کالایی که به ویترین زیگ اضافه می‌شود، حداقل دو هفته در دست تیم ما تست می‌شود. اگر از آن راضی نباشیم، آن را نمی‌فروشیم — هرچقدر هم پرفروش باشد.</p>
        <p>این یعنی انتخاب‌های کمتر، اما مطمئن‌تر. یعنی وقت کمتری برای مقایسه و زمان بیشتری برای لذت بردن.</p>
      </div>
    </div>
    <div class="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-line md:grid-cols-4">
      <div v-for="n in nums" :key="n[1]" class="bg-page p-8"><p class="text-5xl font-black tracking-tight">{{ n[0] }}</p><p class="mt-2 text-sm font-bold text-muted">{{ n[1] }}</p></div>
    </div>
    <div class="mt-16 grid gap-3 md:grid-cols-3">
      <img :src="photo('deskFlatlay', 900)" alt="" class="aspect-[3/4] w-full rounded-[2rem] object-cover md:col-span-2 md:aspect-[16/10]">
      <img :src="photo('gadgetsFlatlay', 700)" alt="" class="aspect-[3/4] w-full rounded-[2rem] object-cover md:aspect-auto md:h-full">
    </div>
  </div>
</template>
