<script setup lang="ts">
import { discountPercent, formatPrice, SmartLink, toFaDigits, useCatalog, useCountdown, useCurrentProduct, useDocumentTitle } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue'
import CountdownBoxes from '@/components/ui/CountdownBoxes.vue'
import MixedText from '@/components/ui/MixedText.vue'
import StarRating from '@/components/ui/StarRating.vue'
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

const images = computed(() => product.value?.images ?? [])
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
/* a colour with its own picture brings that picture forward */
watch(color, (c) => {
  const i = c?.image ? images.value.indexOf(c.image) : -1
  if (i >= 0) imageIndex.value = i
})

const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const reviewCount = computed(() => catalog.value.reviews.filter((r) => r.productId === product.value?.id).length)
const off = computed(() => (product.value ? discountPercent(product.value) : 0))
const onOffer = computed(() => off.value > 0 && !!product.value?.inStock)
const { parts } = useCountdown(() => product.value?.offerEndsAt, { cycleHours: () => 72 })

const warranty = computed(() => product.value?.specs?.find((s) => s.label === 'گارانتی')?.value.replace(/ماهه$/, 'ماه'))
const perkList = computed(() =>
  props.perks.filter((p) => !p.text.includes('{warranty}') || warranty.value).map((p) => ({ ...p, text: p.text.replace('{warranty}', warranty.value ?? '') })),
)
const sold = computed(() => product.value?.sold ?? 0)
const left = computed(() => product.value?.stock ?? 0)
const soldShare = computed(() => (sold.value + left.value ? Math.round((sold.value / (sold.value + left.value)) * 100) : 0))

function flash(text: string) {
  note.value = text
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => (note.value = ''), 2600)
}
onBeforeUnmount(() => clearTimeout(noteTimer))
const maxQty = computed(() => Math.max(1, Math.min(99, product.value?.stock ?? 99)))
function step(d: number) {
  qty.value = Math.min(maxQty.value, Math.max(1, qty.value + d))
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

/* ── zoom dialog ─────────────────────────────────────────────────── */
const zoom = ref(false)
const zoomClose = ref<HTMLButtonElement | null>(null)
let lastFocus: HTMLElement | null = null
async function openZoom() {
  lastFocus = document.activeElement as HTMLElement | null
  zoom.value = true
  document.documentElement.style.overflow = 'hidden'
  await nextTick()
  zoomClose.value?.focus()
}
function closeZoom() {
  zoom.value = false
  document.documentElement.style.overflow = ''
  lastFocus?.focus()
}
function cycle(d: number) {
  const n = images.value.length
  if (n) imageIndex.value = (imageIndex.value + d + n) % n
}
function onZoomKey(e: KeyboardEvent) {
  if (e.key === 'Escape') closeZoom()
  else if (e.key === 'ArrowLeft') cycle(1)
  else if (e.key === 'ArrowRight') cycle(-1)
  else if (e.key === 'Tab') {
    // keep focus inside the dialog
    const nodes = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('button')]
    const i = nodes.indexOf(document.activeElement as HTMLElement)
    e.preventDefault()
    nodes[(i + (e.shiftKey ? -1 : 1) + nodes.length) % nodes.length]?.focus()
  }
}
onBeforeUnmount(() => (document.documentElement.style.overflow = ''))
</script>

<template>
  <section v-if="product" class="page-container">
    <Breadcrumbs :items="[{ label: 'محصولات', href: '/shop' }, ...(category ? [{ label: category.title, href: `/shop/${category.slug}` }] : []), { label: product.title }]" />

    <div class="mt-6 grid gap-7 md:mt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:grid-cols-[minmax(0,400px)_minmax(0,1fr)_minmax(0,310px)] xl:gap-8">
      <!-- gallery -->
      <div class="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <div class="flex gap-3 sm:flex-col">
          <button
            type="button"
            class="grid size-12 place-items-center rounded-control border-[1.5px] border-line-strong transition hover:border-primary hover:text-heading md:size-[52px]"
            aria-label="اشتراک‌گذاری"
            @click="share"
          >
            <AppIcon name="network" :size="24" />
          </button>
          <button
            type="button"
            class="grid size-12 place-items-center rounded-control border-[1.5px] transition md:size-[52px]"
            :class="shop.isWished(product.id) ? 'border-primary text-heading' : 'border-line-strong hover:border-primary hover:text-heading'"
            :aria-pressed="shop.isWished(product.id)"
            :aria-label="shop.isWished(product.id) ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
            @click="shop.toggleWish(product.id)"
          >
            <AppIcon :name="shop.isWished(product.id) ? 'heart' : 'heart-outline'" :size="24" />
          </button>
          <button
            type="button"
            class="grid size-12 place-items-center rounded-control border-[1.5px] transition md:size-[52px]"
            :class="shop.isCompared(product.id) ? 'border-primary bg-primary text-on-primary' : 'border-line-strong hover:border-primary hover:text-heading'"
            :aria-pressed="shop.isCompared(product.id)"
            aria-label="مقایسه"
            @click="toggleCompare"
          >
            <AppIcon name="compare" :size="22" />
          </button>
        </div>
        <div class="min-w-0 flex-1">
          <div class="relative overflow-hidden rounded-card border-[1.5px] border-line bg-surface">
            <button type="button" class="absolute top-4 left-4 z-10 grid size-9 place-items-center rounded-[10px] bg-mist text-ink/70 transition hover:bg-mist-strong" aria-label="بزرگ‌نمایی تصویر" @click="openZoom">
              <AppIcon name="zoom-in" :size="20" />
            </button>
            <button type="button" class="relative block aspect-square w-full cursor-zoom-in" :aria-label="`نمایش بزرگ ${product.title}`" tabindex="-1" @click="openZoom">
              <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-95" leave-active-class="transition duration-150" leave-to-class="opacity-0">
                <img :key="images[imageIndex]" :src="images[imageIndex]" :alt="product.title" class="absolute inset-[9%] size-[82%] object-contain" :class="!product.inStock && 'opacity-60 grayscale'" />
              </Transition>
            </button>
          </div>
          <div v-if="images.length > 1" class="mt-4 grid max-w-[360px] grid-cols-4 gap-3 md:mt-5">
            <button
              v-for="(src, i) in images"
              :key="src"
              type="button"
              class="relative aspect-square rounded-control border-[1.5px] bg-surface transition"
              :class="i === imageIndex ? 'border-ink' : 'border-line-strong hover:border-ink/40'"
              :aria-label="`تصویر ${toFaDigits(i + 1)}`"
              :aria-pressed="i === imageIndex"
              @click="imageIndex = i"
            >
              <img :src="src" alt="" class="absolute inset-[12%] size-[76%] object-contain" />
            </button>
          </div>
        </div>
      </div>

      <!-- summary -->
      <div class="min-w-0">
        <h1 class="text-[18px] leading-[1.75] font-black md:text-[22px]"><MixedText :text="product.title" /></h1>
        <p v-if="product.subtitle" class="latin-digits mt-1 text-[12px] text-ink-muted md:text-[13px]" dir="ltr" style="text-align: right">{{ product.subtitle }}</p>
        <a href="#reviews" class="mt-4 inline-flex items-center gap-3 text-[13px] text-ink/70 hover:text-heading">
          <StarRating :value="product.rating ?? 0" :size="20" />
          ({{ toFaDigits(reviewCount) }} نظر)
        </a>

        <dl v-if="product.specs?.length" class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-8">
          <div v-for="s in product.specs.slice(0, 6)" :key="s.label" class="rounded-control border-[1.5px] border-line px-4 py-3.5 md:py-4">
            <dt class="text-[11.5px] text-ink/70 md:text-[12.5px]">{{ s.label }}:</dt>
            <dd class="mt-2 line-clamp-2 text-[12.5px] font-bold md:text-[13.5px]" dir="auto">{{ s.value }}</dd>
          </div>
        </dl>
        <a href="#specs" class="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-heading hover:underline">همهٔ مشخصات <AppIcon name="chevron-left" :size="14" /></a>

        <ul class="mt-6 space-y-3.5 text-[13px] md:mt-8">
          <li class="flex items-center gap-2.5">
            <AppIcon :name="product.inStock ? 'check-circle' : 'close'" :size="22" :class="product.inStock ? 'text-success' : 'text-heading'" />
            <span v-if="product.inStock">موجود در انبار: {{ product.stock !== undefined ? `${toFaDigits(product.stock)} عدد` : 'بله' }}</span>
            <span v-else class="font-bold text-heading">فعلاً ناموجود</span>
          </li>
          <li v-if="product.sold" class="flex items-center gap-2.5"><AppIcon name="cart-solid" :size="22" class="text-heading/70" /> +{{ formatPrice(product.sold) }} نفر از مشتریان این محصول را خریداری کرده‌اند</li>
          <li v-if="priceNote" class="flex items-center gap-2.5"><AppIcon name="refresh-solid" :size="22" class="text-heading" /> {{ priceNote }}</li>
        </ul>
      </div>

      <!-- buy box -->
      <aside class="self-start rounded-card bg-surface p-4 shadow-card ring-1 ring-line/60 lg:col-span-2 xl:sticky xl:top-6 xl:col-span-1" aria-label="خرید">
        <div v-if="onOffer" class="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-[16px] bg-primary px-3 py-2.5 text-on-primary">
          <span class="text-[12px] font-black whitespace-nowrap">{{ offerLabel }}</span>
          <CountdownBoxes :parts="parts" tone="light" show-days />
        </div>
        <ul class="space-y-3 px-1 text-[13px]">
          <li v-for="perk in perkList" :key="perk.text" class="flex items-center gap-2.5">
            <AppIcon :name="perk.icon" :size="20" class="shrink-0" :class="perk.icon === 'check-circle' ? 'text-success' : 'text-heading'" />
            {{ perk.text }}
          </li>
        </ul>

        <fieldset v-if="product.colors?.length" class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line px-1 pt-5">
          <legend class="float-right me-1 text-[13px]">رنگ: <span class="font-bold">{{ color?.name }}</span></legend>
          <div class="flex gap-2.5">
            <label v-for="(c, i) in product.colors" :key="c.name" class="cursor-pointer" :title="c.name">
              <input v-model="colorIndex" type="radio" name="product-color" :value="i" class="peer sr-only" :aria-label="c.name" />
              <span
                class="grid size-10 place-items-center rounded-full ring-1 ring-black/10 transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2"
                :style="{ background: c.hex }"
              >
                <AppIcon v-if="i === colorIndex" name="check" :size="20" class="text-white mix-blend-difference" />
              </span>
            </label>
          </div>
        </fieldset>

        <div v-if="onOffer && product.stock !== undefined" class="mt-5 px-1">
          <div class="h-1.5 overflow-hidden rounded-full bg-mist-strong" role="progressbar" :aria-valuenow="soldShare" aria-valuemin="0" aria-valuemax="100" aria-label="درصد فروش رفته">
            <div class="h-full rounded-full bg-primary" :style="{ width: `${Math.max(8, soldShare)}%` }" />
          </div>
          <div class="mt-2 flex justify-between text-[11.5px] text-ink/80">
            <span>تعداد فروش: {{ toFaDigits(sold) }}</span>
            <span>باقیمانده: {{ toFaDigits(left) }}</span>
          </div>
        </div>

        <template v-if="product.inStock">
          <div class="mt-5 flex items-end justify-between gap-3 px-1">
            <span class="pb-1 text-[13px]">قیمت:</span>
            <div class="flex items-stretch gap-1">
              <div class="flex flex-col items-start">
                <span v-if="off" class="flex items-center gap-1.5">
                  <span class="rounded-full bg-primary px-1.5 text-[11px] leading-[1.6] font-bold text-on-primary">٪{{ toFaDigits(off) }}</span>
                  <del class="text-[12px] text-ink-muted">{{ formatPrice(product.compareAtPrice!) }}</del>
                </span>
                <span class="text-[19px] leading-tight font-black text-heading md:text-[21px]">{{ formatPrice(product.price) }}</span>
              </div>
              <span class="rotate-180 text-[10px] leading-none text-ink-muted [writing-mode:vertical-rl]">تومان</span>
            </div>
          </div>
          <div class="mt-5 flex gap-2.5">
            <div class="flex h-11 shrink-0 items-center rounded-full border-[1.5px] border-line-strong px-1">
              <button type="button" class="grid size-9 place-items-center rounded-full transition hover:bg-mist disabled:opacity-35" aria-label="افزایش تعداد" :disabled="qty >= maxQty" @click="step(1)"><AppIcon name="plus" :size="15" /></button>
              <output class="w-6 text-center text-[14px] font-bold" aria-live="polite">{{ toFaDigits(qty) }}</output>
              <button type="button" class="grid size-9 place-items-center rounded-full transition hover:bg-mist disabled:opacity-35" aria-label="کاهش تعداد" :disabled="qty <= 1" @click="step(-1)"><AppIcon name="minus" :size="15" /></button>
            </div>
            <button type="button" class="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 text-[13px] font-bold whitespace-nowrap text-on-primary shadow-glow transition hover:bg-primary-deep" @click="addToCart">
              <AppIcon v-if="inCart" name="check" :size="18" />
              {{ inCart ? 'در سبد شماست' : addToCartLabel }}
            </button>
          </div>
          <SmartLink v-if="inCart" :to="cartHref" class="mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-mist text-[13px] font-bold transition hover:bg-mist-strong">
            مشاهدهٔ سبد و ثبت سفارش <AppIcon name="arrow-left" :size="16" />
          </SmartLink>
        </template>
        <div v-else class="mt-5 rounded-control bg-mist p-4 text-center">
          <p class="text-[14px] font-black">این کالا فعلاً ناموجود است</p>
          <a href="#notify" class="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-bold text-on-primary"><AppIcon name="bell" :size="18" /> موجود شد خبرم کن</a>
        </div>
        <p class="mt-3 min-h-5 text-center text-[12px] font-medium text-heading" role="status">
          {{ note }}
          <SmartLink v-if="note.includes('مقایسه') && shop.compareIds.value.length > 1" :to="compareHref" class="underline">مشاهدهٔ مقایسه</SmartLink>
        </p>
      </aside>
    </div>

    <!-- zoom -->
    <Teleport to="body">
      <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
        <div v-if="zoom" class="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true" :aria-label="product.title" @click.self="closeZoom" @keydown="onZoomKey">
          <div class="relative w-full max-w-[min(90vh,820px)] rounded-panel bg-surface p-4 md:p-8">
            <img :src="images[imageIndex]" :alt="product.title" class="aspect-square w-full object-contain" />
            <button ref="zoomClose" type="button" class="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-mist" aria-label="بستن" @click="closeZoom"><AppIcon name="close" :size="20" /></button>
            <template v-if="images.length > 1">
              <button type="button" class="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-mist" aria-label="تصویر قبلی" @click="cycle(-1)"><AppIcon name="chevron-right" :size="22" /></button>
              <button type="button" class="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-mist" aria-label="تصویر بعدی" @click="cycle(1)"><AppIcon name="chevron-left" :size="22" /></button>
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
  <section v-else class="page-container py-16 text-center">
    <p class="text-[20px] font-black">محصول پیدا نشد</p>
    <SmartLink to="/shop" class="mt-4 inline-block font-bold text-heading underline">بازگشت به فروشگاه</SmartLink>
  </section>
</template>
