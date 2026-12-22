<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowUpLeft } from 'lucide-vue-next'
import { fa, toman, useHead } from '@templates/storefront'

useHead({ title: 'سفارش ثبت شد | زیگ' })
const route = useRoute()
const id = computed(() => (route.query.id as string) || 'ZG-20000')
const amount = computed(() => Number(route.query.amount) || 0)
</script>

<template>
  <div class="wrap py-10">
    <section class="relative overflow-hidden rounded-[2rem] bg-lime p-8 text-[#121212] md:p-16">
      <p class="eyebrow !text-[#121212]/60">سفارش {{ id }}</p>
      <h1 class="mt-4 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight md:text-8xl">مرسی! سفارشت ثبت شد.</h1>
      <p class="mt-6 max-w-md font-semibold opacity-70">مبلغ {{ toman(amount) }} پرداخت شد. وقتی سفارش از انبار خارج شود، کد رهگیری برایت پیامک می‌شود.</p>
      <div class="mt-10 flex flex-wrap gap-2">
        <RouterLink to="/account/orders" class="z-btn bg-[#121212] text-white">پیگیری سفارش <ArrowUpLeft class="size-4" /></RouterLink>
        <RouterLink to="/shop" class="z-btn border-[1.5px] border-[#121212]">ادامه خرید</RouterLink>
      </div>
      <svg viewBox="0 0 200 200" class="pointer-events-none absolute -bottom-10 -left-10 size-80 opacity-15" aria-hidden="true"><path d="M50 105l35 35 70-80" fill="none" stroke="#121212" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </section>
    <div class="mt-3 grid gap-3 md:grid-cols-3">
      <div v-for="(s, i) in [['ثبت شد', 'همین الان'], ['آماده‌سازی', 'تا ۲ ساعت آینده'], ['ارسال', 'فردا صبح']]" :key="s[0]" class="z-panel p-6">
        <p class="text-xs font-black text-muted">{{ fa(i + 1) }}/۳</p>
        <p class="mt-6 text-xl font-black">{{ s[0] }}</p>
        <p class="text-sm text-muted">{{ s[1] }}</p>
      </div>
    </div>
  </div>
</template>
