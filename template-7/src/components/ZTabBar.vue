<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Home, Search, ShoppingBag, UserRound, LayoutGrid } from 'lucide-vue-next'
import { fa, useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const route = useRoute()
const cart = useCart()
const { searchOpen } = useUi()
const is = (p: string) => (p === '/' ? route.path === '/' : route.path.startsWith(p))
</script>

<template>
  <nav class="fixed inset-x-3 bottom-3 z-40 rounded-full bg-ink p-1.5 text-page shadow-2xl lg:hidden" aria-label="ناوبری">
    <ul class="grid grid-cols-5">
      <li><RouterLink to="/" class="flex h-12 items-center justify-center rounded-full" :class="is('/') && 'bg-lime text-[#121212]'" aria-label="خانه"><Home class="size-5" /></RouterLink></li>
      <li><RouterLink to="/categories" class="flex h-12 items-center justify-center rounded-full" :class="is('/categories') && 'bg-lime text-[#121212]'" aria-label="دسته‌ها"><LayoutGrid class="size-5" /></RouterLink></li>
      <li><button class="flex h-12 w-full items-center justify-center rounded-full" aria-label="جستجو" @click="searchOpen = true"><Search class="size-5" /></button></li>
      <li>
        <RouterLink to="/cart" class="relative flex h-12 items-center justify-center rounded-full" :class="is('/cart') && 'bg-lime text-[#121212]'" aria-label="سبد">
          <ShoppingBag class="size-5" />
          <span v-if="cart.count.value" class="absolute right-1/2 top-1.5 translate-x-4 rounded-full bg-lime px-1.5 text-[10px] font-black text-[#121212]">{{ fa(cart.count.value) }}</span>
        </RouterLink>
      </li>
      <li><RouterLink to="/account" class="flex h-12 items-center justify-center rounded-full" :class="is('/account') && 'bg-lime text-[#121212]'" aria-label="حساب"><UserRound class="size-5" /></RouterLink></li>
    </ul>
  </nav>
</template>
