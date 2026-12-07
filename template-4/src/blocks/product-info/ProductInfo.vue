<script setup lang="ts">
import MixedText from '@/components/ui/MixedText.vue'
import { formatDate, formatNumber, isIranMobile, toFaDigits, useCatalog, useCurrentProduct, type Review } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import StarRating from '@/components/ui/StarRating.vue'
import type { ProductInfoProps } from '.'

const props = defineProps<ProductInfoProps>()
const uid = useId()
const product = useCurrentProduct()
const catalog = useCatalog()
const root = ref<HTMLElement | null>(null)

type Tab = 'intro' | 'specs' | 'reviews'
const tabs: Array<{ id: Tab; label: string }> = [
  { id: 'intro', label: 'توضیحات' },
  { id: 'specs', label: 'مشخصات محصول' },
  { id: 'reviews', label: 'نظرات کاربران' },
]
const tab = ref<Tab>('intro')
function onTabKey(e: KeyboardEvent) {
  const i = tabs.findIndex((t) => t.id === tab.value)
  const d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0 // RTL
  if (!d) return
  e.preventDefault()
  tab.value = tabs[(i + d + tabs.length) % tabs.length]!.id
  nextTick(() => document.getElementById(`${uid}-${tab.value}`)?.focus())
}

/* reviews added in this visit (a real store posts them for moderation) */
const added = reactive<Record<string, Review[]>>({})
const pid = computed(() => product.value?.id ?? '')
const reviews = computed(() => [...(added[pid.value] ?? []), ...catalog.value.reviews.filter((r) => r.productId === pid.value)])
const average = computed(() => (reviews.value.length ? reviews.value.reduce((s, r) => s + r.rating, 0) / reviews.value.length : product.value?.rating ?? 0))
const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const brand = computed(() => catalog.value.brands.find((b) => b.id === product.value?.brandId))
const specs = computed(() => [
  ...(product.value?.specs ?? []),
  ...(brand.value ? [{ label: 'برند', value: brand.value.name }] : []),
  ...(category.value ? [{ label: 'دسته‌بندی', value: category.value.title }] : []),
  ...(product.value?.colors?.length ? [{ label: 'رنگ‌ها', value: product.value.colors.map((c) => c.name).join('، ') }] : []),
])

/* ── review form ─────────────────────────────────────────────────── */
type Recommend = 'yes' | 'no' | 'none'
const recommendOptions: Array<{ value: Recommend; label: string }> = [
  { value: 'yes', label: 'بله، پیشنهاد میکنم' },
  { value: 'no', label: 'خیر، پیشنهاد نمیکنم' },
  { value: 'none', label: 'نظری ندارم' },
]
const blankScores = () => Object.fromEntries(props.criteria.map((c) => [c, 4])) as Record<string, number>
const form = reactive({ recommend: 'yes' as Recommend, scores: blankScores(), rating: 0, name: '', phone: '', text: '' })
const errors = reactive({ rating: '', name: '', phone: '', text: '' })
const done = ref(false)
const formEl = ref<HTMLFormElement | null>(null)

function submitReview() {
  errors.rating = form.rating ? '' : 'امتیاز خود را انتخاب کنید.'
  errors.name = form.name.trim().length >= 2 ? '' : 'نام خود را وارد کنید.'
  errors.phone = isIranMobile(form.phone) ? '' : 'شماره موبایل معتبر نیست.'
  errors.text = form.text.trim().length >= 10 ? '' : 'متن نظر را کامل‌تر بنویسید.'
  const first = (['rating', 'name', 'phone', 'text'] as const).find((k) => errors[k])
  if (first) {
    formEl.value?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
    return
  }
  ;(added[pid.value] ??= []).unshift({
    id: `local-${Date.now()}`,
    author: form.name.trim(),
    text: form.text.trim(),
    rating: form.rating,
    date: new Date().toISOString(),
    productId: pid.value,
    recommend: form.recommend === 'none' ? undefined : form.recommend === 'yes',
    scores: { ...form.scores },
    role: 'نظر شما',
  })
  Object.assign(form, { recommend: 'yes', scores: blankScores(), rating: 0, name: '', phone: '', text: '' })
  done.value = true
}
watch(pid, () => {
  tab.value = 'intro'
  done.value = false
})
watch(
  () => props.criteria,
  () => (form.scores = blankScores()),
)

/* #specs / #reviews links from the product summary open the matching tab */
async function fromHash() {
  const id = window.location.hash.slice(1)
  const map: Record<string, Tab> = { specs: 'specs', reviews: 'reviews', intro: 'intro' }
  if (!map[id]) return
  tab.value = map[id]
  await nextTick()
  root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
onMounted(() => {
  window.addEventListener('hashchange', fromHash)
  fromHash()
})
onBeforeUnmount(() => window.removeEventListener('hashchange', fromHash))
</script>

<template>
  <section v-if="product" ref="root" class="page-container scroll-mt-6">
    <span id="specs" class="sr-only" /><span id="reviews" class="sr-only" />
    <div class="scrollbar-none flex h-14 items-center justify-start gap-6 overflow-x-auto rounded-[18px] bg-mist px-5 sm:justify-center sm:gap-14 md:h-[72px] md:gap-[100px]" role="tablist" aria-label="اطلاعات محصول" @keydown="onTabKey">
      <button
        v-for="t in tabs"
        :id="`${uid}-${t.id}`"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="tab === t.id"
        :aria-controls="`${uid}-panel`"
        :tabindex="tab === t.id ? 0 : -1"
        class="shrink-0 text-[14px] whitespace-nowrap transition md:text-[16px]"
        :class="tab === t.id ? 'font-bold text-heading' : 'text-ink/70 hover:text-ink'"
        @click="tab = t.id"
      >
        {{ t.label }}<span v-if="t.id === 'reviews' && reviews.length" class="ms-1 text-[12px]">({{ toFaDigits(reviews.length) }})</span>
      </button>
    </div>

    <div :id="`${uid}-panel`" role="tabpanel" :aria-labelledby="`${uid}-${tab}`" class="pt-7 md:pt-12">
      <!-- description -->
      <div v-if="tab === 'intro'" class="max-w-4xl">
        <h2 class="text-[16px] font-black md:text-[18px]">معرفی <MixedText :text="product.title" /></h2>
        <p class="mt-4 text-justify text-[14px] leading-[2.2] text-ink/80 md:text-[15px]">{{ product.description }}</p>
        <ul class="mt-6 space-y-2.5">
          <li v-for="n in buyingNotes" :key="n" class="flex items-start gap-3 text-[13px] leading-[2] md:text-[14px]"><AppIcon name="check" :size="18" class="mt-1 shrink-0 text-heading" /> {{ n }}</li>
        </ul>
      </div>

      <!-- specs -->
      <dl v-else-if="tab === 'specs'" class="max-w-4xl overflow-hidden rounded-card ring-1 ring-line">
        <div v-for="(s, i) in specs" :key="s.label" class="grid grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-4 px-4 py-3.5 text-[13px] md:px-6 md:text-[14px]" :class="i % 2 ? 'bg-surface' : 'bg-mist'">
          <dt class="text-ink/70">{{ s.label }}</dt>
          <dd class="font-medium" dir="auto">{{ s.value }}</dd>
        </div>
      </dl>

      <!-- reviews -->
      <div v-else>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
          <span class="text-[22px] font-black">{{ formatNumber(average) }}</span>
          <StarRating :value="average" :size="18" />
          <span class="text-ink-muted">بر اساس {{ toFaDigits(reviews.length) }} نظر</span>
        </div>

        <ul v-if="reviews.length" class="mt-4">
          <li v-for="r in reviews" :key="r.id" class="grid gap-4 border-b border-line py-7 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 xl:grid-cols-[200px_minmax(0,1fr)_200px] xl:gap-12">
            <div>
              <p class="text-[13px] text-ink/70">
                <span class="font-bold text-ink">{{ r.author }}</span> ـ {{ r.date ? formatDate(r.date) : '' }}
              </p>
              <span v-if="r.recommend === true" class="mt-3 inline-block rounded-[8px] bg-success-pale px-2.5 py-1 text-[11.5px] text-success ring-1 ring-success/30">این محصول را پیشنهاد میکنم</span>
              <span v-else-if="r.recommend === false" class="mt-3 inline-block rounded-[8px] bg-accent-pale px-2.5 py-1 text-[11.5px] text-accent-deep ring-1 ring-accent/25">این محصول را پیشنهاد نمیکنم</span>
              <StarRating :value="r.rating" :size="17" class="mt-3 flex" />
            </div>
            <p class="text-[13px] leading-[2.2] text-ink/80 md:text-[14px]">
              <span v-if="r.role" class="mb-1 block text-[11.5px] font-bold text-heading">{{ r.role }}</span>
              {{ r.text }}
            </p>
            <dl v-if="r.scores" class="grid content-start gap-2.5 md:col-start-2 xl:col-start-auto">
              <div v-for="(v, k) in r.scores" :key="k" class="grid grid-cols-[64px_1fr] items-center gap-3 text-[12px]">
                <dt class="font-bold">{{ k }}</dt>
                <dd class="h-1.5 overflow-hidden rounded-full bg-mist-strong" :aria-label="`${v} از ۵`">
                  <span class="block h-full rounded-full bg-primary" :style="{ width: `${(v / 5) * 100}%` }" />
                </dd>
              </div>
            </dl>
          </li>
        </ul>
        <p v-else class="mt-6 rounded-card bg-mist p-6 text-center text-[14px] text-ink-muted">هنوز نظری برای این محصول ثبت نشده است؛ اولین نفر باشید.</p>

        <!-- write a review -->
        <form ref="formEl" class="mt-10 md:mt-14" novalidate @submit.prevent="submitReview">
          <h3 class="text-[16px] font-black md:text-[18px]">نظر خود را بنویسید</h3>
          <div class="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
            <fieldset>
              <legend class="text-[14px] md:text-[15px]">آیا خرید این محصول را پیشنهاد میکنید؟</legend>
              <div class="mt-5 flex flex-col items-start gap-3">
                <label v-for="o in recommendOptions" :key="o.value" class="cursor-pointer">
                  <input v-model="form.recommend" type="radio" name="review-recommend" :value="o.value" class="peer sr-only" />
                  <span
                    class="inline-block rounded-[8px] px-3 py-1.5 text-[12.5px] transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary"
                    :class="form.recommend === o.value ? (o.value === 'no' ? 'bg-primary-pale/60 text-heading ring-1 ring-primary/30' : 'bg-success-pale text-success ring-1 ring-success/30') : 'text-ink/70 hover:bg-mist'"
                    >{{ o.label }}</span
                  >
                </label>
              </div>
            </fieldset>
            <fieldset>
              <legend class="sr-only">امتیاز معیارها</legend>
              <div class="grid gap-4">
                <label v-for="c in criteria" :key="c" class="grid grid-cols-[80px_1fr_28px] items-center gap-3 text-[13px] font-bold">
                  {{ c }}
                  <input v-model.number="form.scores[c]" type="range" min="0" max="5" step="0.5" class="score-range" :style="{ '--fill': `${((form.scores[c] ?? 0) / 5) * 100}%` }" :aria-label="`امتیاز ${c}`" />
                  <span class="text-[12px] font-medium text-ink-muted">{{ toFaDigits(form.scores[c] ?? 0) }}</span>
                </label>
              </div>
            </fieldset>
          </div>

          <fieldset class="mt-8">
            <legend class="text-[13px]">امتیاز کلی شما <span class="text-heading">*</span></legend>
            <div class="mt-2 flex gap-1.5" data-field="rating" tabindex="-1">
              <label v-for="s in 5" :key="s" class="cursor-pointer">
                <input v-model="form.rating" type="radio" name="review-rating" :value="s" class="peer sr-only" :aria-label="`${s} ستاره`" />
                <AppIcon :name="s <= form.rating ? 'star' : 'star-outline'" :size="28" class="text-rating transition hover:scale-110 peer-focus-visible:rounded peer-focus-visible:ring-2 peer-focus-visible:ring-primary" />
              </label>
            </div>
            <p v-if="errors.rating" class="mt-1 text-[12px] text-heading">{{ errors.rating }}</p>
          </fieldset>

          <div class="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
            <div>
              <input v-model="form.name" data-field="name" type="text" autocomplete="name" class="field-control rounded-full" placeholder="نام خود را وارد کنید*" aria-label="نام" :aria-invalid="!!errors.name" />
              <p v-if="errors.name" class="mt-1 ps-4 text-[12px] text-heading">{{ errors.name }}</p>
            </div>
            <div>
              <input v-model="form.phone" data-field="phone" type="tel" inputmode="tel" autocomplete="tel" class="field-control rounded-full" placeholder="شماره خود را وارد کنید*" aria-label="شماره موبایل" :aria-invalid="!!errors.phone" />
              <p v-if="errors.phone" class="mt-1 ps-4 text-[12px] text-heading">{{ errors.phone }}</p>
            </div>
            <div class="md:col-span-2">
              <textarea v-model="form.text" data-field="text" rows="4" class="field-control resize-y" placeholder="نظر خود را دربارهٔ این محصول بنویسید*" aria-label="متن نظر" :aria-invalid="!!errors.text" />
              <p v-if="errors.text" class="mt-1 ps-4 text-[12px] text-heading">{{ errors.text }}</p>
            </div>
          </div>
          <div class="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" class="h-12 rounded-full bg-primary px-10 text-[14px] font-bold text-on-primary shadow-glow transition hover:bg-primary-deep">ثبت نظر</button>
            <p v-if="done" class="text-[13px] font-medium text-success" role="status">نظر شما ثبت شد؛ از همراهی‌تان ممنونیم.</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.score-range {
  appearance: none;
  height: 6px;
  border-radius: 999px;
  /* RTL: the filled part runs from the right */
  background: linear-gradient(to left, var(--theme-primary) var(--fill), var(--color-mist-strong) var(--fill));
  cursor: pointer;
}
.score-range::-webkit-slider-thumb {
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--theme-primary);
  border: 3px solid var(--theme-surface);
  box-shadow: 0 0 0 1px var(--theme-primary);
}
.score-range::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: var(--theme-primary);
  border: 3px solid var(--theme-surface);
}
.score-range:focus-visible {
  outline: 2px solid var(--theme-primary);
  outline-offset: 4px;
}
</style>
