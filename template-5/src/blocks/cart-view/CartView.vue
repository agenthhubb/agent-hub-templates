<script setup lang="ts">
import MixedText from '@/components/ui/MixedText.vue'
import { formatPrice, SmartLink, useCatalog } from '@templates/core'
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { shippingFor, useCart, useShop } from '@/composables/useShop'
import type { CartViewProps } from '.'

const props = defineProps<CartViewProps>()
const shop = useShop()
const catalog = useCatalog()
const { lines, subtotal, discount, total, count } = useCart()

const shipping = computed(() => shippingFor(total.value, props.shippingFee, props.freeShippingOver))
const payable = computed(() => total.value + shipping.value)
const freeProgress = computed(() => (props.freeShippingOver > 0 ? Math.min(1, total.value / props.freeShippingOver) : 1))
const remainingForFree = computed(() => Math.max(0, props.freeShippingOver - total.value))
const categoryTitle = (id: string) => catalog.value.categories.find((c) => c.id === id)?.title
const swatch = (productColors: Array<{ name: string; hex: string }> | undefined, name?: string) => productColors?.find((c) => c.name === name)?.hex
</script>

<template>
  <section class="page-container">
    <EmptyState v-if="!lines.length" icon="cart" :title="emptyTitle" :text="emptyText" :action="emptyAction" />

    <div v-else class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px] xl:gap-8">
      <div class="rounded-panel bg-surface p-4 shadow-soft ring-1 ring-line/60 md:p-6">
        <div class="flex items-center justify-between gap-4 border-b border-line pb-4">
          <h2 class="text-[18px] font-black text-heading md:text-[20px]">{{ title }}</h2>
          <p class="rounded-full bg-mint px-3 py-1 text-[12px] font-bold text-badge md:text-[13px]">{{ formatPrice(count) }} کالا</p>
        </div>

        <TransitionGroup tag="ul" class="divide-y divide-line" leave-active-class="transition duration-200" leave-to-class="opacity-0 -translate-x-4">
          <li v-for="{ key, product, variant, qty } in lines" :key="key" class="grid grid-cols-[84px_minmax(0,1fr)] gap-x-4 gap-y-3 py-5 sm:grid-cols-[110px_minmax(0,1fr)_auto] sm:items-center" :class="!product.inStock && 'opacity-70'">
            <SmartLink :to="`/product/${product.slug}`" class="relative aspect-square self-start rounded-card bg-mist">
              <img :src="product.images[0]" :alt="product.title" class="absolute inset-[8%] size-[84%] object-contain" />
            </SmartLink>
            <div class="min-w-0">
              <p class="text-[11px] text-ink-muted md:text-[12px]">{{ categoryTitle(product.categoryId) }}</p>
              <SmartLink :to="`/product/${product.slug}`" class="mt-1 line-clamp-2 block text-[13px] leading-[1.8] font-bold text-heading transition-colors hover:text-primary md:text-[14px]"><MixedText :text="product.title" /></SmartLink>
              <p v-if="variant" class="mt-1.5 flex items-center gap-1.5 text-[12px] text-ink-muted">
                <span class="size-3.5 rounded-full ring-1 ring-black/10" :style="{ background: swatch(product.colors, variant) }" /> {{ variant }}
              </p>
              <p v-if="product.inStock" class="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[13px]">
                <span class="font-black">{{ formatPrice(product.price) }}</span><span class="text-[11px] text-ink-muted">تومان</span>
                <span v-if="product.compareAtPrice" class="text-[12px] text-ink-muted/80 line-through">{{ formatPrice(product.compareAtPrice) }}</span>
              </p>
              <p v-else class="mt-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#e0243e]"><AppIcon name="info" :size="15" /> ناموجود؛ در جمع سفارش حساب نمی‌شود</p>
            </div>
            <div class="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end">
              <div class="flex h-11 items-center rounded-full bg-mint px-1 text-badge">
                <button type="button" class="grid size-9 place-items-center rounded-full transition hover:bg-surface disabled:opacity-35" aria-label="افزایش تعداد" :disabled="!product.inStock || qty >= 99" @click="shop.setQuantity(key, qty + 1)"><AppIcon name="plus" :size="16" /></button>
                <output class="w-8 text-center text-[15px] font-bold" aria-live="polite">{{ formatPrice(qty) }}</output>
                <button type="button" class="grid size-9 place-items-center rounded-full transition hover:bg-surface disabled:opacity-35" aria-label="کاهش تعداد" :disabled="qty <= 1" @click="shop.setQuantity(key, qty - 1)"><AppIcon name="minus" :size="16" /></button>
              </div>
              <div class="flex items-center gap-2">
                <p v-if="product.inStock" class="text-[14px] font-black whitespace-nowrap md:text-[15px]">{{ formatPrice(product.price * qty) }} <span class="text-[11px] font-normal text-ink-muted">تومان</span></p>
                <button type="button" class="grid size-9 place-items-center rounded-full text-ink-muted transition hover:bg-mint hover:text-danger" aria-label="حذف از سبد" @click="shop.setQuantity(key, 0)"><AppIcon name="trash" :size="18" /></button>
              </div>
            </div>
          </li>
        </TransitionGroup>

        <SmartLink :to="continueShopping.href" class="group mt-2 inline-flex items-center gap-2 text-[13px] font-bold text-primary md:text-[14px]">
          <AppIcon name="arrow-right" :size="18" class="transition-transform group-hover:translate-x-1" /> {{ continueShopping.label }}
        </SmartLink>
      </div>

      <aside class="rounded-panel bg-mist p-5 ring-1 ring-line md:p-7 lg:sticky lg:top-6" aria-label="خلاصهٔ سفارش">
        <p class="text-[17px] font-black text-heading">خلاصهٔ سفارش</p>
        <dl class="mt-5 space-y-3.5 text-[14px]">
          <div class="flex justify-between gap-4"><dt class="text-ink-muted">قیمت کالاها ({{ formatPrice(count) }})</dt><dd class="font-bold">{{ formatPrice(subtotal) }} <span class="text-[11px] font-normal text-ink-muted">تومان</span></dd></div>
          <div v-if="discount" class="flex justify-between gap-4 text-primary"><dt>سود شما از خرید</dt><dd class="font-bold">{{ formatPrice(discount) }} <span class="text-[11px] font-normal">تومان</span></dd></div>
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">هزینهٔ ارسال</dt>
            <dd class="font-bold"><template v-if="shipping">{{ formatPrice(shipping) }} <span class="text-[11px] font-normal text-ink-muted">تومان</span></template><span v-else class="text-primary">رایگان</span></dd>
          </div>
        </dl>
        <div v-if="freeShippingOver > 0" class="mt-5 rounded-card bg-surface p-4 ring-1 ring-line">
          <p class="flex items-center gap-2 text-[12px] leading-[1.9] md:text-[13px]">
            <AppIcon name="truck" :size="20" class="shrink-0 text-primary" />
            <template v-if="remainingForFree">{{ formatPrice(remainingForFree) }} تومان تا ارسال رایگان</template>
            <template v-else>ارسال این سفارش رایگان است</template>
          </p>
          <div class="mt-2.5 h-2 overflow-hidden rounded-full bg-mint" role="progressbar" :aria-valuenow="Math.round(freeProgress * 100)" aria-valuemin="0" aria-valuemax="100" aria-label="پیشرفت تا ارسال رایگان">
            <div class="h-full origin-right rounded-full bg-primary transition-transform duration-500" :style="{ transform: `scaleX(${freeProgress})` }" />
          </div>
        </div>
        <div class="mt-5 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p class="text-[14px] font-bold">مبلغ قابل پرداخت</p>
          <p class="text-[20px] font-black">{{ formatPrice(payable) }} <span class="text-[12px] font-normal text-ink-muted">تومان</span></p>
        </div>
        <SmartLink :to="checkout.href" class="mt-5 flex h-[54px] items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-bold text-on-primary shadow-glow transition hover:brightness-95" :class="!count && 'pointer-events-none opacity-50'" :aria-disabled="!count">
          {{ checkout.label }} <AppIcon name="arrow-left" :size="18" />
        </SmartLink>
        <p v-if="note" class="mt-4 text-[12px] leading-[2] text-ink-muted">{{ note }}</p>
      </aside>
    </div>
  </section>
</template>
