<script setup lang="ts">
import { computed, ref } from 'vue'
import { X, ArrowUpLeft, Truck, Heart } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, byTag, fa, getBrand, toman, useCart, useHead, useWishlist } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'
import ZEmpty from '@/components/ZEmpty.vue'
import ZQty from '@/components/ZQty.vue'
import ZRail from '@/components/ZRail.vue'

useHead({ title: 'سبد خرید | زیگ' })
const cart = useCart()
const wish = useWishlist()
const code = ref('')
const err = ref(false)
const shipping = computed(() => (cart.freeShippingLeft.value ? 65_000 : 0))
const total = computed(() => cart.subtotal.value - cart.couponDiscount.value + shipping.value)
const pct = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
function apply() {
  err.value = !cart.applyCoupon(code.value)
}
const later = (id: number, color?: string) => {
  if (!wish.has(id)) wish.toggle(id)
  cart.remove(id, color)
}
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'سبد خرید' }]" />
    <div class="flex items-end justify-between pb-8">
      <h1 class="text-4xl font-black tracking-tight md:text-6xl">سبد خرید <sup class="text-lg text-muted">({{ fa(cart.count.value) }})</sup></h1>
      <button v-if="cart.items.value.length" class="text-sm font-bold text-muted underline underline-offset-4" @click="cart.clear()">خالی کردن سبد</button>
    </div>

    <ZEmpty v-if="!cart.items.value.length" title="سبدت خالی است" text="یک سر به تازه‌ها بزن؛ مطمئنیم چیزی پیدا می‌کنی." mark="۰">
      <RouterLink to="/shop" class="z-btn z-btn-ink">رفتن به فروشگاه <ArrowUpLeft class="size-4" /></RouterLink>
    </ZEmpty>

    <div v-else class="grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-8">
        <div class="mb-6 rounded-2xl bg-soft p-4">
          <p class="mb-2 flex items-center gap-2 text-sm font-bold"><Truck class="size-4" />
            <template v-if="cart.freeShippingLeft.value">{{ toman(cart.freeShippingLeft.value) }} تا ارسال رایگان</template>
            <template v-else>ارسال رایگان فعال شد ✓</template>
          </p>
          <div class="h-1.5 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full bg-ink transition-all" :style="{ width: pct + '%' }" /></div>
        </div>
        <ul class="rule border-y border-line">
          <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="grid grid-cols-[96px_1fr] gap-5 py-6 md:grid-cols-[140px_1fr_auto]">
            <RouterLink :to="`/product/${l.product.slug}`"><img :src="l.product.image" :alt="l.product.title" class="aspect-[4/5] w-full rounded-2xl bg-soft object-cover"></RouterLink>
            <div class="flex flex-col">
              <p class="eyebrow">{{ getBrand(l.product.brand)?.en }}</p>
              <RouterLink :to="`/product/${l.product.slug}`" class="mt-1 font-black leading-7 hover:underline hover:underline-offset-4">{{ l.product.title }}</RouterLink>
              <p v-if="l.color" class="mt-1 text-xs font-semibold text-muted">رنگ: {{ l.color }}</p>
              <div class="mt-auto flex flex-wrap items-center gap-4 pt-4">
                <ZQty :model-value="l.qty" :min="1" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
                <button class="flex items-center gap-1 text-xs font-bold text-muted hover:text-ink" @click="later(l.productId, l.color)"><Heart class="size-4" /> بعداً</button>
                <button class="flex items-center gap-1 text-xs font-bold text-muted hover:text-ink" @click="cart.remove(l.productId, l.color)"><X class="size-4" /> حذف</button>
              </div>
            </div>
            <div class="col-span-2 text-left md:col-span-1">
              <p class="text-xl font-black">{{ fa(l.product.price * l.qty) }}</p>
              <del v-if="l.product.oldPrice" class="text-xs text-muted">{{ fa(l.product.oldPrice * l.qty) }}</del>
            </div>
          </li>
        </ul>
      </div>

      <aside class="lg:col-span-4">
        <div class="z-panel p-6 lg:sticky lg:top-24">
          <p class="text-lg font-black">خلاصه</p>
          <dl class="mt-5 space-y-3 text-sm font-semibold">
            <div class="flex justify-between"><dt class="text-muted">جمع کالاها</dt><dd>{{ toman(cart.listTotal.value) }}</dd></div>
            <div v-if="cart.savings.value" class="flex justify-between"><dt class="text-muted">تخفیف</dt><dd>−{{ toman(cart.savings.value) }}</dd></div>
            <div v-if="cart.couponDiscount.value" class="flex justify-between"><dt class="text-muted">کد {{ cart.coupon.value }}</dt><dd>−{{ toman(cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">ارسال</dt><dd>{{ shipping ? toman(shipping) : 'رایگان' }}</dd></div>
          </dl>
          <div class="mt-5 flex items-end justify-between border-t border-line pt-5">
            <span class="font-bold">قابل پرداخت</span>
            <span class="text-2xl font-black">{{ fa(total) }} <span class="text-xs text-muted">تومان</span></span>
          </div>
          <form class="mt-6 flex gap-2" @submit.prevent="apply">
            <input v-model="code" class="z-input rounded-full uppercase" dir="ltr" placeholder="کد تخفیف" aria-label="کد تخفیف" :disabled="!!cart.coupon.value">
            <button class="z-btn z-btn-soft" :disabled="!code || !!cart.coupon.value">اعمال</button>
          </form>
          <p v-if="err" class="mt-2 text-xs font-bold text-red-500">این کد معتبر نیست. (YALDA را امتحان کن)</p>
          <RouterLink to="/checkout" class="z-btn z-btn-lime mt-6 h-14 w-full text-base">ادامه و پرداخت <ArrowUpLeft class="size-5" /></RouterLink>
        </div>
      </aside>
    </div>

    <ZRail :products="byTag('popular')" eyebrow="پیشنهاد" title="قبل از رفتن ببین" class="mt-24" />
  </div>
</template>
