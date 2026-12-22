<script setup lang="ts">
import { computed, ref } from 'vue'
import { ShoppingBag, Trash2, Truck, TicketPercent, ShieldCheck, Heart } from 'lucide-vue-next'
import { byTag, fa, toman, useCart, useHead, useToast, useWishlist } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import CheckoutSteps from '@/components/CheckoutSteps.vue'
import EmptyState from '@/components/EmptyState.vue'
import ProductRail from '@/components/ProductRail.vue'
import QtyStepper from '@/components/QtyStepper.vue'

useHead({ title: 'سبد خرید | تکانو' })
const cart = useCart()
const wish = useWishlist()
const code = ref('')
const codeError = ref(false)
function apply() {
  codeError.value = !cart.applyCoupon(code.value)
  if (!codeError.value) useToast().push('کد تخفیف اعمال شد', 'success')
}
const shipping = computed(() => (cart.freeShippingLeft.value ? 65_000 : 0))
const total = computed(() => cart.subtotal.value - cart.couponDiscount.value + shipping.value)
function saveForLater(id: number, color?: string) {
  if (!wish.has(id)) wish.toggle(id)
  cart.remove(id, color)
}
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'سبد خرید' }]" />
    <EmptyState v-if="!cart.items.value.length" title="سبد خرید شما خالی است" text="می‌توانید برای مشاهده محصولات بیشتر به صفحات زیر بروید.">
      <template #icon><ShoppingBag /></template>
      <div class="flex gap-2">
        <RouterLink to="/shop?discounted=1" class="btn btn-primary">شگفت‌انگیزها</RouterLink>
        <RouterLink to="/shop" class="btn btn-ghost">همه کالاها</RouterLink>
      </div>
    </EmptyState>

    <div v-else class="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div class="space-y-4">
        <CheckoutSteps :step="1" />
        <div class="card p-5">
          <div class="mb-2 flex items-center justify-between">
            <h1 class="text-lg font-extrabold">سبد خرید شما <span class="text-sm font-medium text-muted">{{ fa(cart.count.value) }} کالا</span></h1>
            <button class="flex items-center gap-1 text-xs text-muted hover:text-brand-600" @click="cart.clear()"><Trash2 class="size-4" /> حذف همه</button>
          </div>
          <div v-if="cart.freeShippingLeft.value" class="mb-2 flex items-center gap-2 rounded-2xl bg-sky-500/10 px-4 py-3 text-xs text-sky-700 dark:text-sky-300">
            <Truck class="size-4" /> با افزودن {{ toman(cart.freeShippingLeft.value) }} دیگر، ارسال رایگان می‌شود.
          </div>
          <ul class="divide-line">
            <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="flex gap-4 py-5">
              <RouterLink :to="`/product/${l.product.slug}`" class="shrink-0"><img :src="l.product.image" :alt="l.product.title" class="size-28 rounded-2xl bg-page object-cover"></RouterLink>
              <div class="flex min-w-0 flex-1 flex-col">
                <RouterLink :to="`/product/${l.product.slug}`" class="text-sm font-bold leading-7 hover:text-brand-600">{{ l.product.title }}</RouterLink>
                <ul class="mt-1 space-y-1 text-xs text-muted">
                  <li v-if="l.color" class="flex items-center gap-1.5"><span class="size-3 rounded-full" :style="{ background: l.product.colors.find((c) => c.name === l.color)?.hex }" /> {{ l.color }}</li>
                  <li class="flex items-center gap-1.5"><ShieldCheck class="size-3.5" /> گارانتی ۱۸ ماهه</li>
                  <li class="flex items-center gap-1.5"><Truck class="size-3.5" /> ارسال تکانو</li>
                </ul>
                <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div class="flex items-center gap-3">
                    <QtyStepper :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
                    <button class="hidden items-center gap-1 text-xs text-muted hover:text-brand-600 sm:flex" @click="saveForLater(l.productId, l.color)"><Heart class="size-4" /> ذخیره برای بعد</button>
                  </div>
                  <div class="text-left">
                    <p v-if="l.product.oldPrice" class="text-xs text-brand-600">{{ fa((l.product.oldPrice - l.product.price) * l.qty) }} تخفیف</p>
                    <p class="text-lg font-black">{{ fa(l.product.price * l.qty) }} <span class="text-xs font-medium text-muted">تومان</span></p>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <aside class="space-y-4">
        <div class="card p-5 lg:sticky lg:top-32">
          <p class="mb-4 font-extrabold">خلاصه سفارش</p>
          <dl class="space-y-3 text-sm">
            <div class="flex justify-between"><dt class="text-muted">قیمت کالاها ({{ fa(cart.count.value) }})</dt><dd>{{ toman(cart.listTotal.value) }}</dd></div>
            <div v-if="cart.savings.value" class="flex justify-between text-brand-600"><dt>تخفیف کالاها</dt><dd>{{ toman(cart.savings.value) }}</dd></div>
            <div v-if="cart.couponDiscount.value" class="flex justify-between text-brand-600"><dt>کد تخفیف ({{ cart.coupon.value }})</dt><dd>{{ toman(cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">هزینه ارسال</dt><dd>{{ shipping ? toman(shipping) : 'رایگان' }}</dd></div>
            <div class="flex justify-between border-t border-line pt-3 text-base font-black"><dt>مبلغ قابل پرداخت</dt><dd>{{ toman(total) }}</dd></div>
          </dl>
          <form class="mt-5" @submit.prevent="apply">
            <label class="label flex items-center gap-1" for="coupon"><TicketPercent class="size-4" /> کد تخفیف</label>
            <div class="flex gap-2">
              <input id="coupon" v-model="code" class="input h-11 uppercase" dir="ltr" placeholder="YALDA" :disabled="!!cart.coupon.value">
              <button class="btn btn-ghost h-11" :disabled="!code || !!cart.coupon.value">اعمال</button>
            </div>
            <p v-if="codeError" class="mt-1.5 text-xs text-brand-600">کد وارد شده معتبر نیست.</p>
            <p v-else-if="cart.coupon.value" class="mt-1.5 text-xs text-emerald-600">کد {{ cart.coupon.value }} اعمال شد.</p>
          </form>
          <RouterLink to="/checkout" class="btn btn-primary mt-5 h-12 w-full">ادامه فرایند خرید</RouterLink>
          <p class="mt-3 text-center text-[11px] leading-5 text-muted">کالاهای سبد خرید شما رزرو نشده‌اند؛ برای ثبت سفارش مراحل بعدی را تکمیل کنید.</p>
        </div>
      </aside>
    </div>

    <ProductRail :products="byTag('popular')" title="شاید بپسندید" class="mt-12" />
  </div>
</template>
