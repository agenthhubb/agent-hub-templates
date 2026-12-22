<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, LayoutGrid, ShoppingCart, GitCompareArrows, UserRound } from 'lucide-vue-next'
import { useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const route = useRoute()
const cart = useCart()
const { cartOpen } = useUi()
const items = [['/', Home, 'خانه'], ['/categories', LayoutGrid, 'دسته‌ها'], ['#cart', ShoppingCart, 'سبد'], ['/compare', GitCompareArrows, 'مقایسه'], ['/account', UserRound, 'حساب']] as const
const on = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-40 border-t border-edge bg-panel/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden" aria-label="ناوبری">
    <ul class="grid grid-cols-5">
      <li v-for="i in items" :key="i[0]">
        <button v-if="i[0] === '#cart'" class="relative flex w-full flex-col items-center gap-1 py-2.5 text-[10px] font-bold text-dim" @click="cartOpen = true">
          <component :is="i[1]" class="size-5" />{{ i[2] }}
          <span v-if="cart.count.value" class="mono absolute right-1/2 top-1 translate-x-4 rounded bg-volt px-1 text-[9px] text-white">{{ cart.count.value }}</span>
        </button>
        <RouterLink v-else :to="i[0]" class="relative flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold" :class="on(i[0]) ? 'text-volt' : 'text-dim'">
          <span v-if="on(i[0])" class="absolute inset-x-6 top-0 h-0.5 rounded-full bg-volt shadow-[0_0_12px] shadow-volt" />
          <component :is="i[1]" class="size-5" />{{ i[2] }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
