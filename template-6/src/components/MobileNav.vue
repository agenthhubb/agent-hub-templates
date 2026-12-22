<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, LayoutGrid, ShoppingCart, UserRound, Heart } from 'lucide-vue-next'
import { fa, useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const route = useRoute()
const cart = useCart()
const { cartOpen } = useUi()
const items = [
  { to: '/', label: 'خانه', icon: Home },
  { to: '/categories', label: 'دسته‌ها', icon: LayoutGrid },
  { to: '#cart', label: 'سبد', icon: ShoppingCart },
  { to: '/account/wishlist', label: 'علاقه‌مندی', icon: Heart },
  { to: '/account', label: 'حساب', icon: UserRound },
]
const active = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
    <ul class="grid grid-cols-5">
      <li v-for="i in items" :key="i.to">
        <button v-if="i.to === '#cart'" class="relative flex w-full flex-col items-center gap-1 py-2.5 text-[11px] text-muted" @click="cartOpen = true">
          <component :is="i.icon" class="size-[22px]" />{{ i.label }}
          <span v-if="cart.count.value" class="absolute right-1/2 top-1.5 translate-x-4 rounded-full bg-brand-500 px-1.5 text-[10px] font-bold text-white">{{ fa(cart.count.value) }}</span>
        </button>
        <RouterLink v-else :to="i.to" class="flex flex-col items-center gap-1 py-2.5 text-[11px]" :class="active(i.to) ? 'font-bold text-brand-600' : 'text-muted'">
          <component :is="i.icon" class="size-[22px]" />{{ i.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
