<script setup lang="ts">
import { ref } from 'vue'
import { Trash2, ArrowLeft } from 'lucide-vue-next'
import { byTag, fa, toman, useCart, useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'
import VEmpty from '@/components/VEmpty.vue'
import VQty from '@/components/VQty.vue'
import VRail from '@/components/VRail.vue'

useHead({ title: 'سبد خرید | ولت' })
const cart = useCart()
const code = ref('')
const msg = ref<{ ok: boolean; t: string } | null>(null)
function apply() {
  const ok = cart.applyCoupon(code.value)
  msg.value = ok ? { ok, t: 'COUPON APPLIED: -10%' } : { ok, t: 'INVALID CODE' }
}
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'cart' }]" />
    <h1 class="mb-6 text-3xl font-black">سبد خرید <span class="mono text-base text-dim">[{{ cart.count.value }}]</span></h1>
    <VEmpty v-if="!cart.items.value.length" code="[ ]" title="سبد خرید خالی است" text="کالاهای مورد نظرت را اضافه کن."><RouterLink to="/shop" class="v-btn v-btn-volt">رفتن به فروشگاه</RouterLink></VEmpty>
    <div v-else class="grid gap-4 lg:grid-cols-12">
      <div class="panel min-w-0 overflow-hidden lg:col-span-8">
        <div class="mono hidden grid-cols-[1fr_120px_140px_40px] gap-4 border-b border-edge bg-panel-2 px-4 py-2.5 text-[10px] text-dim md:grid"><span>ITEM</span><span>QTY</span><span class="text-left">TOTAL</span><span /></div>
        <ul class="rows">
          <li v-for="l in cart.items.value" :key="l.productId + (l.color ?? '')" class="grid grid-cols-[72px_1fr] items-center gap-4 p-4 md:grid-cols-[72px_1fr_120px_140px_40px]">
            <img :src="l.product.image" alt="" class="size-[72px] rounded-lg border border-edge object-cover">
            <div class="min-w-0">
              <RouterLink :to="`/product/${l.product.slug}`" class="line-clamp-2 text-sm font-bold leading-6 hover:text-volt">{{ l.product.title }}</RouterLink>
              <p class="mono mt-1 text-[11px] text-dim">{{ fa(l.product.price) }} × {{ l.qty }}<span v-if="l.color"> · {{ l.color }}</span></p>
              <div class="mt-2 flex items-center justify-between md:hidden"><VQty :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" /><b class="mono">{{ fa(l.product.price * l.qty) }}</b></div>
            </div>
            <VQty class="hidden md:inline-flex" :model-value="l.qty" :max="l.product.stock" @update:model-value="(v) => cart.setQty(l.productId, v, l.color)" />
            <p class="mono hidden text-left font-extrabold md:block">{{ fa(l.product.price * l.qty) }}</p>
            <button class="hidden text-dim hover:text-hot md:block" aria-label="حذف" @click="cart.remove(l.productId, l.color)"><Trash2 class="size-4" /></button>
          </li>
        </ul>
      </div>
      <aside class="lg:col-span-4">
        <div class="panel space-y-4 p-5 lg:sticky lg:top-36">
          <p class="kicker">// order.summary</p>
          <form class="flex gap-2" @submit.prevent="apply"><input v-model="code" class="v-input mono h-10 uppercase" placeholder="COUPON" aria-label="کد تخفیف" dir="ltr" :disabled="!!cart.coupon.value"><button class="v-btn v-btn-line h-10" :disabled="!!cart.coupon.value">APPLY</button></form>
          <p v-if="msg" class="mono text-[11px]" :class="msg.ok ? 'text-ok' : 'text-hot'">&gt; {{ msg.t }}</p>
          <dl class="mono space-y-2 text-sm">
            <div class="flex justify-between"><dt class="font-sans text-dim">قیمت کالاها</dt><dd>{{ fa(cart.listTotal.value) }}</dd></div>
            <div v-if="cart.savings.value" class="flex justify-between text-hot"><dt class="font-sans">تخفیف کالاها</dt><dd>-{{ fa(cart.savings.value) }}</dd></div>
            <div v-if="cart.couponDiscount.value" class="flex justify-between text-ok"><dt class="font-sans">کوپن</dt><dd>-{{ fa(cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between"><dt class="font-sans text-dim">ارسال</dt><dd>{{ cart.freeShippingLeft.value ? 'محاسبه در مرحله بعد' : 'FREE' }}</dd></div>
            <div class="flex justify-between border-t border-edge pt-3 text-lg font-extrabold"><dt class="font-sans">جمع</dt><dd>{{ toman(cart.subtotal.value - cart.couponDiscount.value) }}</dd></div>
          </dl>
          <RouterLink to="/checkout" class="v-btn v-btn-volt h-12 w-full">ادامه فرایند خرید <ArrowLeft class="size-4" /></RouterLink>
        </div>
      </aside>
    </div>
    <div class="mt-16"><VRail :products="byTag('popular')" title="پیشنهاد برای تکمیل خرید" code="upsell" /></div>
  </div>
</template>
