<script setup lang="ts">
import { LogOut } from 'lucide-vue-next'
defineProps<{ title?: string }>()
const auth = useAuth()
const route = useRoute()
const tabs = [
  { to: '/account', label: 'نمای کلی', exact: true },
  { to: '/account/orders', label: 'سفارش‌ها' },
  { to: '/account/wishlist', label: 'ذخیره‌شده‌ها' },
  { to: '/account/addresses', label: 'آدرس‌ها' },
  { to: '/account/profile', label: 'پروفایل' },
]
const on = (t: (typeof tabs)[number]) => (t.exact ? route.path === t.to : route.path.startsWith(t.to))
const logout = () => {
  auth.logout()
  navigateTo('/')
}
</script>

<template>
  <div class="wrap">
    <section class="flex flex-wrap items-end justify-between gap-6 pb-8 pt-10">
      <div>
        <p class="eyebrow">حساب کاربری</p>
        <ClientOnly>
          <h1 class="mt-2 text-4xl font-black tracking-tight md:text-6xl">سلام، {{ auth.user.value?.name ?? 'مهمان' }}</h1>
          <template #fallback><h1 class="mt-2 text-4xl font-black md:text-6xl">سلام!</h1></template>
        </ClientOnly>
      </div>
      <ClientOnly>
        <NuxtLink v-if="!auth.loggedIn.value" to="/auth?redirect=/account" class="z-btn z-btn-lime">ورود / ثبت‌نام</NuxtLink>
        <button v-else class="z-btn z-btn-soft" @click="logout"><LogOut class="size-4" /> خروج</button>
      </ClientOnly>
    </section>
    <nav class="no-scrollbar -mx-4 mb-10 flex gap-6 overflow-x-auto border-b border-line px-4 md:mx-0 md:px-0">
      <NuxtLink v-for="t in tabs" :key="t.to" :to="t.to" class="relative shrink-0 pb-4 text-sm font-bold transition" :class="on(t) ? 'text-ink' : 'text-muted hover:text-ink'">
        {{ t.label }}<span v-if="on(t)" class="absolute inset-x-0 -bottom-px h-[3px] rounded-t-full bg-ink" />
      </NuxtLink>
    </nav>
    <h2 v-if="title" class="mb-6 text-2xl font-black">{{ title }}</h2>
    <slot />
  </div>
</template>
