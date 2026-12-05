<script setup lang="ts">
import { formatPrice, SmartLink, useCatalog } from '@templates/core'
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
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
</script>

<template>
  <section class="page-container">
    <EmptyState v-if="!lines.length" icon="cart-outline" :title="emptyTitle" :text="emptyText" :action="emptyAction" />

    <div v-else class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-12">
      <div>
        <div class="flex items-end justify-between gap-4">
          <SectionHeading :title="title" as="h2" />
          <p class="text-[13px] text-ink-muted md:text-[14px]">{{ formatPrice(count) }} کالا</p>
        </div>

        <ul class="mt-6 space-y-4 md:mt-8">
          <li
            v-for="{ product, qty } in lines"
            :key="product.id"
            class="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-3 rounded-card bg-surface p-3 shadow-card sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:items-center md:p-4"
            :class="!product.inStock && 'opacity-70'"
          >
            <SmartLink :to="`/product/${product.slug}`" class="grid aspect-square place-items-center self-start rounded-media bg-tint-soft">
              <img :src="product.images[0]" :alt="product.title" class="w-[78%]" />
            </SmartLink>

            <div class="min-w-0">
              <p class="text-[12px] text-ink-muted">{{ categoryTitle(product.categoryId) }}</p>
              <SmartLink :to="`/product/${product.slug}`" class="mt-1 line-clamp-2 block text-[14px] leading-[1.8] font-bold hover:text-ink/75 md:text-[15px]">
                {{ product.title }}
              </SmartLink>
              <p v-if="product.inStock" class="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[13px]">
                <span class="font-extrabold">{{ formatPrice(product.price) }}</span>
                <span class="text-[11px] text-ink-muted">تومان</span>
                <span v-if="product.compareAtPrice" class="text-[12px] text-ink-muted/70 line-through">{{ formatPrice(product.compareAtPrice) }}</span>
              </p>
              <p v-else class="mt-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#d93a40]">
                <AppIcon name="info" :size="15" /> ناموجود؛ در جمع سفارش حساب نمی‌شود
              </p>
            </div>

            <div class="col-span-2 flex items-center justify-between gap-3 border-t border-dashed border-ink-muted/20 pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
              <div class="flex h-11 items-center rounded-control bg-tint-soft px-1">
                <button type="button" class="grid size-9 place-items-center rounded-chip transition hover:bg-surface disabled:opacity-40" aria-label="افزایش تعداد" :disabled="!product.inStock || qty >= 99" @click="shop.setQuantity(product.id, qty + 1)">
                  <AppIcon name="plus" :size="16" />
                </button>
                <output class="w-8 text-center text-[15px] font-bold" aria-live="polite">{{ formatPrice(qty) }}</output>
                <button type="button" class="grid size-9 place-items-center rounded-chip transition hover:bg-surface disabled:opacity-40" aria-label="کاهش تعداد" :disabled="qty <= 1" @click="shop.setQuantity(product.id, qty - 1)">
                  <AppIcon name="minus" :size="16" />
                </button>
              </div>
              <div class="flex items-center gap-3">
                <p v-if="product.inStock" class="text-[14px] font-extrabold whitespace-nowrap md:text-[15px]">
                  {{ formatPrice(product.price * qty) }} <span class="text-[11px] font-normal text-ink-muted">تومان</span>
                </p>
                <button type="button" class="grid size-9 place-items-center rounded-chip text-ink-muted transition hover:bg-tint-soft hover:text-[#d93a40]" aria-label="حذف از سبد" @click="shop.setQuantity(product.id, 0)">
                  <AppIcon name="trash" :size="18" />
                </button>
              </div>
            </div>
          </li>
        </ul>

        <SmartLink :to="continueShopping.href" class="group mt-6 inline-flex items-center gap-2 text-[14px] font-medium md:text-[15px]">
          <AppIcon name="arrow-right" :size="18" class="transition-transform group-hover:translate-x-1" />
          {{ continueShopping.label }}
        </SmartLink>
      </div>

      <!-- summary -->
      <aside class="rounded-card bg-surface p-5 shadow-card md:p-7 lg:sticky lg:top-6" aria-label="خلاصهٔ سفارش">
        <p class="text-[17px] font-extrabold">خلاصهٔ سفارش</p>
        <dl class="mt-5 space-y-3.5 text-[14px]">
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">قیمت کالاها ({{ formatPrice(count) }})</dt>
            <dd class="font-bold">{{ formatPrice(subtotal) }} <span class="text-[11px] font-normal text-ink-muted">تومان</span></dd>
          </div>
          <div v-if="discount" class="flex justify-between gap-4 text-accent">
            <dt>سود شما از خرید</dt>
            <dd class="font-bold">{{ formatPrice(discount) }} <span class="text-[11px] font-normal">تومان</span></dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-ink-muted">هزینهٔ ارسال</dt>
            <dd class="font-bold">
              <template v-if="shipping">{{ formatPrice(shipping) }} <span class="text-[11px] font-normal text-ink-muted">تومان</span></template>
              <span v-else class="text-accent">رایگان</span>
            </dd>
          </div>
        </dl>

        <div v-if="freeShippingOver > 0" class="mt-5 rounded-control bg-tint-soft p-4">
          <p class="flex items-center gap-2 text-[12px] leading-[1.9] md:text-[13px]">
            <AppIcon name="truck" :size="20" class="shrink-0 text-primary-deep" />
            <template v-if="remainingForFree">{{ formatPrice(remainingForFree) }} تومان تا ارسال رایگان</template>
            <template v-else>ارسال این سفارش رایگان است</template>
          </p>
          <div class="mt-2.5 h-2 overflow-hidden rounded-full bg-surface" role="progressbar" :aria-valuenow="Math.round(freeProgress * 100)" aria-valuemin="0" aria-valuemax="100" aria-label="پیشرفت تا ارسال رایگان">
            <div class="h-full origin-right rounded-full bg-primary transition-transform duration-500" :style="{ transform: `scaleX(${freeProgress})` }" />
          </div>
        </div>

        <div class="mt-5 flex items-center justify-between gap-4 border-t border-dashed border-ink-muted/25 pt-5">
          <p class="text-[14px] font-bold">مبلغ قابل پرداخت</p>
          <p class="text-[20px] font-black">{{ formatPrice(payable) }} <span class="text-[12px] font-normal text-ink-muted">تومان</span></p>
        </div>

        <SmartLink
          :to="checkout.href"
          class="mt-5 flex h-[52px] items-center justify-center gap-2 rounded-control bg-primary text-[15px] font-bold text-on-primary transition hover:shadow-card"
          :class="!count && 'pointer-events-none opacity-50'"
          :aria-disabled="!count"
        >
          {{ checkout.label }}
          <AppIcon name="arrow-left" :size="18" />
        </SmartLink>
        <p v-if="note" class="mt-4 text-[12px] leading-[2] text-ink-muted">{{ note }}</p>
      </aside>
    </div>
  </section>
</template>
