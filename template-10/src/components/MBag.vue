<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { fa, getBrand, toman, useCart } from '@templates/storefront'
import MQty from '@/components/MQty.vue'
import { useUi } from '@/composables/useUi'

const { bagOpen } = useUi()
const cart = useCart()
const route = useRoute()
watch(() => route.fullPath, () => (bagOpen.value = false))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="bagOpen" class="fixed inset-0 z-50 bg-fg/30" @click="bagOpen = false" /></Transition>
    <Transition name="panel">
      <aside v-if="bagOpen" class="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col border-r border-rule bg-bg" role="dialog" aria-label="سبد خرید">
        <header class="flex h-16 items-center justify-between border-b border-rule px-6"><p class="font-black">سبد <span class="num font-normal text-mute">({{ fa(cart.count.value) }})</span></p><button class="m-link text-sm" @click="bagOpen = false">بستن</button></header>
        <div v-if="!cart.items.value.length" class="flex flex-1 flex-col justify-center px-6"><p class="text-3xl font-black">سبد خالی است.</p><RouterLink to="/shop" class="m-btn m-btn-fill mt-8 w-fit">دیدن کالاها</RouterLink></div>
        <template v-else>
          <ul class="ruled flex-1 overflow-y-auto px-6">
            <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-4 py-5">
              <img :src="l.product.image" alt="" class="h-24 w-20 object-cover">
              <div class="flex flex-1 flex-col text-sm">
                <p class="leading-6">{{ l.product.en }}</p>
                <p class="label">{{ l.color ?? getBrand(l.product.brand)?.title }}</p>
                <div class="mt-auto flex items-center justify-between"><MQty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" /><span class="num">{{ fa(l.product.price * l.qty) }}</span></div>
              </div>
            </li>
          </ul>
          <footer class="border-t border-rule p-6">
            <div class="flex justify-between text-sm"><span>جمع</span><span class="num font-semibold">{{ toman(cart.subtotal.value) }}</span></div>
            <p class="label mt-1">{{ cart.freeShippingLeft.value ? `${toman(cart.freeShippingLeft.value)} تا ارسال رایگان` : 'ارسال رایگان' }}</p>
            <div class="mt-5 grid grid-cols-2 gap-2"><RouterLink to="/cart" class="m-btn m-btn-line">سبد</RouterLink><RouterLink to="/checkout" class="m-btn m-btn-fill">پرداخت</RouterLink></div>
          </footer>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>
