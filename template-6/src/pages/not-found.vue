<script setup lang="ts">
import { useHead } from '@templates/storefront'

useHead({ title: 'صفحه پیدا نشد | تکانو' })
</script>

<template>
  <div class="container-x grid min-h-[60dvh] place-items-center py-16 text-center">
    <div>
      <p class="bg-gradient-to-b from-brand-500 to-brand-300 bg-clip-text text-[8rem] font-black leading-none text-transparent md:text-[12rem]">۴۰۴</p>
      <h1 class="mt-2 text-2xl font-black">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
      <p class="mt-3 text-muted">ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.</p>
      <div class="mt-8 flex justify-center gap-2">
        <RouterLink to="/" class="btn btn-primary">صفحه اصلی</RouterLink>
        <RouterLink to="/shop" class="btn btn-ghost">فروشگاه</RouterLink>
      </div>
    </div>
  </div>
</template>
