<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: is404.value ? 'پیدا نشد | پرتو' : 'خطا | پرتو' })
</script>

<template>
  <NuxtLayout>
    <div class="box grid min-h-[60dvh] place-items-center text-center">
      <div>
        <p class="grad-text text-[8rem] font-black leading-none md:text-[11rem]">{{ fa(error.statusCode ?? 500) }}</p>
        <h1 class="mt-2 text-2xl font-black">{{ is404 ? 'اینجا چیزی نیست! 🪐' : 'یک مشکل کوچک پیش آمد' }}</h1>
        <p class="mt-3 text-muted">{{ is404 ? 'شاید آدرس اشتباه است یا صفحه جابه‌جا شده.' : error.statusMessage }}</p>
        <div class="mt-8 flex justify-center gap-2"><button class="p-btn p-btn-main" @click="clearError({ redirect: '/' })">صفحه اصلی</button><button class="p-btn p-btn-ghost" @click="clearError({ redirect: '/shop' })">فروشگاه</button></div>
      </div>
    </div>
  </NuxtLayout>
</template>
