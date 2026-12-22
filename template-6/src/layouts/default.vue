<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import CartDrawer from '@/components/CartDrawer.vue'
import MobileNav from '@/components/MobileNav.vue'
import ToastHost from '@/components/ToastHost.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader />
    <main class="flex-1 pb-24 lg:pb-0">
      <slot />
    </main>
    <AppFooter />
    <MobileNav />
    <CartDrawer />
    <ToastHost />
  </div>
</template>
