<script setup lang="ts">
import { formatPrice, RichText, SmartLink, useCatalog, useCurrentProduct, useDocumentTitle } from '@templates/core'
import { computed, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ReviewRow from '@/components/ui/ReviewRow.vue'
import { useShop } from '@/composables/useShop'
import type { ProductDetailProps } from '.'

defineProps<ProductDetailProps>()

const product = useCurrentProduct()
const catalog = useCatalog()
const shop = useShop()
useDocumentTitle(() => product.value?.title)

const imageIndex = ref(0)
const qty = ref(1)

watch(
  () => product.value?.id,
  (id) => {
    imageIndex.value = 0
    qty.value = id && shop.quantity(id) > 0 ? shop.quantity(id) : 1
  },
  { immediate: true },
)

const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const reviews = computed(() => {
  const own = catalog.value.reviews.filter((r) => r.productId === product.value?.id)
  return own.length ? own : catalog.value.reviews.slice(0, 3)
})
const images = computed(() => product.value?.images ?? [])
const inCart = computed(() => !!product.value && shop.quantity(product.value.id) === qty.value)
const wished = computed(() => !!product.value && shop.isWished(product.value.id))

function step(delta: number) {
  qty.value = Math.min(99, Math.max(1, qty.value + delta))
}
function cycle(delta: number) {
  const n = images.value.length
  if (n) imageIndex.value = (imageIndex.value + delta + n) % n
}
function addToCart() {
  if (product.value) shop.setQuantity(product.value.id, qty.value)
}
</script>

<template>
  <section v-if="product" class="page-container">
    <nav class="text-[12px] text-ink-muted md:text-[13px]" aria-label="مسیر">
      <ol class="flex flex-wrap items-center gap-1.5">
        <li><SmartLink to="/" class="hover:text-ink">خانه</SmartLink></li>
        <template v-if="category">
          <li aria-hidden="true"><AppIcon name="chevron-left" :size="12" /></li>
          <li><SmartLink :to="`/shop/${category.slug}`" class="hover:text-ink">{{ category.title }}</SmartLink></li>
        </template>
        <li aria-hidden="true"><AppIcon name="chevron-left" :size="12" /></li>
        <li class="text-ink/70" aria-current="page">{{ product.title }}</li>
      </ol>
    </nav>

    <div class="mt-6 grid gap-8 md:mt-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[400px_minmax(0,1fr)] xl:gap-[72px]">
      <!-- gallery + categories (right column) -->
      <aside class="space-y-6">
        <div class="rounded-card bg-surface p-3 shadow-card">
          <div class="relative grid aspect-[1.05] place-items-center overflow-hidden rounded-media bg-tint-soft">
            <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-95" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <img :key="images[imageIndex]" :src="images[imageIndex]" :alt="product.title" class="w-[72%]" />
            </Transition>
            <button type="button" class="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-surface/80 text-ink transition hover:bg-surface" aria-label="تصویر قبلی" @click="cycle(-1)">
              <AppIcon name="arrow-right" :size="18" />
            </button>
            <button type="button" class="absolute top-1/2 left-3 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-surface/80 text-ink transition hover:bg-surface" aria-label="تصویر بعدی" @click="cycle(1)">
              <AppIcon name="arrow-left" :size="18" />
            </button>
          </div>
          <div class="mt-3 grid grid-cols-3 gap-3">
            <button
              v-for="(src, i) in images"
              :key="src"
              type="button"
              class="grid aspect-[1.25] place-items-center rounded-chip bg-tint-soft transition"
              :class="i === imageIndex ? 'ring-2 ring-primary' : 'opacity-80 hover:opacity-100'"
              :aria-label="`تصویر ${i + 1}`"
              :aria-pressed="i === imageIndex"
              @click="imageIndex = i"
            >
              <img :src="src" alt="" class="w-[70%]" />
            </button>
          </div>
        </div>

        <div class="hidden rounded-card bg-surface p-6 shadow-card lg:block">
          <p class="text-[16px] font-bold">{{ categoriesTitle }}</p>
          <ul class="mt-3 space-y-1 text-[14px] text-ink-muted">
            <li v-for="link in categories" :key="link.label">
              <SmartLink :to="link.href" class="block py-1.5 transition hover:text-ink">{{ link.label }}</SmartLink>
            </li>
          </ul>
        </div>
      </aside>

      <!-- info -->
      <div class="min-w-0">
        <h1 class="text-[20px] leading-[1.7] font-extrabold md:text-[24px]">{{ product.title }}</h1>

        <div class="relative mt-6 inline-block rounded-[20px] bg-tint-soft px-6 py-4 text-[14px] md:text-[15px]">
          <span class="absolute -top-4 -start-3 text-[28px] leading-none" aria-hidden="true">{{ noticeEmoji }}</span>
          <RichText :text="notice" />
        </div>

        <p class="mt-7 flex items-baseline gap-2">
          <span class="text-[24px] font-black md:text-[28px]">{{ formatPrice(product.price) }}</span>
          <span class="text-[15px] text-ink-muted">تومان</span>
          <span v-if="product.compareAtPrice" class="ms-3 text-[14px] text-ink-muted/70 line-through">{{ formatPrice(product.compareAtPrice) }}</span>
        </p>

        <div class="mt-5 flex flex-wrap items-center gap-3 md:gap-4">
          <div class="flex h-[52px] items-center rounded-control bg-tint-soft px-1.5">
            <button type="button" class="grid size-10 place-items-center rounded-chip text-ink transition hover:bg-surface" aria-label="افزایش تعداد" @click="step(1)">
              <AppIcon name="plus" :size="18" />
            </button>
            <output class="w-9 text-center text-[17px] font-bold" aria-live="polite">{{ formatPrice(qty) }}</output>
            <button type="button" class="grid size-10 place-items-center rounded-chip text-ink transition hover:bg-surface disabled:opacity-40" aria-label="کاهش تعداد" :disabled="qty <= 1" @click="step(-1)">
              <AppIcon name="minus" :size="18" />
            </button>
          </div>
          <button
            type="button"
            class="flex h-[52px] min-w-[220px] flex-1 items-center justify-center gap-2 rounded-control bg-primary px-6 text-[15px] font-bold text-on-primary transition hover:shadow-card disabled:cursor-not-allowed disabled:opacity-60 md:max-w-[390px]"
            :disabled="!product.inStock"
            @click="addToCart"
          >
            <AppIcon v-if="inCart" name="check" :size="20" />
            {{ !product.inStock ? 'ناموجود' : inCart ? 'در سبد خرید شما' : addToCartLabel }}
          </button>
          <button
            type="button"
            class="grid size-[52px] place-items-center rounded-control transition"
            :class="wished ? 'bg-primary text-on-primary' : 'bg-tint-soft text-primary-deep/50 hover:text-primary-deep'"
            :aria-pressed="wished"
            aria-label="علاقه‌مندی"
            @click="shop.toggleWish(product.id)"
          >
            <AppIcon :name="wished ? 'heart' : 'heart-outline'" :size="22" />
          </button>
        </div>
        <SmartLink v-if="inCart" :to="cartHref" class="group mt-3 inline-flex items-center gap-2 text-[14px] font-bold text-accent">
          مشاهدهٔ سبد خرید و ثبت سفارش
          <AppIcon name="arrow-left" :size="18" class="transition-transform group-hover:-translate-x-1" />
        </SmartLink>

        <p class="mt-9 text-justify text-[14px] leading-[2.15] text-ink-muted md:text-[15px]">
          <strong class="font-bold text-ink">{{ descriptionLabel }}</strong>
          {{ product.description }}
        </p>

        <div class="mt-9">
          <p class="text-[15px] font-bold">{{ reviewsLabel }}</p>
          <ul class="mt-4 space-y-4">
            <li v-for="review in reviews" :key="review.id">
              <ReviewRow :review="review" compact class="rounded-[28px] bg-tint-soft p-5 md:rounded-pill md:px-8 md:py-5" />
            </li>
          </ul>
        </div>

        <div class="mt-8 rounded-card bg-surface p-6 shadow-card lg:hidden">
          <p class="text-[16px] font-bold">{{ categoriesTitle }}</p>
          <ul class="mt-3 space-y-1 text-[14px] text-ink-muted">
            <li v-for="link in categories" :key="link.label">
              <SmartLink :to="link.href" class="block py-1.5 transition hover:text-ink">{{ link.label }}</SmartLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  <section v-else class="page-container py-20 text-center">
    <p class="text-[20px] font-bold">محصول پیدا نشد</p>
    <SmartLink to="/shop" class="mt-4 inline-block text-accent underline">بازگشت به فروشگاه</SmartLink>
  </section>
</template>
