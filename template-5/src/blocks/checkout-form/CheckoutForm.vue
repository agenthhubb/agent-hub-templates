<script setup lang="ts">
import MixedText from '@/components/ui/MixedText.vue'
import { formatPrice, iranProvinces, isIranMobile, RichText, SmartLink, toFaDigits, toLatinDigits } from '@templates/core'
import { computed, nextTick, reactive, ref, watch } from 'vue'
import ChoiceCard from '@/components/form/ChoiceCard.vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import TailButton from '@/components/ui/TailButton.vue'
import { shippingFor, useCart, useShop } from '@/composables/useShop'
import type { CheckoutFormProps } from '.'

const props = defineProps<CheckoutFormProps>()
const shop = useShop()
const { lines, subtotal, discount, total, count } = useCart()

const form = reactive({ name: '', mobile: '', province: 'فارس', city: '', address: '', postal: '', note: '' })
const errors = reactive<Partial<Record<keyof typeof form, string>>>({})
const shippingId = ref(props.shippingMethods[0]?.id ?? '')
const paymentId = ref(props.paymentMethods[0]?.id ?? '')
const placed = ref<{ code: string; total: number } | null>(null)
const root = ref<HTMLElement | null>(null)

const method = computed(() => props.shippingMethods.find((m) => m.id === shippingId.value))
const needsAddress = computed(() => shippingId.value !== 'pickup')
const shipping = computed(() => shippingFor(total.value, method.value?.price ?? 0, props.freeShippingOver))
const payable = computed(() => total.value + shipping.value)
const codAllowed = computed(() => !!method.value?.cod)
const payments = computed(() => props.paymentMethods.filter((p) => p.id !== 'cod' || codAllowed.value))
watch(codAllowed, (ok) => {
  if (!ok && paymentId.value === 'cod') paymentId.value = payments.value[0]?.id ?? ''
})

function validate() {
  for (const key of Object.keys(errors) as Array<keyof typeof form>) delete errors[key]
  if (form.name.trim().length < 3) errors.name = 'نام و نام خانوادگی را کامل بنویسید.'
  if (!isIranMobile(form.mobile)) errors.mobile = 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  if (needsAddress.value) {
    if (!form.city.trim()) errors.city = 'شهر را وارد کنید.'
    if (form.address.trim().length < 10) errors.address = 'نشانی را دقیق‌تر بنویسید.'
    const postal = toLatinDigits(form.postal).replace(/\D/g, '')
    if (form.postal && postal.length !== 10) errors.postal = 'کد پستی ۱۰ رقم است.'
  }
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  // A real store sends the order to its API here and redirects to the payment gateway.
  placed.value = { code: String(Date.now()).slice(-7), total: payable.value }
  shop.clearCart()
  await nextTick()
  root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const invalid = (key: keyof typeof form) => (errors[key] ? 'true' : undefined)
const describedBy = (key: keyof typeof form) => (errors[key] ? `checkout-${key}-error` : undefined)
</script>

<template>
  <section ref="root" class="page-container scroll-mt-6">
    <div v-if="placed" class="mx-auto max-w-2xl rounded-panel bg-surface px-6 py-12 text-center shadow-card ring-1 ring-line/60 md:py-16" role="status">
      <span class="mx-auto grid size-20 place-items-center rounded-full bg-mint text-primary ring-8 ring-mint-line/50"><AppIcon name="check" :size="40" /></span>
      <p class="mt-6 text-[22px] font-black text-heading md:text-[26px]">{{ successTitle }}</p>
      <p class="mx-auto mt-3 max-w-md text-[14px] leading-[2] text-ink-muted">{{ successText }}</p>
      <dl class="mx-auto mt-7 grid max-w-sm gap-3 rounded-card bg-mist p-5 text-[14px]">
        <div class="flex justify-between"><dt class="text-ink-muted">شمارهٔ سفارش</dt><dd class="font-black" dir="ltr">{{ toFaDigits(placed.code) }}</dd></div>
        <div class="flex justify-between"><dt class="text-ink-muted">مبلغ</dt><dd class="font-black">{{ formatPrice(placed.total) }} تومان</dd></div>
      </dl>
      <TailButton class="mt-8" :label="successAction.label" :href="successAction.href" size="lg" />
    </div>

    <EmptyState v-else-if="!count" icon="cart" title="سفارشی برای ثبت نیست" :text="emptyText" :action="{ label: 'مشاهدهٔ سبد خرید', href: cartHref }" />

    <form v-else class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px] xl:gap-8" novalidate @submit.prevent="submit">
      <div class="space-y-5">
        <fieldset class="rounded-panel bg-surface p-5 shadow-soft ring-1 ring-line md:p-7">
          <legend class="float-start mb-5 flex w-full items-center gap-3 text-[17px] font-black text-heading"><span class="grid size-8 place-items-center rounded-full bg-mint text-[14px] text-badge ring-4 ring-mint-line/50">۱</span>{{ addressTitle }}</legend>
          <div class="clear-both grid gap-4 sm:grid-cols-2">
            <FormField label="نام و نام خانوادگی" field-id="checkout-name" :error="errors.name">
              <input id="checkout-name" v-model="form.name" class="field-control" autocomplete="name" :aria-invalid="invalid('name')" :aria-describedby="describedBy('name')" />
            </FormField>
            <FormField label="شمارهٔ موبایل" field-id="checkout-mobile" :error="errors.mobile">
              <input id="checkout-mobile" v-model="form.mobile" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" :aria-invalid="invalid('mobile')" :aria-describedby="describedBy('mobile')" />
            </FormField>
            <template v-if="needsAddress">
              <FormField label="استان" field-id="checkout-province">
                <div class="relative">
                  <select id="checkout-province" v-model="form.province" class="field-control appearance-none pe-10">
                    <option v-for="p in iranProvinces" :key="p" :value="p">{{ p }}</option>
                  </select>
                  <AppIcon name="chevron-down" :size="18" class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted" />
                </div>
              </FormField>
              <FormField label="شهر" field-id="checkout-city" :error="errors.city">
                <input id="checkout-city" v-model="form.city" class="field-control" autocomplete="address-level2" :aria-invalid="invalid('city')" :aria-describedby="describedBy('city')" />
              </FormField>
              <FormField label="نشانی کامل" field-id="checkout-address" :error="errors.address" class="sm:col-span-2">
                <textarea id="checkout-address" v-model="form.address" rows="3" class="field-control resize-none" autocomplete="street-address" placeholder="خیابان، کوچه، پلاک، واحد" :aria-invalid="invalid('address')" :aria-describedby="describedBy('address')" />
              </FormField>
              <FormField label="کد پستی" field-id="checkout-postal" :error="errors.postal" optional>
                <input id="checkout-postal" v-model="form.postal" class="field-control text-left" dir="ltr" inputmode="numeric" autocomplete="postal-code" :aria-invalid="invalid('postal')" :aria-describedby="describedBy('postal')" />
              </FormField>
            </template>
            <FormField label="توضیحات سفارش" field-id="checkout-note" optional :class="needsAddress ? '' : 'sm:col-span-2'">
              <input id="checkout-note" v-model="form.note" class="field-control" placeholder="مثلاً زمان مناسب تحویل" />
            </FormField>
          </div>
        </fieldset>

        <fieldset class="rounded-panel bg-surface p-5 shadow-soft ring-1 ring-line md:p-7">
          <legend class="float-start mb-5 flex w-full items-center gap-3 text-[17px] font-black text-heading"><span class="grid size-8 place-items-center rounded-full bg-mint text-[14px] text-badge ring-4 ring-mint-line/50">۲</span>{{ shippingTitle }}</legend>
          <div class="clear-both grid gap-3">
            <ChoiceCard
              v-for="m in shippingMethods"
              :key="m.id"
              v-model="shippingId"
              name="shipping"
              :value="m.id"
              :title="m.title"
              :text="m.text"
              :icon="m.icon"
              :meta="m.price && shippingFor(total, m.price, freeShippingOver) ? `${formatPrice(m.price)} تومان` : 'رایگان'"
            />
          </div>
        </fieldset>

        <fieldset class="rounded-panel bg-surface p-5 shadow-soft ring-1 ring-line md:p-7">
          <legend class="float-start mb-5 flex w-full items-center gap-3 text-[17px] font-black text-heading"><span class="grid size-8 place-items-center rounded-full bg-mint text-[14px] text-badge ring-4 ring-mint-line/50">۳</span>{{ paymentTitle }}</legend>
          <div class="clear-both grid gap-3 sm:grid-cols-2">
            <ChoiceCard v-for="p in payments" :key="p.id" v-model="paymentId" name="payment" :value="p.id" :title="p.title" :text="p.text" :icon="p.icon" />
          </div>
          <p v-if="!codAllowed && paymentMethods.some((p) => p.id === 'cod')" class="mt-3 flex items-center gap-2 text-[12px] text-ink-muted"><AppIcon name="info" :size="16" /> پرداخت در محل برای «{{ method?.title }}» در دسترس نیست.</p>
        </fieldset>
      </div>

      <aside class="rounded-panel bg-mist p-5 ring-1 ring-line md:p-7 lg:sticky lg:top-6" aria-label="خلاصهٔ سفارش">
        <div class="flex items-center justify-between">
          <p class="text-[17px] font-black text-heading">سفارش شما</p>
          <SmartLink :to="cartHref" class="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"><AppIcon name="edit" :size="16" /> ویرایش</SmartLink>
        </div>
        <ul class="mt-5 space-y-3">
          <li v-for="{ key, product, variant, qty } in lines.filter((l) => l.product.inStock)" :key="key" class="flex items-center gap-3">
            <span class="relative size-14 shrink-0 rounded-tile bg-surface">
              <img :src="product.images[0]" alt="" class="absolute inset-[8%] size-[84%] object-contain" />
              <span class="absolute -top-1.5 -start-1.5 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-on-primary">{{ formatPrice(qty) }}</span>
            </span>
            <span class="min-w-0 flex-1">
              <span class="line-clamp-2 text-[12px] leading-[1.8] md:text-[13px]"><MixedText :text="product.title" /></span>
              <span v-if="variant" class="text-[11px] text-ink-muted">{{ variant }}</span>
            </span>
            <span class="shrink-0 text-[13px] font-bold">{{ formatPrice(product.price * qty) }}</span>
          </li>
        </ul>
        <dl class="mt-5 space-y-3 border-t border-line pt-5 text-[14px]">
          <div class="flex justify-between"><dt class="text-ink-muted">قیمت کالاها</dt><dd class="font-bold">{{ formatPrice(subtotal) }} تومان</dd></div>
          <div v-if="discount" class="flex justify-between text-primary"><dt>تخفیف</dt><dd class="font-bold">{{ formatPrice(discount) }} تومان</dd></div>
          <div class="flex justify-between"><dt class="text-ink-muted">ارسال</dt><dd class="font-bold">{{ shipping ? `${formatPrice(shipping)} تومان` : 'رایگان' }}</dd></div>
        </dl>
        <div class="mt-5 flex items-center justify-between border-t border-line pt-5">
          <p class="text-[14px] font-bold">مبلغ قابل پرداخت</p>
          <p class="text-[20px] font-black">{{ formatPrice(payable) }} <span class="text-[12px] font-normal text-ink-muted">تومان</span></p>
        </div>
        <button type="submit" class="mt-5 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-bold text-on-primary shadow-glow transition hover:brightness-95">
          <AppIcon name="shield-check" :size="20" /> {{ submitLabel }}
        </button>
        <RichText as="p" :text="terms" class="mt-4 text-center text-[12px] leading-[2] text-ink-muted" />
      </aside>
    </form>
  </section>
</template>
