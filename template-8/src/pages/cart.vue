<script setup lang="ts">
import { computed, ref } from 'vue'
import { Trash2, Ticket, Sparkles, Lock } from 'lucide-vue-next'
import { FREE_SHIPPING_THRESHOLD, byTag, fa, getBrand, toman, useCart, useHead, useToast } from '@templates/storefront'
import PEmpty from '@/components/PEmpty.vue'
import PQty from '@/components/PQty.vue'
import PRail from '@/components/PRail.vue'

useHead({ title: 'سبد خرید | پرتو' })
const cart = useCart()
const code = ref('')
const err = ref('')
function apply() {
  err.value = cart.applyCoupon(code.value) ? '' : 'این کد معتبر نیست'
  if (!err.value) useToast().push('کد تخفیف اعمال شد', 'success')
}
const pct = computed(() => Math.min(100, (cart.subtotal.value / FREE_SHIPPING_THRESHOLD) * 100))
</script>

<template>
  <div class="box">
    <h1 class="mb-6 text-3xl font-black">سبد خرید</h1>
    <PEmpty v-if="!cart.items.value.length" title="سبدت فعلاً خالیه" text="یه سر به پیشنهادهای امروز بزن، شاید چیزی به دلت نشست." emoji="🛒"><RouterLink to="/shop" class="p-btn p-btn-main">رفتن به فروشگاه</RouterLink></PEmpty>
    <div v-else class="grid gap-5 lg:grid-cols-12">
      <div class="min-w-0 space-y-3 lg:col-span-8">
        <div class="tile p-4">
          <p class="mb-2 flex items-center gap-1.5 text-sm font-semibold"><Sparkles class="size-4 text-primary" /><template v-if="cart.freeShippingLeft.value">فقط {{ toman(cart.freeShippingLeft.value) }} دیگر تا ارسال رایگان</template><template v-else>ارسال این سفارش رایگان است 🎉</template></p>
          <div class="h-2.5 overflow-hidden rounded-full bg-primary/10"><div class="h-full rounded-full bg-gradient-to-l from-primary to-peach transition-all" :style="{ width: pct + '%' }" /></div>
        </div>
        <TransitionGroup name="fade" tag="ul" class="space-y-3">
          <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="tile flex gap-4 p-3">
            <RouterLink :to="`/product/${l.product.slug}`" class="shrink-0"><img :src="l.product.image" :alt="l.product.title" class="size-24 rounded-[1.3rem] object-cover md:size-28"></RouterLink>
            <div class="flex min-w-0 flex-1 flex-col">
              <div class="flex items-start justify-between gap-2">
                <RouterLink :to="`/product/${l.product.slug}`" class="line-clamp-2 text-sm font-bold leading-6 hover:text-primary">{{ l.product.title }}</RouterLink>
                <button class="p-round size-9 shrink-0 text-muted hover:text-rose-500" aria-label="حذف" @click="cart.remove(l.productId, l.color)"><Trash2 class="size-4" /></button>
              </div>
              <p class="text-xs text-muted"><span v-if="l.color">رنگ {{ l.color }} · </span>{{ getBrand(l.product.brand)?.title }}</p>
              <div class="mt-auto flex items-end justify-between pt-2">
                <PQty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
                <div class="text-left"><del v-if="l.product.oldPrice" class="block text-[11px] text-muted">{{ fa(l.product.oldPrice * l.qty) }}</del><b>{{ toman(l.product.price * l.qty) }}</b></div>
              </div>
            </div>
          </li>
        </TransitionGroup>
      </div>
      <aside class="lg:col-span-4">
        <div class="tile space-y-4 p-6 lg:sticky lg:top-28">
          <form class="flex gap-2" @submit.prevent="apply">
            <div class="relative flex-1"><Ticket class="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="code" class="p-input pr-10" placeholder="کد تخفیف (YALDA)" aria-label="کد تخفیف" :disabled="!!cart.coupon.value"></div>
            <button class="p-btn p-btn-soft" :disabled="!!cart.coupon.value">اعمال</button>
          </form>
          <p v-if="err" class="text-xs text-rose-500">{{ err }}</p>
          <dl class="space-y-3 text-sm">
            <div class="flex justify-between"><dt class="text-muted">قیمت کالاها ({{ fa(cart.count.value) }})</dt><dd>{{ toman(cart.listTotal.value) }}</dd></div>
            <div v-if="cart.savings.value" class="flex justify-between text-rose-500"><dt>سود شما</dt><dd>{{ toman(cart.savings.value) }}</dd></div>
            <div v-if="cart.couponDiscount.value" class="flex justify-between text-primary"><dt>کد تخفیف</dt><dd>− {{ toman(cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between border-t border-line pt-3 text-base font-black"><dt>مبلغ قابل پرداخت</dt><dd>{{ toman(cart.subtotal.value - cart.couponDiscount.value) }}</dd></div>
          </dl>
          <RouterLink to="/checkout" class="p-btn p-btn-main h-13 w-full"><Lock class="size-4" />ادامه و پرداخت</RouterLink>
          <p class="text-center text-[11px] text-muted">هزینه ارسال در مرحله بعد محاسبه می‌شود.</p>
        </div>
      </aside>
    </div>
    <div class="mt-16"><PRail :products="byTag('special')" title="شاید اینا رو هم بخوای" emoji="💡" /></div>
  </div>
</template>
