<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { fa, toman, useCart } from '@templates/storefront'
import { useUi } from '@/composables/useUi'

const cart = useCart()
const { miniCart } = useUi()
</script>

<template>
  <div class="z-panel w-[min(92vw,380px)] border border-line p-4 shadow-2xl shadow-black/15">
    <div class="mb-2 flex items-center justify-between">
      <p class="font-black">سبد شما</p>
      <button class="z-icon size-8" aria-label="بستن" @click="miniCart = false"><X class="size-4" /></button>
    </div>
    <p v-if="!cart.items.value.length" class="py-8 text-center text-sm text-muted">سبد خالی است. <RouterLink to="/shop" class="font-bold text-ink underline underline-offset-4">برو خرید</RouterLink></p>
    <template v-else>
      <ul class="rule max-h-72 overflow-y-auto">
        <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex items-center gap-3 py-3">
          <img :src="l.product.image" alt="" class="size-14 rounded-xl bg-soft object-cover">
          <div class="min-w-0 flex-1">
            <p class="line-clamp-1 text-[13px] font-bold">{{ l.product.en }}</p>
            <p class="text-xs text-muted">{{ fa(l.qty) }} × {{ fa(l.product.price) }}</p>
          </div>
          <button class="text-muted hover:text-ink" aria-label="حذف" @click="cart.remove(l.productId, l.color)"><X class="size-4" /></button>
        </li>
      </ul>
      <div class="mt-3 flex justify-between border-t border-line pt-3 text-sm"><span class="text-muted">جمع</span><b>{{ toman(cart.subtotal.value) }}</b></div>
      <div class="mt-3 grid grid-cols-2 gap-2">
        <RouterLink to="/cart" class="z-btn z-btn-soft h-11">سبد خرید</RouterLink>
        <RouterLink to="/checkout" class="z-btn z-btn-lime h-11">پرداخت</RouterLink>
      </div>
    </template>
  </div>
</template>
