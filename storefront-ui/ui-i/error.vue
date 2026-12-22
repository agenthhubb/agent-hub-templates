<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: is404.value ? 'صفحه پیدا نشد | ساتیا' : 'خطا | ساتیا' })
</script>

<template>
  <NuxtLayout>
    <div class="wrap py-16 text-center">
      <p class="bg-gradient-to-b from-primary to-primary-2 bg-clip-text text-[8rem] font-black leading-none text-transparent md:text-[12rem]">{{ fa(error.statusCode ?? 500) }}</p>
      <h1 class="mt-4 text-2xl font-black">{{ is404 ? 'صفحه‌ای که دنبالش بودید پیدا نشد!' : 'خطایی رخ داد' }}</h1>
      <p class="mt-2 text-muted">{{ is404 ? 'شاید آدرس اشتباه است یا صفحه جابه‌جا شده.' : error.statusMessage }}</p>
      <div class="mt-8 flex justify-center gap-2"><button class="btn btn-primary" @click="clearError({ redirect: '/' })">صفحه اصلی</button><button class="btn btn-ghost" @click="clearError({ redirect: '/shop' })">فروشگاه</button></div>
    </div>
  </NuxtLayout>
</template>
