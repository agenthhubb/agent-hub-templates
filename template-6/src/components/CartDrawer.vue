<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { X, ShoppingBag, Truck } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, fa, toman, useCart } from '@templates/storefront'
import QtyStepper from '@/components/QtyStepper.vue'
import { useUi } from '@/composables/useUi'

const { cartOpen } = useUi()
const cart = useCart()
const route = useRoute()
watch(() => route.fullPath, () => (cartOpen.value = false))
const progress = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="cartOpen" class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" @click="cartOpen = false" />
    </Transition>
    <Transition name="slide">
      <aside v-if="cartOpen" class="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col bg-card shadow-2xl" role="dialog" aria-label="سبد خرید">
        <header class="flex items-center justify-between border-b border-line p-5">
          <p class="text-lg font-extrabold">سبد خرید <span class="text-sm font-medium text-muted">({{ fa(cart.count.value) }} کالا)</span></p>
          <button class="btn btn-ghost btn-icon" aria-label="بستن" @click="cartOpen = false"><X class="size-5" /></button>
        </header>

        <div v-if="!cart.items.value.length" class="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <div class="mb-4 grid size-20 place-items-center rounded-[1.75rem] bg-brand-50 text-brand-500 dark:bg-brand-500/10"><ShoppingBag class="size-9" /></div>
          <p class="font-bold">سبد خرید شما خالی است</p>
          <p class="mt-1 text-sm text-muted">یه سر به پیشنهادهای امروز بزن!</p>
          <RouterLink to="/shop" class="btn btn-primary mt-6">شروع خرید</RouterLink>
        </div>

        <template v-else>
          <div class="border-b border-line p-5">
            <p class="mb-2 flex items-center gap-2 text-xs">
              <Truck class="size-4 text-brand-500" />
              <template v-if="cart.freeShippingLeft.value">فقط <b>{{ toman(cart.freeShippingLeft.value) }}</b> تا ارسال رایگان</template>
              <template v-else><b class="text-emerald-600">ارسال این سفارش رایگان است!</b></template>
            </p>
            <div class="h-1.5 overflow-hidden rounded-full bg-page"><div class="h-full rounded-full bg-brand-500 transition-all" :style="{ width: progress + '%' }" /></div>
          </div>
          <ul class="flex-1 divide-y divide-line overflow-y-auto px-5">
            <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-4 py-4">
              <img :src="l.product.image" :alt="l.product.title" class="size-20 rounded-2xl bg-page object-cover">
              <div class="flex min-w-0 flex-1 flex-col">
                <RouterLink :to="`/product/${l.product.slug}`" class="line-clamp-2 text-[13px] leading-6">{{ l.product.title }}</RouterLink>
                <p v-if="l.color" class="text-[11px] text-muted">رنگ: {{ l.color }}</p>
                <div class="mt-auto flex items-center justify-between pt-2">
                  <QtyStepper :model-value="l.qty" size="sm" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
                  <p class="text-sm font-extrabold">{{ fa(l.product.price * l.qty) }} <span class="text-[10px] font-normal text-muted">تومان</span></p>
                </div>
              </div>
            </li>
          </ul>
          <footer class="space-y-3 border-t border-line p-5">
            <div class="flex justify-between text-sm"><span class="text-muted">جمع سبد</span><b>{{ toman(cart.subtotal.value) }}</b></div>
            <div v-if="cart.savings.value" class="flex justify-between text-sm text-brand-600"><span>سود شما از خرید</span><b>{{ toman(cart.savings.value) }}</b></div>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <RouterLink to="/cart" class="btn btn-ghost">مشاهده سبد</RouterLink>
              <RouterLink to="/checkout" class="btn btn-primary">ادامه خرید</RouterLink>
            </div>
          </footer>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>
