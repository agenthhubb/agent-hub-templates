<script setup lang="ts">
const items = ['ارسال رایگان برای سفارش‌های بالای ۵ میلیون تومان', 'کد YALDA = ۱۰٪ تخفیف کل سبد', 'خرید اقساطی ۴ ماهه بدون کارمزد', '۷ روز ضمانت بازگشت کالا', 'تحویل امروز در تهران']
</script>

<template>
  <div class="overflow-hidden bg-ink py-2 text-[12px] font-semibold text-page" dir="rtl">
    <div class="marquee flex w-max gap-10">
      <span v-for="n in 2" :key="n" class="flex gap-10" :aria-hidden="n === 2">
        <span v-for="t in items" :key="t" class="flex items-center gap-10">{{ t }} <span class="size-1.5 rounded-full bg-lime" /></span>
      </span>
    </div>
  </div>
</template>
