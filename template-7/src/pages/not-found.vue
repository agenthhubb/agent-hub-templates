<script setup lang="ts">
import { useHead } from '@templates/storefront'

useHead({ title: 'پیدا نشد | زیگ' })
</script>

<template>
  <div class="wrap grid min-h-[65dvh] place-items-center py-16">
    <div class="text-center">
      <p class="text-[10rem] font-black leading-none tracking-tighter md:text-[16rem]">۴۰۴</p>
      <p class="mt-2 text-2xl font-black">این‌جا چیزی نیست.</p>
      <p class="mt-2 text-muted">شاید آدرس اشتباه است یا صفحه جابه‌جا شده.</p>
      <div class="mt-8 flex justify-center gap-2">
        <RouterLink to="/" class="z-btn z-btn-ink">خانه</RouterLink>
        <RouterLink to="/shop" class="z-btn z-btn-line">فروشگاه</RouterLink>
      </div>
    </div>
  </div>
</template>
