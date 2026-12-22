<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Check, Lock, Pencil } from 'lucide-vue-next'
import { DynIcon, addresses, fa, paymentMethods, shippingMethods, toman, useAuth, useCart, useHead } from '@templates/storefront'
import ZLogo from '@/components/ZLogo.vue'

const router = useRouter()
useHead({ title: 'پرداخت | زیگ' })
const cart = useCart()
const auth = useAuth()

const open = ref(1)
const done = reactive({ 1: false, 2: false, 3: false } as Record<number, boolean>)
const contact = reactive({ name: '', phone: '', email: '' })
const addressId = ref(addresses[0]!.id)
const shipId = ref('standard')
const payId = ref('online')
const placing = ref(false)
onMounted(() => {
  if (!cart.items.value.length) router.push('/cart')
  contact.name = auth.user.value?.name ?? ''
  contact.phone = auth.user.value?.phone ?? ''
})
const ship = computed(() => shippingMethods.find((s) => s.id === shipId.value)!)
const shipCost = computed(() => (cart.freeShippingLeft.value ? ship.value.price : 0))
const total = computed(() => cart.subtotal.value - cart.couponDiscount.value + shipCost.value)
function next(n: number) {
  done[n] = true
  open.value = n + 1
}
async function place() {
  placing.value = true
  await new Promise((r) => setTimeout(r, 900))
  const id = `ZG-${Math.floor(20000 + Math.random() * 9000)}`
  const amount = total.value
  cart.clear()
  router.push({ path: '/checkout/success', query: { id, amount } })
}
</script>

<template>
  <div class="min-h-dvh lg:grid lg:grid-cols-[1fr_minmax(380px,40%)]">
    <div class="px-4 py-6 md:px-12 lg:py-10">
      <div class="mx-auto max-w-xl">
        <div class="flex items-center justify-between">
          <ZLogo />
          <RouterLink to="/cart" class="text-sm font-bold text-muted underline underline-offset-4">بازگشت به سبد</RouterLink>
        </div>
        <h1 class="mt-10 text-4xl font-black tracking-tight">تسویه حساب</h1>

        <div class="mt-8 space-y-3">
          <!-- 1 contact -->
          <section class="z-panel border border-line">
            <button class="flex w-full items-center gap-4 p-5 text-right" @click="open = 1">
              <span class="grid size-8 place-items-center rounded-full text-sm font-black" :class="done[1] ? 'bg-lime text-[#121212]' : 'bg-ink text-page'"><Check v-if="done[1]" class="size-4" stroke-width="3" /><template v-else>۱</template></span>
              <span class="flex-1 font-black">اطلاعات تماس</span>
              <span v-if="done[1] && open !== 1" class="flex items-center gap-1 text-xs text-muted">{{ contact.name }} <Pencil class="size-3" /></span>
            </button>
            <form v-if="open === 1" class="grid gap-4 px-5 pb-5" @submit.prevent="next(1)">
              <div><label class="z-label" for="cn">نام و نام خانوادگی</label><input id="cn" v-model="contact.name" required class="z-input" autocomplete="name"></div>
              <div class="grid grid-cols-2 gap-3">
                <div><label class="z-label" for="cp">موبایل</label><input id="cp" v-model="contact.phone" required class="z-input" dir="ltr" inputmode="tel" autocomplete="tel"></div>
                <div><label class="z-label" for="ce">ایمیل (اختیاری)</label><input id="ce" v-model="contact.email" type="email" class="z-input" dir="ltr" autocomplete="email"></div>
              </div>
              <button class="z-btn z-btn-ink">ادامه</button>
            </form>
          </section>

          <!-- 2 shipping -->
          <section class="z-panel border border-line" :class="!done[1] && open !== 2 && 'opacity-50'">
            <button class="flex w-full items-center gap-4 p-5 text-right" :disabled="!done[1]" @click="open = 2">
              <span class="grid size-8 place-items-center rounded-full text-sm font-black" :class="done[2] ? 'bg-lime text-[#121212]' : 'bg-soft'"><Check v-if="done[2]" class="size-4" stroke-width="3" /><template v-else>۲</template></span>
              <span class="flex-1 font-black">آدرس و ارسال</span>
              <span v-if="done[2] && open !== 2" class="text-xs text-muted">{{ ship.title }}</span>
            </button>
            <div v-if="open === 2" class="space-y-5 px-5 pb-5">
              <div class="space-y-2">
                <label v-for="a in addresses" :key="a.id" class="flex cursor-pointer gap-3 rounded-2xl border-[1.5px] p-4 transition" :class="addressId === a.id ? 'border-ink' : 'border-line'">
                  <input v-model="addressId" type="radio" :value="a.id" class="mt-1 accent-[#121212]">
                  <span><b class="text-sm">{{ a.title }}</b><span class="block text-xs leading-6 text-muted">{{ a.city }}، {{ a.line }}</span></span>
                </label>
              </div>
              <div class="grid gap-2 sm:grid-cols-3">
                <label v-for="s in shippingMethods" :key="s.id" class="cursor-pointer rounded-2xl border-[1.5px] p-4 transition" :class="shipId === s.id ? 'border-ink bg-ink text-page' : 'border-line'">
                  <input v-model="shipId" type="radio" :value="s.id" class="sr-only">
                  <DynIcon :name="s.icon" class="size-5" />
                  <p class="mt-3 text-sm font-black">{{ s.title }}</p>
                  <p class="text-[11px] opacity-60">{{ s.desc }}</p>
                  <p class="mt-2 text-xs font-bold">{{ s.price ? toman(s.price) : 'رایگان' }}</p>
                </label>
              </div>
              <button class="z-btn z-btn-ink w-full" @click="next(2)">ادامه</button>
            </div>
          </section>

          <!-- 3 payment -->
          <section class="z-panel border border-line" :class="!done[2] && open !== 3 && 'opacity-50'">
            <button class="flex w-full items-center gap-4 p-5 text-right" :disabled="!done[2]" @click="open = 3">
              <span class="grid size-8 place-items-center rounded-full bg-soft text-sm font-black">۳</span>
              <span class="flex-1 font-black">پرداخت</span>
            </button>
            <div v-if="open === 3" class="space-y-2 px-5 pb-5">
              <label v-for="m in paymentMethods" :key="m.id" class="flex cursor-pointer items-center gap-4 rounded-2xl border-[1.5px] p-4 transition" :class="payId === m.id ? 'border-ink' : 'border-line'">
                <input v-model="payId" type="radio" :value="m.id" class="accent-[#121212]">
                <DynIcon :name="m.icon" class="size-5" />
                <span class="flex-1"><b class="text-sm">{{ m.title }}</b><span class="block text-xs text-muted">{{ m.desc }}</span></span>
              </label>
              <button class="z-btn z-btn-lime mt-3 h-14 w-full text-base" :disabled="placing" @click="place">
                <Lock class="size-4" /> {{ placing ? 'در حال پردازش…' : `پرداخت ${toman(total)}` }}
              </button>
              <p class="pt-2 text-center text-[11px] text-muted">نسخه نمایشی — هیچ پرداخت واقعی انجام نمی‌شود.</p>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- summary -->
    <aside class="border-t border-line bg-soft px-4 py-8 md:px-12 lg:border-r lg:border-t-0 lg:py-10">
      <div class="mx-auto max-w-md lg:sticky lg:top-10">
        <p class="eyebrow">سفارش شما</p>
        <ul class="mt-5 space-y-4">
          <li v-for="l in cart.items.value" :key="l.productId" class="flex items-center gap-4">
            <span class="relative"><img :src="l.product.image" alt="" class="size-16 rounded-2xl object-cover"><span class="absolute -left-2 -top-2 grid size-6 place-items-center rounded-full bg-ink text-[11px] font-black text-page">{{ fa(l.qty) }}</span></span>
            <span class="line-clamp-2 flex-1 text-sm font-bold">{{ l.product.title }}</span>
            <span class="text-sm font-black">{{ fa(l.product.price * l.qty) }}</span>
          </li>
        </ul>
        <dl class="mt-6 space-y-3 border-t border-line pt-6 text-sm font-semibold">
          <div class="flex justify-between"><dt class="text-muted">جمع</dt><dd>{{ toman(cart.subtotal.value) }}</dd></div>
          <div v-if="cart.couponDiscount.value" class="flex justify-between"><dt class="text-muted">کد تخفیف</dt><dd>−{{ toman(cart.couponDiscount.value) }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted">ارسال ({{ ship.title }})</dt><dd>{{ shipCost ? toman(shipCost) : 'رایگان' }}</dd></div>
          <div class="flex items-end justify-between border-t border-line pt-4"><dt class="font-black">مبلغ نهایی</dt><dd class="text-2xl font-black">{{ toman(total) }}</dd></div>
        </dl>
      </div>
    </aside>
  </div>
</template>
