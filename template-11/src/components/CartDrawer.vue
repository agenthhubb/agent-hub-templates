<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { X, Trash2, Truck, ShoppingCart } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, fa, toman, useCart } from '@templates/storefront'
import Qty from '@/components/Qty.vue'
import { useUi } from '@/composables/useUi'

const { cartOpen } = useUi()
const cart = useCart()
const route = useRoute()
watch(() => route.fullPath, () => (cartOpen.value = false))
const pct = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="cartOpen" class="fixed inset-0 z-50 bg-black/40" @click="cartOpen = false" /></Transition>
    <Transition name="sheet-l">
      <aside v-if="cartOpen" class="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col bg-surface" role="dialog" aria-label="سبد خرید">
        <header class="flex h-16 items-center justify-between border-b border-line px-5"><p class="font-black">سبد خرید <span class="text-sm font-medium text-muted">({{ fa(cart.count.value) }} کالا)</span></p><button class="icon-btn" aria-label="بستن" @click="cartOpen = false"><X class="size-5" /></button></header>
        <div v-if="!cart.items.value.length" class="grid flex-1 place-items-center p-8 text-center"><div><span class="mx-auto grid size-20 place-items-center rounded-full bg-primary-soft text-primary"><ShoppingCart class="size-9" /></span><p class="mt-4 font-black">سبد خرید شما خالی است</p><RouterLink to="/shop" class="btn btn-primary mt-5">مشاهده محصولات</RouterLink></div></div>
        <template v-else>
          <div class="border-b border-line p-4">
            <p class="mb-2 flex items-center gap-1.5 text-xs font-semibold"><Truck class="size-4 text-primary" /><template v-if="cart.freeShippingLeft.value">{{ toman(cart.freeShippingLeft.value) }} تا ارسال رایگان</template><template v-else>ارسال این سفارش رایگان است</template></p>
            <div class="h-1.5 overflow-hidden rounded-full bg-sunken"><div class="h-full rounded-full bg-primary transition-all" :style="{ width: pct + '%' }" /></div>
          </div>
          <ul class="divide flex-1 overflow-y-auto px-5">
            <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-3 py-4">
              <img :src="l.product.image" alt="" class="size-20 rounded-xl object-cover">
              <div class="flex min-w-0 flex-1 flex-col">
                <p class="line-clamp-2 text-[13px] font-semibold leading-6">{{ l.product.title }}</p>
                <div class="mt-auto flex items-center justify-between"><Qty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" /><b class="text-sm">{{ fa(l.product.price * l.qty) }}</b></div>
              </div>
              <button class="self-start text-muted hover:text-hot" aria-label="حذف" @click="cart.remove(l.productId, l.color)"><Trash2 class="size-4" /></button>
            </li>
          </ul>
          <footer class="space-y-3 border-t border-line p-5">
            <div class="flex justify-between"><span class="text-sm text-muted">جمع سبد</span><b>{{ toman(cart.subtotal.value) }}</b></div>
            <div class="grid grid-cols-2 gap-2"><RouterLink to="/cart" class="btn btn-ghost">مشاهده سبد</RouterLink><RouterLink to="/checkout" class="btn btn-primary">تسویه حساب</RouterLink></div>
          </footer>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>
