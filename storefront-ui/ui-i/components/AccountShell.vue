<script setup lang="ts">
import { LayoutDashboard, Package, Heart, MapPin, UserRound, LogOut, GitCompareArrows } from 'lucide-vue-next'
defineProps<{ title: string }>()
const auth = useAuth()
const route = useRoute()
const links = [['/account', LayoutDashboard, 'پیشخوان'], ['/account/orders', Package, 'سفارش‌ها'], ['/account/wishlist', Heart, 'علاقه‌مندی‌ها'], ['/account/addresses', MapPin, 'آدرس‌ها'], ['/account/profile', UserRound, 'اطلاعات حساب'], ['/compare', GitCompareArrows, 'مقایسه']] as const
const on = (to: string) => (to === '/account' ? route.path === to : route.path.startsWith(to))
function out() {
  auth.logout()
  navigateTo('/')
}
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'حساب کاربری', to: '/account' }, { label: title }]" />
    <div class="grid gap-5 lg:grid-cols-[270px_1fr]">
      <aside class="min-w-0">
        <div class="card overflow-hidden lg:sticky lg:top-24">
          <div class="flex items-center gap-3 border-b border-line p-4">
            <span class="grid size-12 place-items-center rounded-2xl bg-primary text-lg font-black text-white">{{ (auth.user.value?.name ?? 'م').slice(0, 1) }}</span>
            <ClientOnly><div class="min-w-0"><p class="truncate font-black">{{ auth.user.value?.name ?? 'مهمان ساتیا' }}</p><p class="text-xs text-muted" dir="ltr" style="text-align: right">{{ auth.user.value?.phone ?? 'وارد نشده‌اید' }}</p></div></ClientOnly>
          </div>
          <nav class="no-scrollbar flex gap-1 overflow-x-auto p-2 lg:flex-col">
            <NuxtLink v-for="l in links" :key="l[0]" :to="l[0]" class="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition" :class="on(l[0]) ? 'bg-primary-soft text-primary' : 'hover:bg-sunken'"><component :is="l[1]" class="size-[18px]" />{{ l[2] }}</NuxtLink>
            <ClientOnly><button v-if="auth.loggedIn.value" class="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-hot hover:bg-hot/10" @click="out"><LogOut class="size-[18px]" />خروج</button></ClientOnly>
          </nav>
        </div>
      </aside>
      <section class="min-w-0"><slot /></section>
    </div>
  </div>
</template>
