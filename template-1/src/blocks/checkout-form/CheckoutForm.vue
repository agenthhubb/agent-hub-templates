<script setup lang="ts">
import { formatPrice, isIranMobile, RichText, SmartLink, toFaDigits, toLatinDigits } from '@templates/core'
import { computed, nextTick, reactive, ref, watch } from 'vue'
import ChoiceCard from '@/components/form/ChoiceCard.vue'
import FormField from '@/components/form/FormField.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { shippingFor, useCart, useShop } from '@/composables/useShop'
import { iranProvinces as provinces } from '@templates/core'
import type { CheckoutFormProps } from '.'

const props = defineProps<CheckoutFormProps>()
const shop = useShop()
const { lines, subtotal, discount, total, count } = useCart()

const form = reactive({ name: '', mobile: '', province: 'خوزستان', city: '', address: '', postal: '', note: '' })
const errors = reactive<Partial<Record<keyof typeof form, string>>>({})
const shippingId = ref(props.shippingMethods[0]?.id ?? '')
const paymentId = ref(props.paymentMethods[0]?.id ?? '')
const placed = ref<{ code: string; total: number; mobile: string } | null>(null)
const root = ref<HTMLElement | null>(null)

const method = computed(() => props.shippingMethods.find((m) => m.id === shippingId.value))
const shipping = computed(() => shippingFor(total.value, method.value?.price ?? 0, props.freeShippingOver))
const payable = computed(() => total.value + shipping.value)
/** cash on delivery only where we deliver ourselves */
const codAllowed = computed(() => shippingId.value !== 'post')
watch(codAllowed, (ok) => {
  if (!ok && paymentId.value === 'cod') paymentId.value = props.paymentMethods.find((p) => p.id !== 'cod')?.id ?? ''
})

function validate() {
  for (const key of Object.keys(errors) as Array<keyof typeof form>) delete errors[key]
  if (form.name.trim().length < 3) errors.name = 'نام و نام خانوادگی را کامل بنویسید.'
  if (!isIranMobile(form.mobile)) errors.mobile = 'شمارهٔ موبایل معتبر نیست (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).'
  if (shippingId.value !== 'pickup') {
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
  placed.value = { code: String(Date.now()).slice(-7), total: payable.value, mobile: form.mobile }
  shop.clearCart()
  await nextTick()
  root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const invalid = (key: keyof typeof form) => (errors[key] ? 'true' : undefined)
const describedBy = (key: keyof typeof form) => (errors[key] ? `checkout-${key}-error` : undefined)
</script>

<template>
  <section ref="root" class="page-container scroll-mt-6">
    <!-- placed -->
    <div v-if="placed" class="relative isolate mx-auto max-w-2xl overflow-hidden rounded-panel bg-tint-soft px-6 py-12 text-center md:py-16" role="status">
      <span class="mx-auto grid size-20 place-items-center rounded-full bg-accent text-on-accent shadow-card"><AppIcon name="check" :size="40" /></span>
      <p class="mt-6 text-[22px] font-black md:text-[26px]">{{ successTitle }}</p>
      <p class="mx-auto mt-3 max-w-md text-[14px] leading-[2] text-ink-muted">{{ successText }}</p>
      <dl class="mx-auto mt-7 grid max-w-sm gap-3 rounded-card bg-surface p-5 text-[14px] shadow-card">
        <div class="flex justify-between"><dt class="text-ink-muted">شمارهٔ سفارش</dt><dd class="font-extrabold" dir="ltr">{{ toFaDigits(placed.code) }}</dd></div>
        <div class="flex justify-between"><dt class="text-ink-muted">مبلغ</dt><dd class="font-extrabold">{{ formatPrice(placed.total) }} تومان</dd></div>
      </dl>
      <SmartLink :to="successAction.href" class="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-bold text-on-primary transition hover:shadow-card">
        {{ successAction.label }} <AppIcon name="arrow-left" :size="18" />
      </SmartLink>
    </div>

    <EmptyState v-else-if="!count" icon="cart-outline" title="سفارشی برای ثبت نیست" :text="emptyText" :action="{ label: 'مشاهدهٔ سبد خرید', href: cartHref }" />

    <form v-else class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-12" novalidate @submit.prevent="submit">
      <div class="space-y-6">
        <!-- address -->
        <fieldset class="rounded-card bg-surface p-5 shadow-card md:p-7">
          <legend class="float-start mb-5 flex w-full items-center gap-3 text-[17px] font-extrabold">
            <span class="grid size-8 place-items-center rounded-full bg-primary text-[14px] text-on-primary">۱</span>
            {{ addressTitle }}
          </legend>
          <div class="clear-both grid gap-4 sm:grid-cols-2">
            <FormField label="نام و نام خانوادگی" field-id="checkout-name" :error="errors.name">
              <input id="checkout-name" v-model="form.name" class="field-control" autocomplete="name" :aria-invalid="invalid('name')" :aria-describedby="describedBy('name')" />
            </FormField>
            <FormField label="شمارهٔ موبایل" field-id="checkout-mobile" :error="errors.mobile">
              <input id="checkout-mobile" v-model="form.mobile" class="field-control text-left" dir="ltr" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxxx" :aria-invalid="invalid('mobile')" :aria-describedby="describedBy('mobile')" />
            </FormField>
            <template v-if="shippingId !== 'pickup'">
              <FormField label="استان" field-id="checkout-province">
                <div class="relative">
                  <select id="checkout-province" v-model="form.province" class="field-control appearance-none pe-10">
                    <option v-for="p in provinces" :key="p" :value="p">{{ p }}</option>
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
            <FormField label="توضیحات سفارش" field-id="checkout-note" optional :class="shippingId !== 'pickup' ? '' : 'sm:col-span-2'">
              <input id="checkout-note" v-model="form.note" class="field-control" placeholder="مثلاً زمان مناسب تحویل" />
            </FormField>
          </div>
        </fieldset>

        <!-- shipping -->
        <fieldset class="rounded-card bg-surface p-5 shadow-card md:p-7">
          <legend class="float-start mb-5 flex w-full items-center gap-3 text-[17px] font-extrabold">
            <span class="grid size-8 place-items-center rounded-full bg-primary text-[14px] text-on-primary">۲</span>
            {{ shippingTitle }}
          </legend>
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

        <!-- payment -->
        <fieldset class="rounded-card bg-surface p-5 shadow-card md:p-7">
          <legend class="float-start mb-5 flex w-full items-center gap-3 text-[17px] font-extrabold">
            <span class="grid size-8 place-items-center rounded-full bg-primary text-[14px] text-on-primary">۳</span>
            {{ paymentTitle }}
          </legend>
          <div class="clear-both grid gap-3 sm:grid-cols-2">
            <template v-for="p in paymentMethods" :key="p.id">
              <ChoiceCard v-if="p.id !== 'cod' || codAllowed" v-model="paymentId" name="payment" :value="p.id" :title="p.title" :text="p.text" :icon="p.icon" />
            </template>
          </div>
        </fieldset>
      </div>

      <!-- summary -->
      <aside class="rounded-card bg-surface p-5 shadow-card md:p-7 lg:sticky lg:top-6" aria-label="خلاصهٔ سفارش">
        <div class="flex items-center justify-between">
          <p class="text-[17px] font-extrabold">سفارش شما</p>
          <SmartLink :to="cartHref" class="inline-flex items-center gap-1 text-[13px] text-ink-muted hover:text-ink"><AppIcon name="edit" :size="16" /> ویرایش</SmartLink>
        </div>
        <ul class="mt-5 space-y-3">
          <li v-for="{ product, qty } in lines.filter((l) => l.product.inStock)" :key="product.id" class="flex items-center gap-3">
            <span class="relative grid size-14 shrink-0 place-items-center rounded-chip bg-tint-soft">
              <img :src="product.images[0]" alt="" class="w-[80%]" />
              <span class="absolute -top-1.5 -start-1.5 grid size-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-canvas">{{ formatPrice(qty) }}</span>
            </span>
            <span class="line-clamp-2 min-w-0 flex-1 text-[13px] leading-[1.8]">{{ product.title }}</span>
            <span class="shrink-0 text-[13px] font-bold">{{ formatPrice(product.price * qty) }}</span>
          </li>
        </ul>
        <dl class="mt-5 space-y-3 border-t border-dashed border-ink-muted/25 pt-5 text-[14px]">
          <div class="flex justify-between"><dt class="text-ink-muted">قیمت کالاها</dt><dd class="font-bold">{{ formatPrice(subtotal) }} تومان</dd></div>
          <div v-if="discount" class="flex justify-between text-accent"><dt>تخفیف</dt><dd class="font-bold">{{ formatPrice(discount) }} تومان</dd></div>
          <div class="flex justify-between"><dt class="text-ink-muted">ارسال</dt><dd class="font-bold">{{ shipping ? `${formatPrice(shipping)} تومان` : 'رایگان' }}</dd></div>
        </dl>
        <div class="mt-5 flex items-center justify-between border-t border-dashed border-ink-muted/25 pt-5">
          <p class="text-[14px] font-bold">مبلغ قابل پرداخت</p>
          <p class="text-[20px] font-black">{{ formatPrice(payable) }} <span class="text-[12px] font-normal text-ink-muted">تومان</span></p>
        </div>
        <button type="submit" class="mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-control bg-primary text-[15px] font-bold text-on-primary transition hover:shadow-card">
          <AppIcon name="lock" :size="20" class="[--icon-fill:transparent]" />
          {{ submitLabel }}
        </button>
        <RichText as="p" :text="terms" class="mt-4 text-center text-[12px] leading-[2] text-ink-muted" />
      </aside>
    </form>
  </section>
</template>
