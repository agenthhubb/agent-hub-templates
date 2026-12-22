<script setup lang="ts">
import { discountPercent, formatPrice, SmartLink, toFaDigits, useCatalog, useCurrentProduct, useDocumentTitle } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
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
const note = ref('')
let noteTimer: ReturnType<typeof setTimeout> | undefined

const images = computed(() => product.value?.images ?? [])
const color = computed(() => product.value?.colors?.[colorIndex.value])
const key = computed(() => (product.value ? cartKey(product.value.id, color.value?.name) : ''))
const qty = computed(() => (key.value ? shop.quantity(key.value) : 0))
watch(
  () => product.value?.id,
  () => {
    imageIndex.value = 0
    colorIndex.value = 0
  },
  { immediate: true },
)
watch(color, (c) => {
  const i = c?.image ? images.value.indexOf(c.image) : -1
  if (i >= 0) imageIndex.value = i
})

/* breadcrumb: shop › parent category › subcategory › product */
const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const parent = computed(() => catalog.value.categories.find((c) => c.id === category.value?.parentId))
const crumbs = computed(() => [
  { label: props.shopLabel, href: '/shop' },
  ...(parent.value ? [{ label: parent.value.title, href: `/shop/${parent.value.slug}` }] : []),
  ...(category.value ? [{ label: category.value.title, href: `/shop/${category.value.slug}` }] : []),
])
const reviews = computed(() => catalog.value.reviews.filter((r) => r.productId === product.value?.id))
const rating = computed(() => (reviews.value.length ? reviews.value.reduce((s, r) => s + r.rating, 0) / reviews.value.length : product.value?.rating ?? 0))
const off = computed(() => (product.value ? discountPercent(product.value) : 0))
const wished = computed(() => !!product.value && shop.isWished(product.value.id))

/** «بیش از ۲ سال» / «۸ ماه»: how long the stock on sale stays good */
const expiry = computed(() => {
  const iso = product.value?.expiresAt
  if (!iso) return ''
  const months = Math.floor((new Date(iso).getTime() - Date.now()) / (30.44 * 864e5))
  if (months <= 0) return 'رو به اتمام'
  if (months >= 12) return `بیش از ${toFaDigits(Math.floor(months / 12))} سال`
  return `${toFaDigits(months)} ماه`
})

function flash(text: string) {
  note.value = text
  clearTimeout(noteTimer)
  noteTimer = setTimeout(() => (note.value = ''), 2600)
}
onBeforeUnmount(() => clearTimeout(noteTimer))
const maxQty = computed(() => Math.max(1, Math.min(99, product.value?.stock ?? 99)))
function addToCart() {
  if (!product.value?.inStock) return
  shop.setQuantity(key.value, 1)
  flash('به سبد خرید اضافه شد')
}
const step = (d: number) => shop.setQuantity(key.value, Math.min(maxQty.value, Math.max(0, qty.value + d)))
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
    <nav class="text-[13px] text-ink/75 md:text-[14.5px]" aria-label="مسیر">
      <ol class="flex flex-wrap items-center gap-x-2.5 gap-y-1 md:gap-x-4">
        <template v-for="c in crumbs" :key="c.href">
          <li><SmartLink :to="c.href" class="transition hover:text-primary">{{ c.label }}</SmartLink></li>
          <li aria-hidden="true"><AppIcon name="chevron-left" :size="14" class="text-ink/60" /></li>
        </template>
        <li class="line-clamp-1 font-medium text-heading" aria-current="page"><MixedText :text="product.title" /></li>
      </ol>
    </nav>

    <div class="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 md:mt-7 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] xl:gap-6">
      <!-- gallery -->
      <div class="relative flex flex-col-reverse gap-4 rounded-panel bg-surface p-4 sm:flex-row sm:p-6 xl:p-8">
        <div v-if="images.length > 1" class="flex justify-center gap-3 sm:flex-col sm:justify-center md:gap-4" role="group" aria-label="تصاویر محصول">
          <button
            v-for="(src, i) in images"
            :key="src"
            type="button"
            class="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border-2 bg-surface p-2 transition md:size-[5.25rem]"
            :class="i === imageIndex ? 'border-mint-deep' : 'border-mint-line hover:border-mint-deep'"
            :aria-label="`تصویر ${toFaDigits(i + 1)}`"
            :aria-pressed="i === imageIndex"
            @click="imageIndex = i"
          >
            <img :src="src" alt="" class="size-full object-contain" />
          </button>
        </div>
        <div class="relative min-w-0 flex-1">
          <span v-if="off" class="absolute top-0 left-0 z-10 grid h-8 min-w-[4.25rem] place-items-center rounded-full bg-mint px-3 text-[13.5px] font-bold text-badge md:h-9 md:text-[15px]">{{ toFaDigits(off) }}%</span>
          <button type="button" class="relative mx-auto block aspect-square w-full max-w-[30rem] cursor-zoom-in" :aria-label="`نمایش بزرگ ${product.title}`" @click="openZoom">
            <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-95" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <img :key="images[imageIndex]" :src="images[imageIndex]" :alt="product.title" class="absolute inset-[6%] size-[88%] object-contain" :class="!product.inStock && 'opacity-60 grayscale'" />
            </Transition>
          </button>
          <div class="absolute bottom-0 left-0 flex gap-2">
            <button type="button" class="grid size-10 place-items-center rounded-full bg-mist text-ink/80 transition hover:bg-mint hover:text-badge" aria-label="اشتراک‌گذاری" @click="share"><AppIcon name="share" :size="19" /></button>
            <button
              type="button"
              class="grid size-10 place-items-center rounded-full transition"
              :class="shop.isCompared(product.id) ? 'bg-mint text-badge' : 'bg-mist text-ink/80 hover:bg-mint hover:text-badge'"
              :aria-pressed="shop.isCompared(product.id)"
              aria-label="مقایسه"
              @click="toggleCompare"
            >
              <AppIcon name="compare" :size="19" />
            </button>
          </div>
        </div>
      </div>

      <!-- info card -->
      <aside class="flex flex-col rounded-panel bg-surface p-5 sm:p-7 xl:px-10 xl:py-9">
        <div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div class="min-w-0 flex-1 basis-60">
            <h1 class="flex items-start gap-2.5 text-[20px] leading-[1.6] font-black text-heading md:text-[24px] xl:text-[26px]">
              <span class="mt-[0.62em] size-2.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <MixedText :text="product.title" />
            </h1>
            <p v-if="product.subtitle" dir="ltr" class="latin-digits mt-1.5 text-end text-[13px] text-ink/80 md:text-[14px]">{{ product.subtitle }}</p>
          </div>
          <div v-if="product.inStock" class="flex items-center gap-1.5">
            <div class="flex flex-col items-end">
              <span class="text-[22px] leading-tight font-black text-ink md:text-[26px]">{{ formatPrice(product.price) }}</span>
              <del v-if="off" class="text-[14px] text-smoke md:text-[16px]">{{ formatPrice(product.compareAtPrice!) }}</del>
            </div>
            <span class="rotate-180 text-[13px] leading-none text-smoke [writing-mode:vertical-rl] md:text-[14px]">تومان</span>
          </div>
          <span v-else class="rounded-full bg-mist-strong px-4 py-2 text-[13px] font-bold text-ink-muted">ناموجود</span>
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-4 md:mt-6">
          <p v-if="expiry" class="text-[14px] text-ink md:text-[15px]">{{ expiryLabel }}: <b class="font-medium text-primary">{{ expiry }}</b></p>
          <SmartLink to="#reviews" class="flex items-center gap-2 text-[12.5px] text-ink/70 transition hover:text-primary">
            <StarRating :value="rating" :size="22" />
            <span>({{ toFaDigits(reviews.length) }} نظر)</span>
          </SmartLink>
        </div>

        <ul v-if="product.highlights?.length" class="mt-5 space-y-2.5 text-[13.5px] leading-[1.9] text-ink md:mt-6 md:text-[15px]">
          <li v-for="h in product.highlights" :key="h" class="flex gap-3"><span class="mt-[0.8em] size-[5px] shrink-0 rounded-full bg-ink" aria-hidden="true" /><MixedText :text="h" /></li>
        </ul>

        <div v-if="product.colors?.length" class="mt-6">
          <p class="text-[13px] text-ink/80">رنگ: <b class="font-bold text-heading">{{ color?.name }}</b></p>
          <div class="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="انتخاب رنگ">
            <button
              v-for="(c, i) in product.colors"
              :key="c.name"
              type="button"
              role="radio"
              :aria-checked="i === colorIndex"
              :aria-label="c.name"
              class="grid size-10 place-items-center rounded-full border-2 transition"
              :class="i === colorIndex ? 'border-primary' : 'border-line hover:border-mint-deep'"
              @click="colorIndex = i"
            >
              <span class="size-7 rounded-full ring-1 ring-black/10" :style="{ backgroundColor: c.hex }" />
            </button>
          </div>
        </div>

        <div class="mt-auto pt-7">
          <div class="flex items-center gap-3">
            <template v-if="product.inStock">
              <button
                v-if="!qty"
                type="button"
                class="flex h-[52px] flex-1 items-center justify-center gap-3 rounded-full bg-primary text-[15px] font-medium text-on-primary shadow-glow transition hover:bg-primary-deep active:scale-[0.99] md:h-14 md:text-[16px]"
                @click="addToCart"
              >
                <AppIcon name="bag" :size="22" /> {{ addToCartLabel }}
              </button>
              <div v-else class="flex h-[52px] min-w-0 flex-1 items-center gap-2 md:h-14">
                <div class="flex h-full shrink-0 items-center rounded-full bg-primary-pale px-1 ring-1 ring-primary/30 min-[360px]:px-1.5">
                  <button type="button" class="grid size-9 place-items-center rounded-full text-primary transition hover:bg-surface disabled:opacity-40 min-[360px]:size-10" :disabled="qty >= maxQty" aria-label="افزایش تعداد" @click="step(1)"><AppIcon name="plus" :size="18" /></button>
                  <span class="w-7 text-center text-[16px] font-black text-heading min-[360px]:w-9" aria-live="polite">{{ toFaDigits(qty) }}</span>
                  <button type="button" class="grid size-9 place-items-center rounded-full text-primary transition hover:bg-surface min-[360px]:size-10" :aria-label="qty > 1 ? 'کاهش تعداد' : 'حذف از سبد'" @click="step(-1)"><AppIcon :name="qty > 1 ? 'minus' : 'trash'" :size="18" /></button>
                </div>
                <SmartLink :to="cartHref" class="flex h-full min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-3 text-[13px] font-medium whitespace-nowrap text-on-primary transition hover:bg-primary-deep min-[360px]:px-4 min-[360px]:text-[14px]">مشاهدهٔ سبد <AppIcon name="arrow-left" :size="17" class="max-[359px]:hidden" /></SmartLink>
              </div>
            </template>
            <SmartLink v-else :to="notifyHref" class="flex h-[52px] flex-1 items-center justify-center gap-3 rounded-full bg-accent text-[15px] font-medium text-on-accent transition hover:bg-accent-deep md:h-14">
              <AppIcon name="bell" :size="20" /> موجود شد خبرم کن
            </SmartLink>
            <button
              type="button"
              class="grid size-[52px] shrink-0 place-items-center rounded-full bg-mint text-heading transition hover:bg-mint-deep md:size-14"
              :class="wished && 'text-primary'"
              :aria-pressed="wished"
              :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
              @click="shop.toggleWish(product.id)"
            >
              <AppIcon name="heart" :size="22" />
            </button>
          </div>
          <p class="mt-3 min-h-5 text-center text-[12.5px] font-medium text-primary" role="status">
            {{ note }}
            <SmartLink v-if="note.includes('مقایسه') && shop.compareIds.value.length > 1" :to="compareHref" class="underline">مشاهدهٔ مقایسه</SmartLink>
          </p>
        </div>
      </aside>
    </div>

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
    <SmartLink to="/shop" class="mt-4 inline-block font-bold text-primary underline">بازگشت به فروشگاه</SmartLink>
  </section>
</template>
