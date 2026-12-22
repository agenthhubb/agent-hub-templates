<script setup lang="ts">
import { ref } from 'vue'
import { MapPin, Check, Plus, Lock, ChevronRight } from 'lucide-vue-next'
import { DynIcon, addresses, fa, paymentMethods, shippingMethods, toman, useCheckoutFlow, useHead, useToast } from '@templates/storefront'
import Logo from '@/components/Logo.vue'
import Modal from '@/components/Modal.vue'

useHead({ title: 'تسویه حساب | نوبار' })
const { cart, addressId, shippingId, paymentId, address, shippingCost, total, placing, place } = useCheckoutFlow('NB')
const step = ref<1 | 2>(1)
const addrOpen = ref(false)
const steps = ['سبد خرید', 'آدرس و ارسال', 'پرداخت']
</script>

<template>
  <div class="min-h-dvh bg-page">
    <header class="border-b border-line bg-surface"><div class="wrap flex h-16 items-center justify-between"><Logo /><span class="flex items-center gap-1.5 text-xs text-muted"><Lock class="size-3.5 text-primary" />پرداخت امن</span><RouterLink to="/cart" class="btn btn-ghost h-9 px-3 text-xs"><ChevronRight class="size-4" />بازگشت</RouterLink></div></header>
    <div class="wrap py-6">
      <ol class="mx-auto mb-8 flex max-w-xl items-center">
        <li v-for="(s, i) in steps" :key="s" class="flex flex-1 items-center gap-2 last:flex-none">
          <span class="grid size-8 shrink-0 place-items-center rounded-full text-xs font-black" :class="i < step ? 'bg-primary text-white' : i === step ? 'bg-primary-soft text-primary ring-2 ring-primary' : 'bg-sunken text-muted'"><Check v-if="i < step" class="size-4" /><template v-else>{{ fa(i + 1) }}</template></span>
          <span class="text-xs font-bold" :class="i <= step ? '' : 'text-muted'">{{ s }}</span>
          <span v-if="i < steps.length - 1" class="mx-2 h-0.5 flex-1 rounded-full" :class="i < step ? 'bg-primary' : 'bg-line'" />
        </li>
      </ol>
      <div class="grid gap-5 lg:grid-cols-[1fr_360px]">
        <section class="min-w-0 space-y-4">
          <template v-if="step === 1">
            <div class="card p-5">
              <div class="mb-4 flex items-center justify-between"><h2 class="font-black">آدرس تحویل سفارش</h2><button class="btn btn-soft h-9 px-3 text-xs" @click="addrOpen = true"><Plus class="size-4" />آدرس جدید</button></div>
              <div class="grid gap-3 md:grid-cols-2">
                <label v-for="a in addresses" :key="a.id" class="relative flex cursor-pointer gap-3 rounded-2xl border-2 p-4 transition" :class="addressId === a.id ? 'border-primary bg-primary-soft/40' : 'border-line'">
                  <input v-model="addressId" type="radio" :value="a.id" class="sr-only" name="addr">
                  <MapPin class="mt-0.5 size-5 shrink-0" :class="addressId === a.id ? 'text-primary' : 'text-muted'" />
                  <div class="min-w-0 text-sm"><p class="font-black">{{ a.title }}</p><p class="mt-1 leading-6 text-muted">{{ a.city }}، {{ a.line }}</p><p class="mt-1 text-xs text-muted">{{ a.receiver }} · {{ a.phone }}</p></div>
                </label>
              </div>
            </div>
            <div class="card p-5">
              <h2 class="mb-4 font-black">روش ارسال</h2>
              <div class="grid gap-3 md:grid-cols-3">
                <label v-for="s in shippingMethods" :key="s.id" class="flex cursor-pointer flex-col gap-2 rounded-2xl border-2 p-4 transition" :class="shippingId === s.id ? 'border-primary bg-primary-soft/40' : 'border-line'">
                  <input v-model="shippingId" type="radio" :value="s.id" class="sr-only" name="ship">
                  <DynIcon :name="s.icon" class="size-6" :class="shippingId === s.id ? 'text-primary' : 'text-muted'" />
                  <p class="text-sm font-black">{{ s.title }}</p><p class="text-xs text-muted">{{ s.desc }}</p>
                  <p class="mt-auto text-xs font-bold">{{ s.price ? toman(s.price) : 'رایگان' }}</p>
                </label>
              </div>
            </div>
            <div class="card p-5">
              <h2 class="mb-4 font-black">مرسوله شما <span class="text-sm font-medium text-muted">({{ fa(cart.count.value) }} کالا)</span></h2>
              <div class="no-scrollbar flex gap-3 overflow-x-auto"><div v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="relative shrink-0"><img :src="l.product.image" :alt="l.product.title" class="size-20 rounded-xl object-cover"><span v-if="l.qty > 1" class="absolute bottom-1 left-1 rounded-md bg-ink px-1.5 text-[10px] font-bold text-surface">×{{ fa(l.qty) }}</span></div></div>
            </div>
          </template>
          <template v-else>
            <div class="card p-5">
              <h2 class="mb-4 font-black">روش پرداخت</h2>
              <div class="space-y-3">
                <label v-for="m in paymentMethods" :key="m.id" class="flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition" :class="paymentId === m.id ? 'border-primary bg-primary-soft/40' : 'border-line'">
                  <input v-model="paymentId" type="radio" :value="m.id" class="sr-only" name="pay">
                  <span class="grid size-11 place-items-center rounded-xl" :class="paymentId === m.id ? 'bg-primary text-white' : 'bg-sunken text-muted'"><DynIcon :name="m.icon" class="size-5" /></span>
                  <div class="flex-1"><p class="text-sm font-black">{{ m.title }}</p><p class="text-xs text-muted">{{ m.desc }}</p></div>
                  <span class="grid size-5 place-items-center rounded-full border-2" :class="paymentId === m.id ? 'border-primary bg-primary' : 'border-line'"><span v-if="paymentId === m.id" class="size-2 rounded-full bg-white" /></span>
                </label>
              </div>
            </div>
            <div class="card flex items-start gap-3 p-5 text-sm"><MapPin class="mt-0.5 size-5 text-primary" /><div><p class="font-black">ارسال به {{ address.title }}</p><p class="mt-1 text-muted">{{ address.city }}، {{ address.line }}</p></div><button class="ms-auto text-xs font-bold text-primary" @click="step = 1">تغییر</button></div>
          </template>
        </section>
        <aside>
          <div class="card space-y-3 p-5 lg:sticky lg:top-6">
            <div class="flex justify-between text-sm"><span class="text-muted">قیمت کالاها</span><span>{{ toman(cart.listTotal.value) }}</span></div>
            <div v-if="cart.savings.value" class="flex justify-between text-sm text-hot"><span>تخفیف کالاها</span><span>{{ toman(cart.savings.value) }}</span></div>
            <div v-if="cart.couponDiscount.value" class="flex justify-between text-sm text-primary"><span>کد تخفیف</span><span>−{{ toman(cart.couponDiscount.value) }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-muted">هزینه ارسال</span><span>{{ shippingCost ? toman(shippingCost) : 'رایگان' }}</span></div>
            <div class="flex justify-between border-t border-line pt-3 font-black"><span>مبلغ قابل پرداخت</span><span class="text-primary">{{ toman(total) }}</span></div>
            <button v-if="step === 1" class="btn btn-primary h-12 w-full" @click="step = 2">ادامه و انتخاب پرداخت</button>
            <button v-else class="btn btn-primary h-12 w-full" :disabled="placing" @click="place">{{ placing ? 'در حال انتقال به درگاه…' : 'پرداخت و ثبت سفارش' }}</button>
            <p class="text-center text-[11px] text-muted">ثبت سفارش یعنی پذیرش قوانین و مقررات نوبار.</p>
          </div>
        </aside>
      </div>
    </div>
    <Modal v-model="addrOpen" title="افزودن آدرس جدید">
      <form id="na" class="grid gap-4 md:grid-cols-2" @submit.prevent="addrOpen = false; useToast().push('آدرس ذخیره شد (نمونه)', 'success')">
        <div><label class="label" for="at">عنوان</label><input id="at" required class="input" placeholder="مثلاً خانه"></div>
        <div><label class="label" for="ac">شهر</label><input id="ac" required class="input"></div>
        <div class="md:col-span-2"><label class="label" for="al">نشانی کامل</label><textarea id="al" required rows="3" class="input" /></div>
        <div><label class="label" for="ap">کد پستی</label><input id="ap" class="input" inputmode="numeric"></div>
        <div><label class="label" for="am">موبایل گیرنده</label><input id="am" class="input" inputmode="tel"></div>
      </form>
      <template #footer><button form="na" class="btn btn-primary w-full">ذخیره آدرس</button></template>
    </Modal>
  </div>
</template>
