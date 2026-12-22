<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { addresses, fa, paymentMethods, shippingMethods, toman, useCheckoutFlow, useHead } from '@templates/storefront'
import MLogo from '@/components/MLogo.vue'

useHead({ title: 'پرداخت — مینو' })
const f = useCheckoutFlow('MN')
const showSum = ref(false)
const contact = reactive({ name: '', phone: '', email: '' })
const valid = computed(() => contact.name.trim().length > 1 && /^0?9\d{9}$/.test(contact.phone.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))))
const tried = ref(false)
function submit() {
  tried.value = true
  if (valid.value) f.place()
}
</script>

<template>
  <div class="min-h-dvh">
    <header class="border-b border-rule"><div class="frame flex h-16 items-center justify-between"><MLogo /><RouterLink to="/cart" class="m-link text-sm">بازگشت به سبد</RouterLink></div></header>
    <button class="flex w-full items-center justify-between border-b border-rule bg-sub px-4 py-4 text-sm lg:hidden" @click="showSum = !showSum"><span>{{ showSum ? 'بستن' : 'نمایش' }} خلاصه سفارش</span><span class="num font-black">{{ toman(f.total.value) }}</span></button>
    <div class="frame grid lg:grid-cols-12">
      <form class="py-10 lg:col-span-7 lg:border-l lg:border-rule lg:pl-12" novalidate @submit.prevent="submit">
        <h1 class="text-4xl font-black md:text-6xl">پرداخت</h1>
        <fieldset class="mt-12">
          <legend class="flex w-full items-baseline gap-3 border-b border-rule pb-3 text-lg font-black"><span class="num text-xs font-normal text-mute">۰۱</span>اطلاعات تماس</legend>
          <div class="mt-4 grid gap-6 md:grid-cols-2">
            <label class="m-field"><span>نام و نام خانوادگی *</span><input v-model="contact.name" class="m-input" autocomplete="name"></label>
            <label class="m-field"><span>موبایل *</span><input v-model="contact.phone" class="m-input num" dir="ltr" inputmode="tel" autocomplete="tel"></label>
            <label class="m-field md:col-span-2"><span>ایمیل (اختیاری، برای رسید)</span><input v-model="contact.email" type="email" class="m-input" dir="ltr"></label>
          </div>
          <p v-if="tried && !valid" class="mt-3 text-xs text-accent">نام و شماره موبایل معتبر (۰۹…) لازم است.</p>
        </fieldset>
        <fieldset class="mt-12">
          <legend class="flex w-full items-baseline gap-3 border-b border-rule pb-3 text-lg font-black"><span class="num text-xs font-normal text-mute">۰۲</span>آدرس</legend>
          <label v-for="a in addresses" :key="a.id" class="m-opt"><input v-model="f.addressId.value" type="radio" :value="a.id" class="sr-only"><span class="m-dot" :class="f.addressId.value === a.id && 'on'" /><span class="flex-1 text-sm"><b>{{ a.title }}</b> — {{ a.city }}، {{ a.line }}</span></label>
        </fieldset>
        <fieldset class="mt-12">
          <legend class="flex w-full items-baseline gap-3 border-b border-rule pb-3 text-lg font-black"><span class="num text-xs font-normal text-mute">۰۳</span>ارسال</legend>
          <label v-for="s in shippingMethods" :key="s.id" class="m-opt"><input v-model="f.shippingId.value" type="radio" :value="s.id" class="sr-only"><span class="m-dot" :class="f.shippingId.value === s.id && 'on'" /><span class="flex-1 text-sm"><b>{{ s.title }}</b> <span class="text-mute">· {{ s.desc }}</span></span><span class="num text-sm">{{ s.price && f.cart.freeShippingLeft.value ? fa(s.price) : 'رایگان' }}</span></label>
        </fieldset>
        <fieldset class="mt-12">
          <legend class="flex w-full items-baseline gap-3 border-b border-rule pb-3 text-lg font-black"><span class="num text-xs font-normal text-mute">۰۴</span>پرداخت</legend>
          <label v-for="m in paymentMethods" :key="m.id" class="m-opt"><input v-model="f.paymentId.value" type="radio" :value="m.id" class="sr-only"><span class="m-dot" :class="f.paymentId.value === m.id && 'on'" /><span class="flex-1 text-sm"><b>{{ m.title }}</b> <span class="text-mute">· {{ m.desc }}</span></span></label>
        </fieldset>
        <button class="m-btn m-btn-accent mt-12 h-14 w-full text-base" :disabled="f.placing.value">{{ f.placing.value ? 'در حال ثبت…' : `پرداخت ${toman(f.total.value)}` }}</button>
        <p class="label mt-3 text-center">نسخه نمایشی؛ پرداخت واقعی انجام نمی‌شود.</p>
      </form>
      <aside class="bg-sub py-10 lg:col-span-5 lg:block lg:bg-transparent lg:pr-12" :class="showSum ? 'block' : 'hidden'">
        <div class="lg:sticky lg:top-10">
          <p class="label mb-4">خلاصه سفارش</p>
          <ul class="ruled border-y border-soft">
            <li v-for="l in f.cart.items.value" :key="l.productId + (l.color ?? '')" class="flex items-center gap-4 py-4 text-sm"><img :src="l.product.image" alt="" class="aspect-[4/5] w-14 object-cover"><span class="flex-1">{{ l.product.en }} <span class="num text-mute">× {{ fa(l.qty) }}</span></span><span class="num">{{ fa(l.product.price * l.qty) }}</span></li>
          </ul>
          <dl class="mt-4 space-y-2 text-sm">
            <div class="flex justify-between"><dt class="text-mute">کالاها</dt><dd class="num">{{ fa(f.cart.subtotal.value) }}</dd></div>
            <div v-if="f.cart.couponDiscount.value" class="flex justify-between text-accent"><dt>تخفیف</dt><dd class="num">−{{ fa(f.cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between"><dt class="text-mute">ارسال</dt><dd class="num">{{ f.shippingCost.value ? fa(f.shippingCost.value) : 'رایگان' }}</dd></div>
            <div class="flex justify-between border-t border-rule pt-4 text-xl font-black"><dt>مجموع</dt><dd class="num">{{ toman(f.total.value) }}</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  </div>
</template>
