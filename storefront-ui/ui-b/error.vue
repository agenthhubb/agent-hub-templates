<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: is404.value ? 'پیدا نشد | زیگ' : 'خطا | زیگ' })
</script>

<template>
  <NuxtLayout>
    <div class="wrap grid min-h-[65dvh] place-items-center py-16">
      <div class="text-center">
        <p class="text-[10rem] font-black leading-none tracking-tighter md:text-[16rem]">{{ fa(error.statusCode ?? 500) }}</p>
        <p class="mt-2 text-2xl font-black">{{ is404 ? 'این‌جا چیزی نیست.' : 'یه چیزی خراب شد.' }}</p>
        <p class="mt-2 text-muted">{{ is404 ? 'شاید آدرس اشتباه است یا صفحه جابه‌جا شده.' : error.statusMessage }}</p>
        <div class="mt-8 flex justify-center gap-2">
          <button class="z-btn z-btn-ink" @click="clearError({ redirect: '/' })">خانه</button>
          <button class="z-btn z-btn-line" @click="clearError({ redirect: '/shop' })">فروشگاه</button>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>
