<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: is404.value ? 'صفحه پیدا نشد | تکانو' : 'خطا | تکانو' })
</script>

<template>
  <NuxtLayout>
    <div class="container-x grid min-h-[60dvh] place-items-center py-16 text-center">
      <div>
        <p class="bg-gradient-to-b from-brand-500 to-brand-300 bg-clip-text text-[8rem] font-black leading-none text-transparent md:text-[12rem]">{{ fa(error.statusCode ?? 500) }}</p>
        <h1 class="mt-2 text-2xl font-black">{{ is404 ? 'صفحه‌ای که دنبالش بودید پیدا نشد' : 'مشکلی پیش آمد' }}</h1>
        <p class="mt-3 text-muted">{{ is404 ? 'ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.' : error.statusMessage }}</p>
        <div class="mt-8 flex justify-center gap-2">
          <button class="btn btn-primary" @click="clearError({ redirect: '/' })">صفحه اصلی</button>
          <button class="btn btn-ghost" @click="clearError({ redirect: '/shop' })">فروشگاه</button>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>
