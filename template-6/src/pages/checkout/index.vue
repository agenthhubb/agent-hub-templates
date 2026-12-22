<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { MapPin, Plus, Pencil, Check, Clock, Lock, ChevronRight } from 'lucide-vue-next'
import { DynIcon, addresses, fa, paymentMethods, shippingMethods, toman, useCart, useHead, useToast } from '@templates/storefront'
import BottomSheet from '@/components/BottomSheet.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import CheckoutSteps from '@/components/CheckoutSteps.vue'

const router = useRouter()
useHead({ title: 'تکمیل خرید | تکانو' })
const cart = useCart()

const step = ref<2 | 3>(2)
const addressId = ref(addresses.find((a) => a.default)!.id)
const shippingId = ref('standard')
const paymentId = ref('online')
const slots = ['امروز', 'فردا', 'پس‌فردا', 'شنبه']
const slot = ref(1)
const hour = ref('۹ تا ۱۲')
const note = ref('')
const addOpen = ref(false)

const shipping = computed(() => shippingMethods.find((s) => s.id === shippingId.value)!)
const shippingCost = computed(() => (cart.freeShippingLeft.value ? shipping.value.price : 0))
const total = computed(() => cart.subtotal.value - cart.couponDiscount.value + shippingCost.value)
const placing = ref(false)

onMounted(() => {
  if (!cart.items.value.length) router.push('/cart')
})

function toPayment() {
  step.value = 3
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
async function placeOrder() {
  placing.value = true
  await new Promise((r) => setTimeout(r, 900))
  const id = `TK-${Math.floor(140600 + Math.random() * 300)}`
  const amount = total.value
  cart.clear()
  router.push({ path: '/checkout/success', query: { id, amount } })
}
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'سبد خرید', to: '/cart' }, { label: step === 2 ? 'اطلاعات ارسال' : 'پرداخت' }]" />
    <div class="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div class="space-y-4">
        <CheckoutSteps :step="step" />

        <template v-if="step === 2">
          <section class="card p-5">
            <div class="mb-4 flex items-center justify-between">
              <h2 class="flex items-center gap-2 font-extrabold"><MapPin class="size-5 text-brand-500" /> آدرس تحویل</h2>
              <button class="btn btn-soft h-9 px-3 text-xs" @click="addOpen = true"><Plus class="size-4" /> آدرس جدید</button>
            </div>
            <div class="grid gap-3 md:grid-cols-2">
              <label v-for="a in addresses" :key="a.id" class="relative cursor-pointer rounded-2xl border-2 p-4 transition" :class="addressId === a.id ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/5' : 'border-line'">
                <input v-model="addressId" type="radio" :value="a.id" class="sr-only">
                <div class="flex items-center justify-between">
                  <p class="text-sm font-bold">{{ a.title }}</p>
                  <span class="grid size-5 place-items-center rounded-full border-2" :class="addressId === a.id ? 'border-brand-500 bg-brand-500 text-white' : 'border-line'"><Check v-if="addressId === a.id" class="size-3" stroke-width="3" /></span>
                </div>
                <p class="mt-2 text-xs leading-6 text-muted">{{ a.city }}، {{ a.line }}</p>
                <p class="mt-1 text-xs text-muted">{{ a.receiver }} · {{ a.phone }}</p>
                <button type="button" class="mt-2 flex items-center gap-1 text-xs font-semibold text-brand-600"><Pencil class="size-3.5" /> ویرایش</button>
              </label>
            </div>
          </section>

          <section class="card p-5">
            <h2 class="mb-4 font-extrabold">شیوه ارسال</h2>
            <div class="grid gap-3 md:grid-cols-3">
              <label v-for="s in shippingMethods" :key="s.id" class="cursor-pointer rounded-2xl border-2 p-4 transition" :class="shippingId === s.id ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/5' : 'border-line'">
                <input v-model="shippingId" type="radio" :value="s.id" class="sr-only">
                <DynIcon :name="s.icon" class="size-6 text-brand-500" />
                <p class="mt-2 text-sm font-bold">{{ s.title }}</p>
                <p class="text-xs text-muted">{{ s.desc }}</p>
                <p class="mt-2 text-xs font-bold">{{ s.price ? toman(s.price) : 'رایگان' }}</p>
              </label>
            </div>
          </section>

          <section v-if="shippingId !== 'pickup'" class="card p-5">
            <h2 class="mb-4 flex items-center gap-2 font-extrabold"><Clock class="size-5 text-brand-500" /> زمان تحویل</h2>
            <div class="no-scrollbar flex gap-2 overflow-x-auto">
              <button v-for="(d, i) in slots" :key="d" class="min-w-24 rounded-2xl border-2 px-4 py-3 text-sm" :class="slot === i ? 'border-brand-500 font-bold text-brand-600' : 'border-line'" @click="slot = i">{{ d }}</button>
            </div>
            <div class="mt-3 flex flex-wrap gap-2">
              <button v-for="h in ['۹ تا ۱۲', '۱۲ تا ۱۵', '۱۵ تا ۱۸', '۱۸ تا ۲۱']" :key="h" class="chip" :class="hour === h && 'chip-active'" @click="hour = h">ساعت {{ h }}</button>
            </div>
          </section>

          <section class="card p-5">
            <label class="label" for="note">توضیحات سفارش (اختیاری)</label>
            <textarea id="note" v-model="note" rows="3" class="input" placeholder="مثلاً: قبل از ارسال تماس بگیرید" />
          </section>
        </template>

        <template v-else>
          <section class="card p-5">
            <h2 class="mb-4 font-extrabold">روش پرداخت</h2>
            <div class="space-y-3">
              <label v-for="m in paymentMethods" :key="m.id" class="flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition" :class="paymentId === m.id ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/5' : 'border-line'">
                <input v-model="paymentId" type="radio" :value="m.id" class="sr-only">
                <span class="grid size-11 place-items-center rounded-xl bg-page"><DynIcon :name="m.icon" class="size-5 text-brand-500" /></span>
                <div class="flex-1"><p class="text-sm font-bold">{{ m.title }}</p><p class="text-xs text-muted">{{ m.desc }}</p></div>
                <span class="grid size-5 place-items-center rounded-full border-2" :class="paymentId === m.id ? 'border-brand-500 bg-brand-500 text-white' : 'border-line'"><Check v-if="paymentId === m.id" class="size-3" stroke-width="3" /></span>
              </label>
            </div>
          </section>
          <section class="card p-5">
            <h2 class="mb-3 font-extrabold">مرور سفارش</h2>
            <div class="no-scrollbar flex gap-3 overflow-x-auto">
              <div v-for="l in cart.items.value" :key="l.productId" class="relative shrink-0">
                <img :src="l.product.image" :alt="l.product.title" class="size-20 rounded-2xl bg-page object-cover">
                <span class="absolute -left-1 -top-1 grid size-6 place-items-center rounded-full bg-ink text-[11px] font-bold text-page">{{ fa(l.qty) }}</span>
              </div>
            </div>
            <p class="mt-4 text-xs leading-6 text-muted">ارسال به: {{ addresses.find((a) => a.id === addressId)?.line }} · {{ shipping.title }}<template v-if="shippingId !== 'pickup'"> · {{ slots[slot] }} ساعت {{ hour }}</template></p>
          </section>
        </template>
      </div>

      <aside>
        <div class="card space-y-3 p-5 lg:sticky lg:top-32">
          <p class="font-extrabold">خلاصه سفارش</p>
          <dl class="space-y-3 text-sm">
            <div class="flex justify-between"><dt class="text-muted">قیمت کالاها</dt><dd>{{ toman(cart.listTotal.value) }}</dd></div>
            <div v-if="cart.savings.value + cart.couponDiscount.value" class="flex justify-between text-brand-600"><dt>تخفیف‌ها</dt><dd>{{ toman(cart.savings.value + cart.couponDiscount.value) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">هزینه ارسال</dt><dd>{{ shippingCost ? toman(shippingCost) : 'رایگان' }}</dd></div>
            <div class="flex justify-between border-t border-line pt-3 text-base font-black"><dt>مبلغ قابل پرداخت</dt><dd>{{ toman(total) }}</dd></div>
          </dl>
          <button v-if="step === 2" class="btn btn-primary h-12 w-full" @click="toPayment">ادامه به پرداخت</button>
          <template v-else>
            <button class="btn btn-primary h-12 w-full" :disabled="placing" @click="placeOrder">
              <Lock class="size-4" /> {{ placing ? 'در حال انتقال به درگاه…' : 'پرداخت و ثبت سفارش' }}
            </button>
            <button class="btn btn-ghost w-full" @click="step = 2"><ChevronRight class="size-4" /> بازگشت به اطلاعات ارسال</button>
          </template>
          <p class="text-center text-[11px] leading-5 text-muted">ثبت سفارش به معنی پذیرش قوانین و مقررات فروشگاه است. (نمونه — پرداخت واقعی انجام نمی‌شود)</p>
        </div>
      </aside>
    </div>

    <BottomSheet v-model="addOpen" title="افزودن آدرس جدید">
      <form class="grid gap-3" @submit.prevent="addOpen = false; useToast().push('آدرس ذخیره شد', 'success')">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="label">استان</label><select class="input"><option>تهران</option><option>اصفهان</option><option>فارس</option></select></div>
          <div><label class="label">شهر</label><input class="input" placeholder="شهر"></div>
        </div>
        <div><label class="label">نشانی کامل</label><textarea rows="2" class="input" required placeholder="خیابان، کوچه، پلاک، واحد" /></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="label">کد پستی</label><input class="input" dir="ltr" inputmode="numeric"></div>
          <div><label class="label">شماره تماس گیرنده</label><input class="input" dir="ltr" inputmode="tel"></div>
        </div>
        <button class="btn btn-primary mt-2">ذخیره آدرس</button>
      </form>
    </BottomSheet>
  </div>
</template>
