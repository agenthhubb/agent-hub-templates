<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { LayoutDashboard, Package, Heart, MapPin, UserRound, LogOut } from 'lucide-vue-next'
import { useAuth } from '@templates/storefront'

const router = useRouter()
defineProps<{ title: string }>()
const auth = useAuth()
const route = useRoute()
const links = [['/account', 'داشبورد', LayoutDashboard], ['/account/orders', 'سفارش‌ها', Package], ['/account/wishlist', 'علاقه‌مندی‌ها', Heart], ['/account/addresses', 'آدرس‌ها', MapPin], ['/account/profile', 'پروفایل', UserRound]] as const
const on = (to: string) => (to === '/account' ? route.path === to : route.path.startsWith(to))
function out() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <div class="box">
    <div class="grid gap-5 lg:grid-cols-12">
      <aside class="min-w-0 lg:col-span-3">
        <div class="tile p-4 lg:sticky lg:top-28">
          <div class="mb-3 flex items-center gap-3 rounded-3xl bg-gradient-to-br from-primary/10 to-peach/15 p-4">
            <span class="grid size-12 place-items-center rounded-full bg-gradient-to-br from-primary to-peach text-lg font-black text-white">{{ auth.user.value?.name?.[0] ?? 'م' }}</span>
            <div class="min-w-0"><p class="truncate font-black">{{ auth.user.value?.name ?? 'مهمان' }}</p><p class="text-xs text-muted" dir="ltr">{{ auth.user.value?.phone ?? '—' }}</p></div>
          </div>
          <nav class="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            <RouterLink v-for="l in links" :key="l[0]" :to="l[0]" class="flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition" :class="on(l[0]) ? 'bg-gradient-to-l from-primary to-primary-2 text-white shadow' : 'hover:bg-primary/[.06]'"><component :is="l[2]" class="size-[18px]" />{{ l[1] }}</RouterLink>
            <button class="flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-rose-500 hover:bg-rose-500/10" @click="out"><LogOut class="size-[18px]" />خروج</button>
          </nav>
        </div>
      </aside>
      <section class="min-w-0 lg:col-span-9">
        <h1 class="mb-5 text-2xl font-black">{{ title }}</h1>
        <slot />
      </section>
    </div>
  </div>
</template>
