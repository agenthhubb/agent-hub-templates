<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useHead({ title: is404.value ? '404 | ولت' : 'خطا | ولت' })
</script>

<template>
  <NuxtLayout>
    <div class="shell grid min-h-[60dvh] place-items-center text-center">
      <div>
        <p class="mono text-[7rem] font-extrabold leading-none text-volt md:text-[10rem]" style="text-shadow: 0 0 40px rgb(61 123 255 / .5)">{{ error.statusCode ?? 500 }}</p>
        <p class="mono mt-2 text-xs text-dim">&gt; {{ is404 ? 'ERR_NOT_FOUND' : 'ERR_INTERNAL' }}</p>
        <h1 class="mt-4 text-2xl font-black">{{ is404 ? 'این مسیر وجود ندارد' : 'خطای غیرمنتظره' }}</h1>
        <p class="mt-2 text-dim">{{ is404 ? 'آدرس را بررسی کن یا از صفحه اصلی شروع کن.' : error.statusMessage }}</p>
        <div class="mt-8 flex justify-center gap-2"><button class="v-btn v-btn-volt" @click="clearError({ redirect: '/' })">صفحه اصلی</button><button class="v-btn v-btn-line" @click="clearError({ redirect: '/shop' })">فروشگاه</button></div>
      </div>
    </div>
  </NuxtLayout>
</template>
