<script setup lang="ts">
const items = ['ارسال رایگان بالای ۵ میلیون', 'ضمانت اصالت کالا', '۷ روز مهلت بازگشت', 'کد YALDA = ۱۰٪ تخفیف', 'پرداخت اقساطی بدون کارمزد', 'پشتیبانی تا نیمه‌شب']
</script>

<template>
  <div class="overflow-hidden border-t-2 border-edge bg-accent py-1.5 text-xs font-black text-zinc-900" aria-hidden="true">
    <div class="marquee flex w-max gap-8">
      <span v-for="n in 2" :key="n" class="flex gap-8"><span v-for="t in items" :key="t" class="flex items-center gap-8">{{ t }}<span>★</span></span></span>
    </div>
  </div>
</template>

<style scoped>
.marquee { animation: run 30s linear infinite; }
@keyframes run { to { transform: translateX(50%); } }
@media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
</style>
