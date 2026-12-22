<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, LayoutGrid, ShoppingCart, Heart, UserRound } from 'lucide-vue-next'
import { fa, useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const route = useRoute()
const cart = useCart()
const { cartOpen } = useUi()
const items = [['/', Home, 'خانه'], ['/categories', LayoutGrid, 'دسته‌ها'], ['#cart', ShoppingCart, 'سبد'], ['/account/wishlist', Heart, 'علاقه‌مندی'], ['/account', UserRound, 'حساب']] as const
const on = (to: string) => (to === '/' ? route.path === '/' : route.path === to || (to === '/account' && route.path.startsWith('/account') && !route.path.includes('wishlist')))
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden" aria-label="ناوبری">
    <ul class="grid grid-cols-5">
      <li v-for="i in items" :key="i[0]">
        <button v-if="i[0] === '#cart'" class="relative flex w-full flex-col items-center gap-1 py-2.5 text-[10px] font-bold text-muted" @click="cartOpen = true">
          <component :is="i[1]" class="size-5" />{{ i[2] }}
          <span v-if="cart.count.value" class="absolute right-1/2 top-1 translate-x-4 rounded-full bg-primary px-1.5 text-[9px] text-white">{{ fa(cart.count.value) }}</span>
        </button>
        <RouterLink v-else :to="i[0]" class="flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold" :class="on(i[0]) ? 'text-primary' : 'text-muted'"><component :is="i[1]" class="size-5" />{{ i[2] }}</RouterLink>
      </li>
    </ul>
  </nav>
</template>
