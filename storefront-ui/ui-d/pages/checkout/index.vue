<script setup lang="ts">
import { Check, Loader2, Lock, ArrowRight, ArrowLeft } from 'lucide-vue-next'
definePageMeta({ layout: 'blank' })
useHead({ title: 'پرداخت | ولت' })
const f = useCheckoutFlow('VT')
const step = ref(0)
const steps = ['آدرس', 'ارسال', 'پرداخت', 'بازبینی']
const next = () => (step.value = Math.min(3, step.value + 1))
</script>

<template>
  <div class="min-h-dvh">
    <header class="border-b border-edge bg-panel">
      <div class="shell flex h-16 items-center justify-between"><VLogo /><p class="mono flex items-center gap-1.5 text-[11px] text-ok"><Lock class="size-3.5" />SECURE CHECKOUT</p></div>
    </header>
    <div class="shell py-8">
      <ClientOnly>
        <ol class="mb-8 grid grid-cols-4 gap-2">
          <li v-for="(s, i) in steps" :key="s">
            <button class="w-full text-right disabled:cursor-not-allowed" :disabled="i > step" @click="step = i">
              <span class="block h-1 rounded-full transition" :class="i <= step ? 'bg-volt shadow-[0_0_10px] shadow-volt' : 'bg-edge'" />
              <span class="mono mt-2 flex items-center gap-1.5 text-[11px]" :class="i <= step ? 'text-volt' : 'text-dim'"><Check v-if="i < step" class="size-3" />0{{ i + 1 }} <span class="font-sans text-xs font-bold">{{ s }}</span></span>
            </button>
          </li>
        </ol>
        <div class="grid gap-5 lg:grid-cols-12">
          <section class="panel p-6 lg:col-span-8">
            <div v-if="step === 0" class="space-y-3">
              <p class="kicker">// step_01.address</p>
              <label v-for="a in addresses" :key="a.id" class="flex cursor-pointer gap-4 rounded-lg border p-4 transition" :class="f.addressId.value === a.id ? 'border-volt bg-volt/5' : 'border-edge'">
                <input v-model="f.addressId.value" type="radio" :value="a.id" class="mt-1 accent-[#3d7bff]">
                <span><b class="text-sm">{{ a.title }}</b> <span class="mono text-[11px] text-dim">{{ a.postal }}</span><span class="mt-1 block text-sm text-dim">{{ a.city }}، {{ a.line }}</span><span class="mt-1 block text-xs text-dim">{{ a.receiver }} — {{ a.phone }}</span></span>
              </label>
            </div>
            <div v-else-if="step === 1" class="space-y-3">
              <p class="kicker">// step_02.shipping</p>
              <label v-for="s in shippingMethods" :key="s.id" class="flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition" :class="f.shippingId.value === s.id ? 'border-volt bg-volt/5' : 'border-edge'">
                <input v-model="f.shippingId.value" type="radio" :value="s.id" class="accent-[#3d7bff]">
                <DynIcon :name="s.icon" class="size-5 text-volt" />
                <span class="flex-1"><b class="block text-sm">{{ s.title }}</b><span class="text-xs text-dim">{{ s.desc }}</span></span>
                <span class="mono text-sm font-bold">{{ s.price && f.cart.freeShippingLeft.value ? fa(s.price) : 'FREE' }}</span>
              </label>
            </div>
            <div v-else-if="step === 2" class="space-y-3">
              <p class="kicker">// step_03.payment</p>
              <label v-for="m in paymentMethods" :key="m.id" class="flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition" :class="f.paymentId.value === m.id ? 'border-volt bg-volt/5' : 'border-edge'">
                <input v-model="f.paymentId.value" type="radio" :value="m.id" class="accent-[#3d7bff]">
                <DynIcon :name="m.icon" class="size-5 text-volt" />
                <span><b class="block text-sm">{{ m.title }}</b><span class="text-xs text-dim">{{ m.desc }}</span></span>
              </label>
            </div>
            <div v-else class="space-y-4">
              <p class="kicker">// step_04.review</p>
              <dl class="rows rounded-lg border border-edge text-sm">
                <div class="flex justify-between gap-4 p-4"><dt class="text-dim">آدرس</dt><dd class="text-left">{{ f.address.value.city }}، {{ f.address.value.line }}</dd></div>
                <div class="flex justify-between p-4"><dt class="text-dim">ارسال</dt><dd>{{ f.shipping.value.title }}</dd></div>
                <div class="flex justify-between p-4"><dt class="text-dim">پرداخت</dt><dd>{{ f.payment.value.title }}</dd></div>
              </dl>
              <ul class="rows rounded-lg border border-edge">
                <li v-for="l in f.cart.items.value" :key="l.productId + (l.color ?? '')" class="flex items-center gap-3 p-3"><img :src="l.product.image" alt="" class="size-12 rounded-md object-cover"><span class="flex-1 text-sm">{{ l.product.title }}</span><span class="mono text-xs text-dim">×{{ l.qty }}</span></li>
              </ul>
            </div>
            <div class="mt-6 flex justify-between border-t border-edge pt-5">
              <button v-if="step" class="v-btn v-btn-line" @click="step--"><ArrowRight class="size-4" />قبلی</button>
              <NuxtLink v-else to="/cart" class="v-btn v-btn-line"><ArrowRight class="size-4" />سبد</NuxtLink>
              <button v-if="step < 3" class="v-btn v-btn-volt" @click="next">مرحله بعد<ArrowLeft class="size-4" /></button>
              <button v-else class="v-btn v-btn-volt" :disabled="f.placing.value" @click="f.place()"><Loader2 v-if="f.placing.value" class="size-4 animate-spin" /><Lock v-else class="size-4" />{{ f.placing.value ? 'PROCESSING…' : 'ثبت و پرداخت' }}</button>
            </div>
          </section>
          <aside class="lg:col-span-4">
            <div class="panel p-5 lg:sticky lg:top-6">
              <p class="kicker mb-4">// invoice</p>
              <dl class="mono space-y-2.5 text-sm">
                <div class="flex justify-between"><dt class="font-sans text-dim">کالاها ({{ f.cart.count.value }})</dt><dd>{{ fa(f.cart.subtotal.value) }}</dd></div>
                <div v-if="f.cart.couponDiscount.value" class="flex justify-between text-ok"><dt class="font-sans">کوپن</dt><dd>-{{ fa(f.cart.couponDiscount.value) }}</dd></div>
                <div class="flex justify-between"><dt class="font-sans text-dim">ارسال</dt><dd>{{ f.shippingCost.value ? fa(f.shippingCost.value) : 'FREE' }}</dd></div>
                <div class="flex justify-between border-t border-edge pt-3 text-xl font-extrabold"><dt class="font-sans">مبلغ نهایی</dt><dd class="text-volt">{{ fa(f.total.value) }}</dd></div>
              </dl>
              <p class="mono mt-4 text-[10px] text-dim">DEMO MODE — NO REAL PAYMENT</p>
            </div>
          </aside>
        </div>
      </ClientOnly>
    </div>
  </div>
</template>
