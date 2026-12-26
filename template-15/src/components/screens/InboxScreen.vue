<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import FaceDot from './FaceDot.vue'

const people = [['سارا نیک‌روش', 'خرید مانتو · صفحهٔ محصول', 'سایز ۴۰ موجوده؟'], ['پیمان صدر', 'پیگیری سفارش', 'کد رهگیری را فرستادم'], ['لیلا آذر', 'فاکتور رسمی', 'ممنون از پیگیری‌تون'], ['امید فرخی', 'موجودی کالا', 'رنگ آبی کی می‌آد؟'], ['نگین وفایی', 'بازگشت کالا', 'بسته را پس فرستادم'], ['سینا مرادی', 'مشاورهٔ خرید', 'بودجه‌ام ۳ میلیونه'], ['هانیه شریف', 'مشکل پرداخت', 'درست شد، مرسی']]
const rings = [['خوش‌رویی', 92], ['سرعت', 78], ['کیفیت', 86]] as const
const skills = [['پاسخ روشن', '۹ از ۱۰'], ['همدلی', '۸ از ۱۰'], ['حل مسئله', '۹ از ۱۰'], ['لحن برند', '۱۰ از ۱۰']]
</script>

<template>
  <div class="flex bg-white">
    <div class="flex w-[188px] shrink-0 flex-col border-e border-black/6">
      <p class="flex h-10 items-center gap-1.5 border-b border-black/6 px-3 text-[10px] font-bold"><b class="rounded bg-[#1c1c22] px-2 py-0.5 text-white">در جریان ۷</b><span class="text-black/50">در انتظار ۲</span></p>
      <p class="flex h-8 items-center gap-2 border-b border-black/6 px-3 text-[10px] text-black/50"><AppIcon name="search" :size="12" />جستجو در گفتگوها</p>
      <div v-for="([who, topic, last], i) in people" :key="who" class="flex gap-2 border-b border-black/5 px-3 py-[9px]" :class="i === 0 && 'border-s-2 border-s-primary bg-primary/6'"><FaceDot :tone="i" class="size-7" /><p class="min-w-0 leading-[1.55]"><b class="block text-[10.5px]">{{ who }}</b><span class="block truncate text-[8.5px] text-black/45">{{ topic }}</span><span class="block truncate text-[9.5px]">{{ last }}</span></p></div>
    </div>
    <div class="flex min-w-0 flex-1 flex-col bg-[#eef0f4]">
      <p class="flex h-10 items-center gap-2 border-b border-black/6 bg-white px-4 font-bold"><FaceDot :tone="0" class="size-6" />سارا نیک‌روش<i class="size-1.5 rounded-full bg-[#46b979]" /><AppIcon name="refresh" :size="13" class="ms-auto text-black/40" /></p>
      <div class="flex flex-1 flex-col gap-3 p-5 text-[11px]">
        <span class="mx-auto text-[9px] text-black/40">امروز</span>
        <p class="max-w-[62%] self-end rounded-lg rounded-ee-none bg-white px-3 py-2 shadow-sm" style="animation: t15-rise .4s .1s both">سلام، مانتوی «باران» سایز ۴۰ موجوده؟</p>
        <p class="max-w-[66%] rounded-lg rounded-es-none bg-primary px-3 py-2 text-on-primary" style="animation: t15-rise .4s .45s both">سلام سارا جان! بله، سایز ۴۰ در رنگ زیتونی و کرم موجود است. می‌خواهید عکس واقعی‌اش را بفرستم؟</p>
        <p class="max-w-[62%] self-end rounded-lg rounded-ee-none bg-white px-3 py-2 shadow-sm" style="animation: t15-rise .4s .85s both">بله لطفاً. تا جمعه هم به دستم می‌رسه؟</p>
        <div class="max-w-[70%] rounded-lg border border-dashed border-primary/50 bg-white px-3 py-2" style="animation: t15-rise .4s 1.3s both"><b class="mb-1 flex items-center gap-1 text-[9.5px] text-primary"><AppIcon name="sparkles" :size="11" />پیش‌نویس همیار</b>اگر امروز سفارش دهید پنج‌شنبه تحویل می‌گیرید. لینک خرید سریع را هم گذاشتم.</div>
      </div>
      <div class="m-4 rounded-lg bg-white p-3 shadow-sm"><p class="pb-5 text-[10px] text-black/40">پاسخ را بنویسید یا از پیش‌نویس همیار استفاده کنید…</p><p class="flex items-center gap-3 text-black/45"><AppIcon name="plus" :size="14" /><AppIcon name="form" :size="14" /><AppIcon name="sparkles" :size="14" /><b class="ms-auto flex items-center gap-1 rounded bg-primary px-3 py-0.5 text-[10px] text-on-primary">ارسال<AppIcon name="send" :size="11" /></b></p></div>
    </div>
    <div class="w-[172px] shrink-0 border-s border-black/6 p-3">
      <p class="mb-3 flex gap-3 border-b border-black/6 pb-2 text-[10px]"><b class="text-primary">همیار</b><span class="text-black/45">پروندهٔ مشتری</span></p>
      <div class="rounded-md border border-primary/40 p-2.5 text-[9.5px] leading-[1.8]"><b class="block text-primary">خلاصهٔ گفتگو</b>مشتری آمادهٔ خرید است و زمان تحویل برایش مهم است.</div>
      <div class="my-4 flex justify-between"><p v-for="[label, v] in rings" :key="label" class="text-center text-[8.5px]"><svg viewBox="0 0 40 40" class="mx-auto size-10"><circle cx="20" cy="20" r="16" fill="none" stroke="#0000000f" stroke-width="4" /><circle cx="20" cy="20" r="16" fill="none" class="stroke-primary" stroke-width="4" stroke-linecap="round" pathLength="100" :stroke-dasharray="`${v} 100`" transform="rotate(-90 20 20)" /><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="800">{{ v }}</text></svg>{{ label }}</p></div>
      <p v-for="[label, v] in skills" :key="label" class="flex justify-between border-t border-black/5 py-1.5 text-[10px]">{{ label }}<b>{{ v }}</b></p>
      <div class="mt-3 rounded-md bg-[#eef7f1] p-2.5 text-[9.5px] leading-[1.8]"><b class="block text-[#1f8a55]">قدم بعدی</b>لینک خرید سریع را بفرستید و کد ارسال رایگان پیشنهاد کنید.</div>
    </div>
  </div>
</template>
