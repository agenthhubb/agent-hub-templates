<script setup lang="ts">
import { useHead } from '@templates/storefront'

useHead({ title: 'صفحه پیدا نشد | نوبار' })
</script>

<template>
  <div class="wrap py-16 text-center">
    <p class="bg-gradient-to-b from-primary to-primary-2 bg-clip-text text-[8rem] font-black leading-none text-transparent md:text-[12rem]">۴۰۴</p>
    <h1 class="mt-4 text-2xl font-black">صفحه‌ای که دنبالش بودید پیدا نشد!</h1>
    <p class="mt-2 text-muted">شاید آدرس اشتباه است یا صفحه جابه‌جا شده.</p>
    <div class="mt-8 flex justify-center gap-2"><RouterLink to="/" class="btn btn-primary">صفحه اصلی</RouterLink><RouterLink to="/shop" class="btn btn-ghost">فروشگاه</RouterLink></div>
  </div>
</template>
