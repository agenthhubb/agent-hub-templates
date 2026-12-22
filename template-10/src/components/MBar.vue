<script setup lang="ts">
import { useRoute } from 'vue-router'
import { fa, useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const cart = useCart()
const { bagOpen, findOpen } = useUi()
const route = useRoute()
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-4 border-t border-rule bg-bg pb-[env(safe-area-inset-bottom)] text-[13px] lg:hidden" aria-label="ناوبری">
    <RouterLink to="/" class="grid place-items-center" :class="route.path === '/' && 'font-black text-accent'">خانه</RouterLink>
    <RouterLink to="/shop" class="grid place-items-center border-r border-soft" :class="route.path === '/shop' && 'font-black text-accent'">فروشگاه</RouterLink>
    <button class="grid place-items-center border-r border-soft" @click="findOpen = true">جستجو</button>
    <button class="grid place-items-center border-r border-soft bg-fg font-semibold text-bg" @click="bagOpen = true">سبد ·<span class="num">{{ fa(cart.count.value) }}</span></button>
  </nav>
</template>
