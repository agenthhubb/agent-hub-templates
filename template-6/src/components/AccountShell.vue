<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { LayoutDashboard, Package, MapPin, Heart, UserRound, LogOut, Wallet, Bell } from 'lucide-vue-next'
import { fa, useAuth } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

const router = useRouter()
defineProps<{ title: string }>()
const auth = useAuth()
const route = useRoute()
const links = [
  { to: '/account', label: 'داشبورد', icon: LayoutDashboard, exact: true },
  { to: '/account/orders', label: 'سفارش‌ها', icon: Package },
  { to: '/account/wishlist', label: 'علاقه‌مندی‌ها', icon: Heart },
  { to: '/account/addresses', label: 'آدرس‌ها', icon: MapPin },
  { to: '/account/profile', label: 'اطلاعات حساب', icon: UserRound },
]
const isActive = (l: (typeof links)[number]) => (l.exact ? route.path === l.to : route.path.startsWith(l.to))
function logout() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'حساب کاربری', to: '/account' }, ...(title !== 'داشبورد' ? [{ label: title }] : [])]" />
    <div class="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside class="space-y-4">
        <div class="card p-5">
          <div class="flex items-center gap-3">
            <span class="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-xl font-black text-white">
              {{ (auth.user.value?.name ?? 'م')[0] }}
            </span>
            <div class="min-w-0">
              <p class="truncate font-extrabold">{{ auth.user.value?.name ?? 'کاربر مهمان' }}</p>
              <p class="text-xs text-muted" dir="ltr" style="text-align:right">{{ auth.user.value?.phone ?? 'وارد نشده‌اید' }}</p>
            </div>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div class="rounded-2xl bg-page p-3"><Wallet class="mb-1 size-4 text-brand-500" /><p class="text-muted">کیف پول</p><p class="font-bold">{{ fa(2_400_000) }}</p></div>
            <div class="rounded-2xl bg-page p-3"><Bell class="mb-1 size-4 text-brand-500" /><p class="text-muted">امتیاز باشگاه</p><p class="font-bold">{{ fa(1250) }}</p></div>
          </div>
        </div>
        <nav class="card no-scrollbar flex gap-1 overflow-x-auto p-2 lg:flex-col">
          <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm transition" :class="isActive(l) ? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/10' : 'hover:bg-page'">
            <component :is="l.icon" class="size-[18px]" /> {{ l.label }}
          </RouterLink>
          <button class="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted hover:bg-page hover:text-brand-600" @click="logout"><LogOut class="size-[18px]" /> خروج</button>
        </nav>
      </aside>
      <div class="min-w-0">
        <h1 class="mb-4 text-xl font-black">{{ title }}</h1>
        <slot />
      </div>
    </div>
  </div>
</template>
