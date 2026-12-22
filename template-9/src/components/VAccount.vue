<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { Gauge, Package, Heart, MapPin, Settings, LogOut } from 'lucide-vue-next'
import { useAuth } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'

const router = useRouter()
defineProps<{ title: string; code: string }>()
const auth = useAuth()
const route = useRoute()
const links = [['/account', 'داشبورد', Gauge], ['/account/orders', 'سفارش‌ها', Package], ['/account/wishlist', 'علاقه‌مندی‌ها', Heart], ['/account/addresses', 'آدرس‌ها', MapPin], ['/account/profile', 'تنظیمات', Settings]] as const
const on = (to: string) => (to === '/account' ? route.path === to : route.path.startsWith(to))
function out() {
  auth.logout()
  router.push('/')
}
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'account', to: '/account' }, { label: title }]" />
    <div class="grid gap-5 lg:grid-cols-[240px_1fr]">
      <aside class="panel h-fit overflow-hidden lg:sticky lg:top-36">
        <div class="border-b border-edge p-4">
          <p class="mono text-[10px] text-dim">USER</p>
          <p class="mt-1 font-black">{{ auth.user.value?.name ?? 'Guest' }}</p>
          <p class="mono text-xs text-dim" dir="ltr">{{ auth.user.value?.phone ?? 'not signed in' }}</p>
        </div>
        <nav class="no-scrollbar flex overflow-x-auto p-2 lg:flex-col">
          <RouterLink v-for="l in links" :key="l[0]" :to="l[0]" class="flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-semibold" :class="on(l[0]) ? 'bg-volt/10 text-volt' : 'text-dim hover:text-ink'"><component :is="l[2]" class="size-4" />{{ l[1] }}</RouterLink>
          <button class="flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-semibold text-hot" @click="out"><LogOut class="size-4" />خروج</button>
        </nav>
      </aside>
      <section class="min-w-0">
        <p class="kicker">// account.{{ code }}</p>
        <h1 class="mb-5 mt-1 text-2xl font-black">{{ title }}</h1>
        <slot />
      </section>
    </div>
  </div>
</template>
