<script setup lang="ts">
import { formatDayMonth, formatNumber, formatPrice, toFaDigits, useCatalog, useCurrentProduct, type Review } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import StarRating from '@/components/ui/StarRating.vue'
import type { ProductInfoProps } from '.'

defineProps<ProductInfoProps>()
const uid = useId()
const product = useCurrentProduct()
const catalog = useCatalog()
const root = ref<HTMLElement | null>(null)

type Tab = 'intro' | 'specs' | 'reviews' | 'questions'
const tabs: Array<{ id: Tab; label: string }> = [
  { id: 'intro', label: 'معرفی' },
  { id: 'specs', label: 'مشخصات' },
  { id: 'reviews', label: 'دیدگاه ها' },
  { id: 'questions', label: 'پرسش ها' },
]
const tab = ref<Tab>('intro')

/* reviews & questions added in this visit (a real store posts them for moderation) */
const added = reactive<Record<string, Review[]>>({})
const asked = reactive<Record<string, Array<{ question: string; author: string }>>>({})
const pid = computed(() => product.value?.id ?? '')
const reviews = computed(() => [...(added[pid.value] ?? []), ...catalog.value.reviews.filter((r) => r.productId === pid.value)])
const average = computed(() => (reviews.value.length ? reviews.value.reduce((s, r) => s + r.rating, 0) / reviews.value.length : product.value?.rating ?? 0))
const bars = computed(() => [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.value.filter((r) => r.rating === star).length })))
const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const brand = computed(() => catalog.value.brands.find((b) => b.id === product.value?.brandId))
const specs = computed(() => [
  ...(product.value?.specs ?? []),
  ...(brand.value ? [{ label: 'برند', value: brand.value.name }] : []),
  ...(category.value ? [{ label: 'دسته‌بندی', value: category.value.title }] : []),
  ...(product.value?.colors?.length ? [{ label: 'رنگ‌ها', value: product.value.colors.map((c) => c.name).join('، ') }] : []),
])

const review = reactive({ name: '', rating: 0, text: '' })
const reviewError = ref('')
const reviewDone = ref(false)
function submitReview() {
  reviewError.value = !review.rating ? 'امتیاز خود را انتخاب کنید.' : review.text.trim().length < 10 ? 'دیدگاه کمی کوتاه است.' : ''
  if (reviewError.value) return
  ;(added[pid.value] ??= []).unshift({ id: `local-${Date.now()}`, author: review.name.trim() || 'کاربر مهمان', text: review.text.trim(), rating: review.rating, date: new Date().toISOString(), role: 'دیدگاه شما' })
  Object.assign(review, { name: '', rating: 0, text: '' })
  reviewDone.value = true
}
const question = ref('')
const questionError = ref('')
function submitQuestion() {
  questionError.value = question.value.trim().length < 8 ? 'پرسش را کامل‌تر بنویسید.' : ''
  if (questionError.value) return
  ;(asked[pid.value] ??= []).unshift({ question: question.value.trim(), author: 'شما' })
  question.value = ''
}
watch(pid, () => {
  tab.value = 'intro'
  reviewDone.value = false
})

/* #specs / #reviews links from the product summary open the matching tab */
async function fromHash() {
  const id = window.location.hash.slice(1)
  const map: Record<string, Tab> = { specs: 'specs', reviews: 'reviews', questions: 'questions', intro: 'intro' }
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
    <div class="scrollbar-none flex gap-6 overflow-x-auto border-b border-line md:gap-12" role="tablist" aria-label="اطلاعات محصول">
      <button
        v-for="t in tabs"
        :id="`${uid}-${t.id}`"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="tab === t.id"
        :aria-controls="`${uid}-panel`"
        class="relative shrink-0 pb-4 text-[15px] transition md:text-[18px]"
        :class="tab === t.id ? 'font-black text-ink' : 'text-ink-muted hover:text-ink'"
        @click="tab = t.id"
      >
        {{ t.label }}
        <span v-if="t.id === 'reviews' && reviews.length" class="ms-1 text-[12px] text-ink-muted">({{ formatPrice(reviews.length) }})</span>
        <span v-if="tab === t.id" class="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-primary" />
      </button>
    </div>

    <div :id="`${uid}-panel`" role="tabpanel" :aria-labelledby="`${uid}-${tab}`" class="pt-7 md:pt-9">
      <!-- intro -->
      <div v-if="tab === 'intro'" class="max-w-4xl">
        <h2 class="text-[17px] font-black md:text-[19px]">معرفی {{ product.title }}</h2>
        <p class="mt-4 text-justify text-[14px] leading-[2.2] text-ink/80 md:text-[15px]">{{ product.description }}</p>
        <ul class="mt-6 space-y-2.5">
          <li v-for="n in buyingNotes" :key="n" class="flex items-start gap-3 text-[13px] leading-[2] md:text-[14px]"><AppIcon name="check" :size="18" class="mt-1 shrink-0 text-highlight" /> {{ n }}</li>
        </ul>
      </div>

      <!-- specs -->
      <dl v-else-if="tab === 'specs'" class="max-w-4xl overflow-hidden rounded-card ring-1 ring-line">
        <div v-for="(s, i) in specs" :key="s.label" class="grid grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-4 px-4 py-3.5 text-[13px] md:px-6 md:text-[14px]" :class="i % 2 ? 'bg-surface' : 'bg-mist'">
          <dt class="text-ink-muted">{{ s.label }}</dt>
          <dd class="font-medium" dir="auto">{{ s.value }}</dd>
        </div>
      </dl>

      <!-- reviews -->
      <div v-else-if="tab === 'reviews'" class="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
        <div>
          <div class="rounded-card bg-mist p-5">
            <p class="text-[40px] leading-none font-black">{{ formatNumber(average) }} <span class="text-[14px] font-medium text-ink-muted">از ۵</span></p>
            <StarRating :value="average" :size="18" class="mt-3" />
            <p class="mt-2 text-[12px] text-ink-muted">بر اساس {{ formatPrice(reviews.length) }} دیدگاه</p>
            <ul class="mt-4 space-y-1.5">
              <li v-for="b in bars" :key="b.star" class="flex items-center gap-2 text-[12px]">
                <span class="w-3">{{ toFaDigits(b.star) }}</span>
                <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-mist-strong"><span class="block h-full rounded-full bg-rating" :style="{ width: `${reviews.length ? (b.count / reviews.length) * 100 : 0}%` }" /></span>
                <span class="w-4 text-ink-muted">{{ toFaDigits(b.count) }}</span>
              </li>
            </ul>
          </div>
          <form class="mt-5 rounded-card bg-surface p-5 ring-1 ring-line" novalidate @submit.prevent="submitReview">
            <p class="text-[15px] font-black">دیدگاه خود را بنویسید</p>
            <fieldset class="mt-3">
              <legend class="text-[12px] text-ink-muted">امتیاز شما</legend>
              <div class="mt-1.5 flex gap-1" dir="ltr">
                <label v-for="s in 5" :key="s" class="cursor-pointer">
                  <input v-model="review.rating" type="radio" name="review-rating" :value="s" class="peer sr-only" />
                  <AppIcon name="star" :size="26" class="transition peer-focus-visible:ring-2" :class="s <= review.rating ? 'text-rating' : 'text-ink/15 hover:text-rating/60'" />
                  <span class="sr-only">{{ toFaDigits(s) }} ستاره</span>
                </label>
              </div>
            </fieldset>
            <label :for="`${uid}-name`" class="sr-only">نام</label>
            <input :id="`${uid}-name`" v-model="review.name" class="field-control mt-3 h-11 min-h-0 text-[13px]" placeholder="نام (اختیاری)" autocomplete="name" />
            <label :for="`${uid}-text`" class="sr-only">متن دیدگاه</label>
            <textarea :id="`${uid}-text`" v-model="review.text" rows="3" class="field-control mt-2.5 resize-none text-[13px]" placeholder="تجربهٔ خود از این کالا را بنویسید" :aria-invalid="reviewError ? 'true' : undefined" />
            <p v-if="reviewError" class="mt-1.5 text-[12px] text-[#e0243e]" role="alert">{{ reviewError }}</p>
            <p v-else-if="reviewDone" class="mt-1.5 text-[12px] text-highlight" role="status">دیدگاه شما ثبت شد؛ پس از بررسی برای همه نمایش داده می‌شود.</p>
            <button type="submit" class="mt-3 h-11 w-full rounded-control bg-accent text-[13px] font-bold text-on-accent">ثبت دیدگاه</button>
          </form>
        </div>
        <ul v-if="reviews.length" class="divide-y divide-line">
          <li v-for="r in reviews" :key="r.id" class="py-5 first:pt-0">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span class="grid size-9 place-items-center rounded-full bg-accent text-[13px] font-bold text-on-accent">{{ r.author.charAt(0) }}</span>
              <span class="text-[14px] font-bold">{{ r.author }}</span>
              <span v-if="r.role" class="rounded-full bg-mist px-2.5 py-0.5 text-[11px] text-ink-muted">{{ r.role }}</span>
              <StarRating :value="r.rating" :size="14" class="ms-auto" />
            </div>
            <p class="mt-3 text-[13px] leading-[2.1] text-ink/80 md:text-[14px]">{{ r.text }}</p>
            <p v-if="r.date" class="mt-1 text-[11px] text-ink-muted">{{ formatDayMonth(r.date) }}</p>
          </li>
        </ul>
        <p v-else class="rounded-card bg-mist p-8 text-center text-[14px] text-ink-muted">هنوز دیدگاهی ثبت نشده؛ اولین نفر باشید.</p>
      </div>

      <!-- questions -->
      <div v-else class="max-w-4xl">
        <form class="flex flex-col gap-2.5 sm:flex-row" novalidate @submit.prevent="submitQuestion">
          <label :for="`${uid}-q`" class="sr-only">پرسش شما</label>
          <input :id="`${uid}-q`" v-model="question" class="field-control h-12 min-h-0 flex-1 text-[13px]" placeholder="پرسش خود را دربارهٔ این کالا بنویسید" :aria-invalid="questionError ? 'true' : undefined" />
          <button type="submit" class="h-12 shrink-0 rounded-control bg-accent px-8 text-[13px] font-bold text-on-accent">ثبت پرسش</button>
        </form>
        <p v-if="questionError" class="mt-1.5 text-[12px] text-[#e0243e]" role="alert">{{ questionError }}</p>
        <ul class="mt-6 space-y-4">
          <li v-for="(q, i) in asked[pid] ?? []" :key="`a${i}`" class="rounded-card bg-mist p-5">
            <p class="flex items-start gap-2 text-[14px] font-bold"><AppIcon name="message" :size="20" class="shrink-0 text-highlight" /> {{ q.question }}</p>
            <p class="mt-2 text-[12px] text-ink-muted">در انتظار پاسخ کارشناس</p>
          </li>
          <li v-for="q in questions" :key="q.question" class="rounded-card bg-mist p-5">
            <p class="flex items-start gap-2 text-[14px] font-bold"><AppIcon name="message" :size="20" class="shrink-0 text-highlight" /> {{ q.question }}</p>
            <p class="mt-3 border-s-2 border-highlight/40 ps-3 text-[13px] leading-[2] text-ink/80">{{ q.answer }}</p>
            <p class="mt-2 text-[11px] text-ink-muted">پرسش از {{ q.author }} · پاسخ کارشناس موبایل‌مارکت</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
