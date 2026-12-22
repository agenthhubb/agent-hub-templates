<script setup lang="ts">
import { ref } from 'vue'
import { fa, toman, useCart, useHead } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'
import MEmpty from '@/components/MEmpty.vue'
import MQty from '@/components/MQty.vue'

useHead({ title: 'سبد — مینو' })
const cart = useCart()
const code = ref('')
const err = ref(false)
function apply() {
  err.value = !cart.applyCoupon(code.value)
}
</script>

<template>
  <div class="frame">
    <MCrumbs :items="[{ label: 'سبد' }]" />
    <h1 class="border-b border-rule pb-6 text-5xl font-black md:text-8xl">سبد<span class="num text-2xl font-light text-mute md:text-4xl"> ({{ fa(cart.count.value) }})</span></h1>
    <MEmpty v-if="!cart.items.value.length" title="هنوز چیزی انتخاب نکرده‌ای." text="گزیده‌های این فصل را ببین."><RouterLink to="/shop" class="m-btn m-btn-fill">رفتن به فروشگاه ←</RouterLink></MEmpty>
    <div v-else class="grid gap-12 pt-8 lg:grid-cols-12">
      <div class="min-w-0 lg:col-span-8">
        <div class="label hidden grid-cols-[1fr_120px_140px_60px] gap-4 border-b border-soft pb-2 md:grid"><span>کالا</span><span>تعداد</span><span class="text-left">مبلغ</span><span /></div>
        <ul class="ruled border-b border-soft">
          <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="grid grid-cols-[80px_1fr] items-center gap-4 py-5 md:grid-cols-[80px_1fr_120px_140px_60px]">
            <img :src="l.product.image" alt="" class="aspect-[4/5] w-20 object-cover">
            <div><RouterLink :to="`/product/${l.product.slug}`" class="font-semibold hover:text-accent">{{ l.product.en }}</RouterLink><p class="label mt-1">{{ l.color ?? '' }} {{ l.product.title }}</p>
              <div class="mt-3 flex items-center gap-4 md:hidden"><MQty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" /><span class="num">{{ fa(l.product.price * l.qty) }}</span></div>
            </div>
            <MQty class="hidden md:inline-flex" :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
            <p class="num hidden text-left md:block">{{ fa(l.product.price * l.qty) }}</p>
            <button class="m-link hidden text-xs text-mute md:block" @click="cart.remove(l.productId, l.color)">حذف</button>
          </li>
        </ul>
      </div>
      <aside class="lg:col-span-4">
        <div class="lg:sticky lg:top-24">
          <dl class="ruled border-y border-rule text-sm">
            <div class="flex justify-between py-3"><dt>قیمت کالاها</dt><dd class="num">{{ fa(cart.listTotal.value) }}</dd></div>
            <div v-if="cart.savings.value" class="flex justify-between py-3 text-accent"><dt>تخفیف</dt><dd class="num">−{{ fa(cart.savings.value) }}</dd></div>
            <div v-if="cart.couponDiscount.value" class="flex justify-between py-3 text-accent"><dt>کد {{ cart.coupon.value }}</dt><dd class="num">−{{ fa(cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between py-4 text-lg font-black"><dt>جمع</dt><dd class="num">{{ toman(cart.subtotal.value - cart.couponDiscount.value) }}</dd></div>
          </dl>
          <form v-if="!cart.coupon.value" class="mt-6 flex items-end gap-3" @submit.prevent="apply"><label class="m-field flex-1"><span>کد تخفیف (YALDA)</span><input v-model="code" class="m-input" dir="ltr"></label><button class="m-link pb-3 text-sm font-semibold">اعمال</button></form>
          <p v-if="err" class="mt-2 text-xs text-accent">این کد معتبر نیست.</p>
          <RouterLink to="/checkout" class="m-btn m-btn-fill mt-8 h-14 w-full">ادامه به پرداخت ←</RouterLink>
          <p class="label mt-3 text-center">{{ cart.freeShippingLeft.value ? `${toman(cart.freeShippingLeft.value)} تا ارسال رایگان` : 'ارسال این سفارش رایگان است' }}</p>
        </div>
      </aside>
    </div>
  </div>
</template>
