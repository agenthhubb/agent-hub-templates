<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { X, ShoppingBag, Sparkles } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, fa, toman, useCart } from '@templates/storefront'
import PQty from '@/components/PQty.vue'
import { useUi } from '@/composables/useUi'

const { cartOpen } = useUi()
const cart = useCart()
const route = useRoute()
watch(() => route.fullPath, () => (cartOpen.value = false))
const pct = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="cartOpen" class="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm" @click="cartOpen = false" /></Transition>
    <Transition name="zoom">
      <aside v-if="cartOpen" class="glass fixed bottom-3 left-3 top-3 z-50 flex w-[calc(100%-1.5rem)] max-w-md flex-col rounded-[2rem] shadow-2xl" role="dialog" aria-label="سبد خرید">
        <header class="flex items-center justify-between p-5">
          <p class="text-lg font-black">سبد خرید <span class="text-sm font-medium text-muted">{{ fa(cart.count.value) }} کالا</span></p>
          <button class="p-round" aria-label="بستن" @click="cartOpen = false"><X class="size-5" /></button>
        </header>
        <div v-if="!cart.items.value.length" class="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <span class="grid size-20 place-items-center rounded-full bg-gradient-to-br from-primary/20 to-peach/30 text-primary"><ShoppingBag class="size-9" /></span>
          <p class="mt-4 font-black">سبدت خالیه!</p>
          <RouterLink to="/shop" class="p-btn p-btn-main mt-6">بزن بریم خرید</RouterLink>
        </div>
        <template v-else>
          <div class="mx-5 rounded-2xl bg-card/70 p-3">
            <p class="mb-2 flex items-center gap-1.5 text-xs font-semibold"><Sparkles class="size-4 text-primary" />
              <template v-if="cart.freeShippingLeft.value">{{ toman(cart.freeShippingLeft.value) }} تا ارسال رایگان</template><template v-else>ارسال رایگان شد!</template>
            </p>
            <div class="h-2 overflow-hidden rounded-full bg-primary/10"><div class="h-full rounded-full bg-gradient-to-l from-primary to-peach transition-all" :style="{ width: pct + '%' }" /></div>
          </div>
          <ul class="flex-1 space-y-2 overflow-y-auto p-5">
            <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-3 rounded-3xl bg-card/80 p-2.5">
              <img :src="l.product.image" alt="" class="size-20 rounded-2xl object-cover">
              <div class="flex min-w-0 flex-1 flex-col">
                <p class="line-clamp-2 text-[13px] font-semibold leading-6">{{ l.product.title }}</p>
                <div class="mt-auto flex items-center justify-between">
                  <PQty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
                  <b class="text-sm">{{ fa(l.product.price * l.qty) }}</b>
                </div>
              </div>
            </li>
          </ul>
          <footer class="space-y-3 p-5 pt-0">
            <div class="flex justify-between text-sm"><span class="text-muted">جمع کل</span><b>{{ toman(cart.subtotal.value) }}</b></div>
            <div class="grid grid-cols-2 gap-2"><RouterLink to="/cart" class="p-btn p-btn-ghost">سبد خرید</RouterLink><RouterLink to="/checkout" class="p-btn p-btn-main">تسویه حساب</RouterLink></div>
          </footer>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>
