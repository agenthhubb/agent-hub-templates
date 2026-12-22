<script setup lang="ts">
import { ref } from 'vue'
import { MapPin, Check, Loader2, ShieldCheck, ArrowRight } from 'lucide-vue-next'
import { DynIcon, addresses, fa, paymentMethods, shippingMethods, toman, useCheckoutFlow, useHead } from '@templates/storefront'
import PLogo from '@/components/PLogo.vue'

useHead({ title: 'تسویه حساب | پرتو' })
const f = useCheckoutFlow('PR')
const note = ref('')
</script>

<template>
  <div class="box py-6 md:py-10">
    <header class="mb-8 flex items-center justify-between">
      <PLogo />
      <RouterLink to="/cart" class="p-btn p-btn-ghost h-10"><ArrowRight class="size-4" />بازگشت به سبد</RouterLink>
    </header>
    <div class="grid gap-6 lg:grid-cols-12">
      <div class="space-y-5 lg:col-span-7">
        <h1 class="text-3xl font-black">تسویه حساب</h1>
        <section class="tile p-6">
          <h2 class="mb-4 flex items-center gap-2 font-black"><span class="grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-sm text-white">۱</span>آدرس تحویل</h2>
          <div class="grid gap-3 sm:grid-cols-2">
            <label v-for="a in addresses" :key="a.id" class="relative cursor-pointer rounded-3xl border-2 p-4 transition" :class="f.addressId.value === a.id ? 'border-primary bg-primary/[.05]' : 'border-line'">
              <input v-model="f.addressId.value" type="radio" :value="a.id" class="sr-only">
              <p class="flex items-center gap-1.5 font-bold"><MapPin class="size-4 text-primary" />{{ a.title }}</p>
              <p class="mt-2 text-xs leading-6 text-muted">{{ a.city }}، {{ a.line }}</p>
              <p class="mt-1 text-xs text-muted">{{ a.receiver }} · {{ a.phone }}</p>
              <Check v-if="f.addressId.value === a.id" class="absolute left-4 top-4 size-5 text-primary" />
            </label>
          </div>
        </section>
        <section class="tile p-6">
          <h2 class="mb-4 flex items-center gap-2 font-black"><span class="grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-sm text-white">۲</span>روش ارسال</h2>
          <div class="space-y-2">
            <label v-for="s in shippingMethods" :key="s.id" class="flex cursor-pointer items-center gap-4 rounded-3xl border-2 p-4 transition" :class="f.shippingId.value === s.id ? 'border-primary bg-primary/[.05]' : 'border-line'">
              <input v-model="f.shippingId.value" type="radio" :value="s.id" class="sr-only">
              <span class="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary"><DynIcon :name="s.icon" class="size-5" /></span>
              <span class="flex-1"><b class="block text-sm">{{ s.title }}</b><span class="text-xs text-muted">{{ s.desc }}</span></span>
              <b class="text-sm">{{ s.price && f.cart.freeShippingLeft.value ? toman(s.price) : 'رایگان' }}</b>
            </label>
          </div>
        </section>
        <section class="tile p-6">
          <h2 class="mb-4 flex items-center gap-2 font-black"><span class="grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-sm text-white">۳</span>روش پرداخت</h2>
          <div class="grid gap-2 sm:grid-cols-2">
            <label v-for="m in paymentMethods" :key="m.id" class="flex cursor-pointer items-center gap-3 rounded-3xl border-2 p-4 transition" :class="f.paymentId.value === m.id ? 'border-primary bg-primary/[.05]' : 'border-line'">
              <input v-model="f.paymentId.value" type="radio" :value="m.id" class="sr-only">
              <DynIcon :name="m.icon" class="size-5 text-primary" />
              <span><b class="block text-sm">{{ m.title }}</b><span class="text-[11px] text-muted">{{ m.desc }}</span></span>
            </label>
          </div>
          <label class="p-label mt-5" for="note">یادداشت برای سفارش (اختیاری)</label>
          <textarea id="note" v-model="note" rows="2" class="p-input" placeholder="مثلاً: زنگ واحد ۴ را بزنید" />
        </section>
      </div>
      <aside class="lg:col-span-5">
        <div class="tile p-6 lg:sticky lg:top-6">
          <h2 class="mb-4 font-black">خلاصه سفارش</h2>
          <ul class="max-h-72 space-y-3 overflow-y-auto">
            <li v-for="l in f.cart.items.value" :key="l.productId + (l.color ?? '')" class="flex items-center gap-3">
              <span class="relative"><img :src="l.product.image" alt="" class="size-14 rounded-2xl object-cover"><span class="absolute -left-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-black text-white">{{ fa(l.qty) }}</span></span>
              <span class="line-clamp-2 flex-1 text-xs font-semibold leading-5">{{ l.product.title }}</span>
              <b class="text-xs">{{ fa(l.product.price * l.qty) }}</b>
            </li>
          </ul>
          <dl class="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            <div class="flex justify-between"><dt class="text-muted">جمع کالاها</dt><dd>{{ toman(f.cart.subtotal.value) }}</dd></div>
            <div v-if="f.cart.couponDiscount.value" class="flex justify-between text-primary"><dt>کد تخفیف</dt><dd>− {{ toman(f.cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">ارسال ({{ f.shipping.value.title }})</dt><dd>{{ f.shippingCost.value ? toman(f.shippingCost.value) : 'رایگان' }}</dd></div>
            <div class="flex justify-between pt-2 text-lg font-black"><dt>مبلغ نهایی</dt><dd class="grad-text">{{ toman(f.total.value) }}</dd></div>
          </dl>
          <button class="p-btn p-btn-main mt-5 h-13 w-full text-base" :disabled="f.placing.value" @click="f.place()">
            <Loader2 v-if="f.placing.value" class="size-5 animate-spin" /><ShieldCheck v-else class="size-5" />{{ f.placing.value ? 'در حال اتصال…' : `پرداخت ${toman(f.total.value)}` }}
          </button>
          <p class="mt-3 text-center text-[11px] text-muted">نسخه نمایشی: پرداخت واقعی انجام نمی‌شود.</p>
        </div>
      </aside>
    </div>
  </div>
</template>
