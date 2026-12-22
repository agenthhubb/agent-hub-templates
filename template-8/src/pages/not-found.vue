<script setup lang="ts">
import { useHead } from '@templates/storefront'

useHead({ title: 'پیدا نشد | پرتو' })
</script>

<template>
  <div class="box grid min-h-[60dvh] place-items-center text-center">
    <div>
      <p class="grad-text text-[8rem] font-black leading-none md:text-[11rem]">۴۰۴</p>
      <h1 class="mt-2 text-2xl font-black">اینجا چیزی نیست! 🪐</h1>
      <p class="mt-3 text-muted">شاید آدرس اشتباه است یا صفحه جابه‌جا شده.</p>
      <div class="mt-8 flex justify-center gap-2"><RouterLink to="/" class="p-btn p-btn-main">صفحه اصلی</RouterLink><RouterLink to="/shop" class="p-btn p-btn-ghost">فروشگاه</RouterLink></div>
    </div>
  </div>
</template>
