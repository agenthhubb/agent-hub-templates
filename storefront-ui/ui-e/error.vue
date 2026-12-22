<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: is404.value ? '۴۰۴ — مینو' : 'خطا — مینو' })
</script>

<template>
  <NuxtLayout>
    <div class="frame py-20">
      <p class="num text-[10rem] font-black leading-none tracking-tighter md:text-[18rem]">{{ fa(error.statusCode ?? 500) }}<span class="text-accent">.</span></p>
      <h1 class="mt-6 border-t border-rule pt-6 text-3xl font-black">{{ is404 ? 'این صفحه اینجا نیست.' : 'چیزی درست کار نکرد.' }}</h1>
      <p class="mt-3 text-mute">{{ is404 ? 'شاید جابه‌جا شده یا هیچ‌وقت وجود نداشته.' : error.statusMessage }}</p>
      <div class="mt-10 flex gap-2"><button class="m-btn m-btn-fill" @click="clearError({ redirect: '/' })">صفحه اصلی</button><button class="m-btn m-btn-line" @click="clearError({ redirect: '/shop' })">فروشگاه</button></div>
    </div>
  </NuxtLayout>
</template>
