<script setup lang="ts">
import { discountPercent, formatNumber, formatPrice, SmartLink, toFaDigits, useCatalog, useCountdown, useCurrentProduct, useDocumentTitle } from '@templates/core'
import { computed, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue'
import { cartKey, useShop } from '@/composables/useShop'
import type { ProductDetailProps } from '.'

const props = defineProps<ProductDetailProps>()
const product = useCurrentProduct()
const catalog = useCatalog()
const shop = useShop()
useDocumentTitle(() => product.value?.title)

const imageIndex = ref(0)
const colorIndex = ref(0)
const qty = ref(1)
const note = ref('')
let noteTimer: ReturnType<typeof setTimeout> | undefined

const color = computed(() => product.value?.colors?.[colorIndex.value])
const key = computed(() => (product.value ? cartKey(product.value.id, color.value?.name) : ''))
const inCart = computed(() => !!key.value && shop.quantity(key.value) > 0)
watch(
  () => product.value?.id,
  () => {
    imageIndex.value = 0
    colorIndex.value = 0
  },
  { immediate: true },
)
watch(key, (k) => (qty.value = k && shop.quantity(k) > 0 ? shop.quantity(k) : 1), { immediate: true })

const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const brand = computed(() => catalog.value.brands.find((b) => b.id === product.value?.brandId))
const reviews = computed(() => catalog.value.reviews.filter((r) => r.productId === product.value?.id))
const off = computed(() => (product.value ? discountPercent(product.value) : 0))
const images = computed(() => product.value?.images ?? [])

const { parts, remaining } = useCountdown(() => '', { cycleHours: () => props.offerHours })
const offerProgress = computed(() => 1 - remaining.value / (props.offerHours * 3_600_000))
const clock = computed(() => toFaDigits([parts.value.hours + parts.value.days * 24, parts.value.minutes, parts.value.seconds].map((n) => String(n).padStart(2, '0')).join(':')))

function flash(text: string) {
  note.value = text
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => (note.value = ''), 2400)
}
function step(d: number) {
  qty.value = Math.min(99, Math.max(1, qty.value + d))
  if (inCart.value) shop.setQuantity(key.value, qty.value)
}
function addToCart() {
  if (!product.value?.inStock) return
  shop.setQuantity(key.value, qty.value)
  flash('به سبد خرید اضافه شد')
}
function toggleCompare() {
  if (!product.value) return
  const was = shop.isCompared(product.value.id)
  if (!shop.toggleCompare(product.value.id)) return flash(`حداکثر ${toFaDigits(shop.compareLimit)} کالا را می‌توان مقایسه کرد`)
  flash(was ? 'از مقایسه حذف شد' : 'به فهرست مقایسه اضافه شد')
}
async function share() {
  const url = window.location.href
  try {
    if (navigator.share) await navigator.share({ title: product.value?.title, url })
    else {
      await navigator.clipboard.writeText(url)
      flash('لینک محصول کپی شد')
    }
  } catch {
    /* share sheet dismissed or clipboard blocked */
  }
}
function cycle(d: number) {
  const n = images.value.length
  if (n) imageIndex.value = (imageIndex.value + d + n) % n
}
</script>

<template>
  <section v-if="product" class="page-container">
    <Breadcrumbs :items="[{ label: 'فروشگاه', href: '/shop' }, ...(category ? [{ label: category.title, href: `/shop/${category.slug}` }] : []), { label: product.title }]" />

    <div class="mt-5 grid gap-6 md:mt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:grid-cols-[minmax(0,400px)_minmax(0,1fr)_330px] xl:gap-8">
      <!-- gallery -->
      <div>
        <div v-if="off && product.inStock" class="mb-4 rounded-card bg-surface p-4 shadow-soft ring-1 ring-line/60">
          <div class="flex items-center justify-between text-[13px]">
            <span class="flex items-center gap-2 font-black text-primary"><AppIcon name="discount" :size="20" /> {{ offerLabel }}</span>
            <span class="font-black tracking-wider text-primary tabular-nums" dir="ltr" role="timer" aria-label="زمان باقی‌ماندهٔ پیشنهاد">{{ clock }}</span>
          </div>
          <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-mist-strong" aria-hidden="true">
            <div class="h-full origin-right rounded-full bg-primary transition-transform duration-1000" :style="{ transform: `scaleX(${Math.max(0.04, 1 - offerProgress)})` }" />
          </div>
        </div>
        <div class="relative overflow-hidden rounded-panel bg-surface ring-1 ring-line">
          <span v-if="off" class="absolute top-4 left-4 z-10 rounded-full bg-primary px-3 py-1 text-[12px] font-black text-on-primary">٪{{ toFaDigits(off) }}</span>
          <div class="relative aspect-square">
            <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-95" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <img :key="images[imageIndex]" :src="images[imageIndex]" :alt="product.title" class="absolute inset-[8%] size-[84%] object-contain" :class="!product.inStock && 'opacity-60 grayscale'" />
            </Transition>
          </div>
          <template v-if="images.length > 1">
            <button type="button" class="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-mist/90 transition hover:bg-mist-strong" aria-label="تصویر قبلی" @click="cycle(-1)"><AppIcon name="chevron-right" :size="18" /></button>
            <button type="button" class="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-mist/90 transition hover:bg-mist-strong" aria-label="تصویر بعدی" @click="cycle(1)"><AppIcon name="chevron-left" :size="18" /></button>
          </template>
        </div>
        <div v-if="images.length > 1" class="mt-3 grid grid-cols-4 gap-3">
          <button
            v-for="(src, i) in images"
            :key="src"
            type="button"
            class="relative aspect-square rounded-card bg-surface ring-1 transition"
            :class="i === imageIndex ? 'ring-2 ring-primary' : 'ring-line hover:ring-ink/25'"
            :aria-label="`تصویر ${toFaDigits(i + 1)}`"
            :aria-pressed="i === imageIndex"
            @click="imageIndex = i"
          >
            <img :src="src" alt="" class="absolute inset-[10%] size-[80%] object-contain" />
          </button>
        </div>
      </div>

      <!-- info -->
      <div class="min-w-0">
        <h1 class="text-[18px] leading-[1.9] font-black md:text-[22px]">{{ product.title }}</h1>
        <p v-if="product.subtitle" class="mt-1 text-[12px] text-ink-muted md:text-[13px]" dir="ltr" style="text-align: right">{{ product.subtitle }}</p>
        <div class="mt-4 flex flex-wrap items-center gap-3 text-[13px]">
          <span v-if="product.rating" class="flex items-center gap-1 font-bold"><AppIcon name="star" :size="18" class="text-rating" /> {{ formatNumber(product.rating) }}</span>
          <a href="#reviews" class="rounded-full bg-mist px-3 py-1 text-[12px] text-ink-muted transition hover:text-ink">{{ formatPrice(reviews.length) }} دیدگاه</a>
          <span v-if="product.sold" class="text-[12px] text-ink-muted">{{ formatPrice(product.sold) }} فروش موفق</span>
        </div>
        <dl class="mt-5 space-y-2 border-t border-line pt-5 text-[13px] md:text-[14px]">
          <div v-if="brand" class="flex gap-3"><dt class="w-16 text-ink-muted">برند</dt><dd><RouterLink :to="{ path: '/shop', query: { brand: brand.slug ?? brand.id } }" class="font-bold text-highlight hover:underline">{{ brand.name }}</RouterLink></dd></div>
          <div v-if="category" class="flex gap-3"><dt class="w-16 text-ink-muted">دسته</dt><dd><RouterLink :to="`/shop/${category.slug}`" class="font-bold text-highlight hover:underline">{{ category.title }}</RouterLink></dd></div>
        </dl>

        <fieldset v-if="product.colors?.length" class="mt-6">
          <legend class="text-[14px] font-black">رنگ: <span class="font-medium text-ink-muted">{{ color?.name }}</span></legend>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <label v-for="(c, i) in product.colors" :key="c.name" class="cursor-pointer">
              <input v-model="colorIndex" type="radio" name="product-color" :value="i" class="peer sr-only" />
              <span class="flex h-11 items-center gap-2 rounded-full border-2 ps-1.5 pe-4 text-[13px] transition peer-focus-visible:ring-2 peer-focus-visible:ring-accent" :class="i === colorIndex ? 'border-highlight font-bold' : 'border-line hover:border-ink/25'">
                <span class="size-7 rounded-full ring-1 ring-black/10" :style="{ background: c.hex }" />
                {{ c.name }}
              </span>
            </label>
          </div>
        </fieldset>

        <div v-if="product.specs?.length" class="mt-7">
          <p class="text-[14px] font-black">{{ specsLabel }}</p>
          <dl class="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 2xl:grid-cols-3">
            <div v-for="s in product.specs.slice(0, 6)" :key="s.label" class="rounded-chip bg-mist px-3.5 py-3">
              <dt class="text-[11px] text-ink-muted md:text-[12px]">{{ s.label }}</dt>
              <dd class="mt-1 line-clamp-2 text-[12px] font-bold md:text-[13px]" dir="auto">{{ s.value }}</dd>
            </div>
          </dl>
          <a href="#specs" class="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-highlight hover:underline">مشاهدهٔ همهٔ مشخصات <AppIcon name="chevron-left" :size="14" /></a>
        </div>
      </div>

      <!-- buy box -->
      <aside class="self-start rounded-panel bg-surface p-5 shadow-card ring-1 ring-line/60 lg:col-span-2 xl:sticky xl:top-6 xl:col-span-1" aria-label="خرید">
        <ul class="space-y-3 border-b border-line pb-5 text-[13px]">
          <li v-for="perk in perks" :key="perk.text" class="flex items-center gap-3"><AppIcon :name="perk.icon" :size="20" class="shrink-0 text-highlight" /> {{ perk.text }}</li>
        </ul>
        <template v-if="product.inStock">
          <div class="mt-5 flex items-center justify-between gap-3">
            <span v-if="off" class="rounded-full bg-primary px-2.5 py-0.5 text-[12px] font-black text-on-primary">٪{{ toFaDigits(off) }}</span>
            <span v-if="product.compareAtPrice" class="text-[13px] text-ink-muted line-through">{{ formatPrice(product.compareAtPrice) }}</span>
          </div>
          <p class="mt-2 text-end text-[24px] font-black">{{ formatPrice(product.price) }} <span class="text-[14px] font-bold">تومان</span></p>
          <div class="mt-5 flex gap-2.5">
            <div class="flex h-[52px] items-center rounded-control bg-mist px-1">
              <button type="button" class="grid size-10 place-items-center rounded-chip transition hover:bg-surface" aria-label="افزایش تعداد" :disabled="qty >= 99" @click="step(1)"><AppIcon name="plus" :size="16" /></button>
              <output class="w-8 text-center text-[15px] font-bold" aria-live="polite">{{ formatPrice(qty) }}</output>
              <button type="button" class="grid size-10 place-items-center rounded-chip transition hover:bg-surface disabled:opacity-35" aria-label="کاهش تعداد" :disabled="qty <= 1" @click="step(-1)"><AppIcon name="minus" :size="16" /></button>
            </div>
            <button type="button" class="flex h-[52px] flex-1 items-center justify-center gap-2 rounded-control bg-primary px-3 text-[14px] font-bold whitespace-nowrap text-on-primary transition hover:brightness-95" @click="addToCart">
              <AppIcon :name="inCart ? 'check' : 'cart-plus'" :size="20" />
              {{ inCart ? 'در سبد شماست' : addToCartLabel }}
            </button>
          </div>
          <SmartLink v-if="inCart" :to="cartHref" class="mt-3 flex h-11 items-center justify-center gap-2 rounded-control bg-accent text-[13px] font-bold text-on-accent">
            مشاهدهٔ سبد و ثبت سفارش <AppIcon name="arrow-left" :size="16" />
          </SmartLink>
        </template>
        <div v-else class="mt-5 rounded-card bg-mist p-4 text-center">
          <p class="text-[15px] font-black">این کالا فعلاً ناموجود است</p>
          <a href="#notify" class="mt-3 inline-flex h-10 items-center gap-2 rounded-chip bg-accent px-5 text-[13px] font-bold text-on-accent"><AppIcon name="bell" :size="18" /> موجود شد خبرم کن</a>
        </div>

        <div class="mt-4 grid grid-cols-3 gap-2">
          <button type="button" class="flex h-11 items-center justify-center gap-1.5 rounded-chip text-[12px] font-medium transition" :class="shop.isWished(product.id) ? 'bg-primary-pale text-primary-deep' : 'bg-mist hover:bg-mist-strong'" :aria-pressed="shop.isWished(product.id)" @click="shop.toggleWish(product.id)">
            <AppIcon :name="shop.isWished(product.id) ? 'heart' : 'heart-outline'" :size="18" /> علاقه
          </button>
          <button type="button" class="flex h-11 items-center justify-center gap-1.5 rounded-chip text-[12px] font-medium transition" :class="shop.isCompared(product.id) ? 'bg-accent text-on-accent' : 'bg-mist hover:bg-mist-strong'" :aria-pressed="shop.isCompared(product.id)" @click="toggleCompare">
            <AppIcon name="compare" :size="18" /> مقایسه
          </button>
          <button type="button" class="flex h-11 items-center justify-center gap-1.5 rounded-chip bg-mist text-[12px] font-medium transition hover:bg-mist-strong" @click="share"><AppIcon name="share" :size="17" /> اشتراک</button>
        </div>
        <p class="mt-3 min-h-5 text-center text-[12px] font-medium text-highlight" role="status">
          {{ note }}
          <SmartLink v-if="note.includes('مقایسه') && shop.compareIds.value.length > 1" :to="compareHref" class="underline">مشاهدهٔ مقایسه</SmartLink>
        </p>
      </aside>
    </div>
  </section>
  <section v-else class="page-container py-16 text-center">
    <p class="text-[20px] font-black">محصول پیدا نشد</p>
    <SmartLink to="/shop" class="mt-4 inline-block font-bold text-primary underline">بازگشت به فروشگاه</SmartLink>
  </section>
</template>
