<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

const router = useRouter()
defineProps<{ title: string }>()
const auth = useAuth()
const route = useRoute()
const links = [['/account', 'خلاصه'], ['/account/orders', 'سفارش‌ها'], ['/account/wishlist', 'نشان‌شده‌ها'], ['/account/addresses', 'آدرس‌ها'], ['/account/profile', 'مشخصات']]
const on = (to: string) => (to === '/account' ? route.path === to : route.path.startsWith(to))
function out() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'حساب', to: '/account' }, { label: title }]" />
    <div class="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
      <div><p class="label">{{ auth.user.value ? `سلام، ${auth.user.value.name}` : 'مهمان' }}</p><h1 class="mt-2 text-4xl font-black md:text-6xl">{{ title }}</h1></div>
      <button class="m-link text-sm text-mute" @click="out">خروج از حساب</button>
    </div>
    <nav class="no-scrollbar flex gap-6 overflow-x-auto border-b border-soft py-4 text-sm" aria-label="حساب">
      <RouterLink v-for="l in links" :key="l[0]" :to="l[0]" class="m-link shrink-0" :class="on(l[0]!) && 'on font-black'">{{ l[1] }}</RouterLink>
    </nav>
    <div class="pt-8"><slot /></div>
  </div>
</template>
