<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { toman, useHead } from '@templates/storefront'

useHead({ title: 'ثبت شد — مینو' })
const route = useRoute()
const id = computed(() => (route.query.id as string) || 'MN-00000')
const amount = computed(() => Number(route.query.amount) || 0)
</script>

<template>
  <div class="frame py-16 md:py-28">
    <p class="label">سفارش {{ id }}</p>
    <h1 class="mt-4 text-6xl font-black leading-none tracking-tight md:text-[10rem]">ممنون<span class="text-accent">.</span></h1>
    <div class="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-3">
      <div class="bg-bg p-6"><p class="label">مبلغ</p><p class="num mt-2 text-2xl font-black">{{ toman(amount) }}</p></div>
      <div class="bg-bg p-6"><p class="label">وضعیت</p><p class="mt-2 text-2xl font-black">در حال آماده‌سازی</p></div>
      <div class="bg-bg p-6"><p class="label">بعد چه می‌شود؟</p><p class="mt-2 text-sm leading-7">کد رهگیری به‌محض ارسال برایت پیامک می‌شود.</p></div>
    </div>
    <div class="mt-10 flex flex-wrap gap-2"><RouterLink to="/account/orders" class="m-btn m-btn-fill">سفارش‌های من</RouterLink><RouterLink to="/shop" class="m-btn m-btn-line">ادامه خرید</RouterLink></div>
  </div>
</template>
