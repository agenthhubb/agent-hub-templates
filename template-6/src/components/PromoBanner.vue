<script setup lang="ts">
import { Gift } from 'lucide-vue-next'
</script>

<template>
  <section class="relative overflow-hidden rounded-4xl border border-brand-100 bg-gradient-to-l from-brand-50 via-white to-amber-50 p-6 dark:border-line dark:from-brand-500/10 dark:via-card dark:to-amber-500/5 md:p-10">
    <div class="relative z-10 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-2xl font-black text-brand-600 md:text-4xl">عجب خریدی شد!</p>
        <p class="mt-2 text-sm text-muted md:text-base">با هر خرید، ۵٪ اعتبار هدیه به کیف پولت برمی‌گرده.</p>
      </div>
      <div class="flex items-center gap-4">
        <div class="rounded-2xl border border-dashed border-brand-300 bg-card px-5 py-3 text-center">
          <p class="text-[11px] text-muted">کد تخفیف ۱۰٪</p>
          <p class="font-mono text-lg font-black tracking-widest text-brand-600" dir="ltr">YALDA</p>
        </div>
        <RouterLink to="/shop" class="btn btn-primary"><Gift class="size-4" /> شروع خرید</RouterLink>
      </div>
    </div>
    <Gift class="pointer-events-none absolute -bottom-8 left-1/3 size-40 rotate-12 text-brand-500/10" />
  </section>
</template>
