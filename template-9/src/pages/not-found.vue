<script setup lang="ts">
import { useHead } from '@templates/storefront'

useHead({ title: '404 | ولت' })
</script>

<template>
  <div class="shell grid min-h-[60dvh] place-items-center text-center">
    <div>
      <p class="mono text-[7rem] font-extrabold leading-none text-volt md:text-[10rem]" style="text-shadow: 0 0 40px rgb(61 123 255 / .5)">404</p>
      <p class="mono mt-2 text-xs text-dim">&gt; ERR_NOT_FOUND</p>
      <h1 class="mt-4 text-2xl font-black">این مسیر وجود ندارد</h1>
      <p class="mt-2 text-dim">آدرس را بررسی کن یا از صفحه اصلی شروع کن.</p>
      <div class="mt-8 flex justify-center gap-2"><RouterLink to="/" class="v-btn v-btn-volt">صفحه اصلی</RouterLink><RouterLink to="/shop" class="v-btn v-btn-line">فروشگاه</RouterLink></div>
    </div>
  </div>
</template>
