<script setup lang="ts">
import { useHead } from '@templates/storefront'

useHead({ title: '۴۰۴ — مینو' })
</script>

<template>
  <div class="frame py-20">
    <p class="num text-[10rem] font-black leading-none tracking-tighter md:text-[18rem]">۴۰۴<span class="text-accent">.</span></p>
    <h1 class="mt-6 border-t border-rule pt-6 text-3xl font-black">این صفحه اینجا نیست.</h1>
    <p class="mt-3 text-mute">شاید جابه‌جا شده یا هیچ‌وقت وجود نداشته.</p>
    <div class="mt-10 flex gap-2"><RouterLink to="/" class="m-btn m-btn-fill">صفحه اصلی</RouterLink><RouterLink to="/shop" class="m-btn m-btn-line">فروشگاه</RouterLink></div>
  </div>
</template>
