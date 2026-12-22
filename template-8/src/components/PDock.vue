<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, LayoutGrid, ShoppingBag, Heart, UserRound } from 'lucide-vue-next'
import { fa, useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const route = useRoute()
const cart = useCart()
const { cartOpen } = useUi()
const items = [
  { to: '/', icon: Home, label: 'خانه' },
  { to: '/categories', icon: LayoutGrid, label: 'دسته‌ها' },
  { to: '#cart', icon: ShoppingBag, label: 'سبد' },
  { to: '/account/wishlist', icon: Heart, label: 'علاقه‌مندی' },
  { to: '/account', icon: UserRound, label: 'حساب' },
]
const on = (to: string) => (to === '/' ? route.path === '/' : route.path === to || (to === '/account' && route.path.startsWith('/account') && !route.path.includes('wishlist')))
</script>

<template>
  <nav class="glass fixed inset-x-3 bottom-3 z-40 rounded-[1.75rem] p-1.5 shadow-2xl lg:hidden" aria-label="ناوبری">
    <ul class="grid grid-cols-5">
      <li v-for="i in items" :key="i.to">
        <button v-if="i.to === '#cart'" class="relative mx-auto -mt-6 grid size-14 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-white shadow-lg shadow-primary/40" aria-label="سبد خرید" @click="cartOpen = true">
          <ShoppingBag class="size-6" />
          <span v-if="cart.count.value" class="absolute -left-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-peach px-1 text-[10px] font-black text-ink">{{ fa(cart.count.value) }}</span>
        </button>
        <RouterLink v-else :to="i.to" class="flex flex-col items-center gap-0.5 rounded-2xl py-2 text-[10px] font-bold" :class="on(i.to) ? 'text-primary' : 'text-muted'">
          <component :is="i.icon" class="size-5" />{{ i.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
