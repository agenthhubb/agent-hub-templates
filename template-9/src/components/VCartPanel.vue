<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { X, Trash2 } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, fa, toman, useCart } from '@templates/storefront'
import VQty from '@/components/VQty.vue'
import { useUi } from '@/composables/useUi'

const { cartOpen } = useUi()
const cart = useCart()
const route = useRoute()
watch(() => route.fullPath, () => (cartOpen.value = false))
const pct = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="cartOpen" class="fixed inset-0 z-50 bg-black/60" @click="cartOpen = false" /></Transition>
    <Transition name="slide">
      <aside v-if="cartOpen" class="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col border-r border-edge bg-panel" role="dialog" aria-label="سبد خرید">
        <header class="flex h-16 items-center justify-between border-b border-edge px-5">
          <p class="font-black">سبد خرید <span class="mono text-xs text-dim">[{{ cart.count.value }}]</span></p>
          <button class="v-ico" aria-label="بستن" @click="cartOpen = false"><X class="size-5" /></button>
        </header>
        <div v-if="!cart.items.value.length" class="grid flex-1 place-items-center p-8 text-center">
          <div><p class="mono text-4xl text-volt">[ ]</p><p class="mt-3 font-bold">سبد خالی است</p><RouterLink to="/shop" class="v-btn v-btn-volt mt-5">مرور کالاها</RouterLink></div>
        </div>
        <template v-else>
          <div class="border-b border-edge p-4">
            <div class="mono mb-2 flex justify-between text-[11px] text-dim"><span>FREE SHIPPING</span><span>{{ Math.round(pct) }}%</span></div>
            <div class="h-1.5 overflow-hidden rounded-full bg-panel-2"><div class="h-full bg-gradient-to-l from-volt to-cyan transition-all" :style="{ width: pct + '%' }" /></div>
          </div>
          <ul class="rows flex-1 overflow-y-auto px-4">
            <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-3 py-4">
              <img :src="l.product.image" alt="" class="size-20 rounded-lg border border-edge object-cover">
              <div class="flex min-w-0 flex-1 flex-col">
                <p class="line-clamp-2 text-[13px] font-semibold leading-6">{{ l.product.title }}</p>
                <div class="mt-auto flex items-center justify-between">
                  <VQty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
                  <span class="mono text-sm font-bold">{{ fa(l.product.price * l.qty) }}</span>
                </div>
              </div>
              <button class="self-start text-dim hover:text-hot" aria-label="حذف" @click="cart.remove(l.productId, l.color)"><Trash2 class="size-4" /></button>
            </li>
          </ul>
          <footer class="space-y-3 border-t border-edge p-5">
            <div class="flex justify-between"><span class="text-sm text-dim">جمع کل</span><b class="mono">{{ toman(cart.subtotal.value) }}</b></div>
            <div class="grid grid-cols-2 gap-2"><RouterLink to="/cart" class="v-btn v-btn-line">جزئیات سبد</RouterLink><RouterLink to="/checkout" class="v-btn v-btn-volt">پرداخت</RouterLink></div>
          </footer>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>
