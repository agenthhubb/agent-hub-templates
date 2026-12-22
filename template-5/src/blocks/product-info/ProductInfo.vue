<script setup lang="ts">
import { formatDate, formatNumber, isIranMobile, ProseText, toFaDigits, useCatalog, useCurrentProduct, type ProductQuestion, type Review } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MixedText from '@/components/ui/MixedText.vue'
import StarRating from '@/components/ui/StarRating.vue'
import type { ProductInfoProps } from '.'

defineProps<ProductInfoProps>()
const uid = useId()
const product = useCurrentProduct()
const catalog = useCatalog()
const root = ref<HTMLElement | null>(null)

type Tab = 'intro' | 'specs' | 'usage' | 'warnings' | 'storage' | 'questions' | 'review' | 'reviews'
const allTabs: Array<{ id: Tab; label: string }> = [
  { id: 'intro', label: 'توضیحات' },
  { id: 'specs', label: 'مشخصات اختصاصی' },
  { id: 'usage', label: 'نحوه مصرف' },
  { id: 'warnings', label: 'هشدار مصرف' },
  { id: 'storage', label: 'شرایط نگهداری' },
  { id: 'questions', label: 'پرسش و پاسخ' },
  { id: 'review', label: 'نقد و بررسی' },
  { id: 'reviews', label: 'نظرات مشتریان' },
]
/* tabs without content for this product are left out */
const tabs = computed(() => {
  const p = product.value
  return allTabs.filter((t) => {
    if (t.id === 'usage') return !!p?.usage
    if (t.id === 'warnings') return !!p?.warnings
    if (t.id === 'storage') return !!p?.storage
    if (t.id === 'review') return !!p?.expertReview
    return true
  })
})
const tab = ref<Tab>('intro')
function select(id: Tab) {
  tab.value = id
  nextTick(() => document.getElementById(`${uid}-${id}`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' }))
}
function onTabKey(e: KeyboardEvent) {
  const list = tabs.value
  const i = list.findIndex((t) => t.id === tab.value)
  const d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0 // RTL
  if (!d) return
  e.preventDefault()
  select(list[(i + d + list.length) % list.length]!.id)
  nextTick(() => document.getElementById(`${uid}-${tab.value}`)?.focus())
}

const pid = computed(() => product.value?.id ?? '')
const category = computed(() => catalog.value.categories.find((c) => c.id === product.value?.categoryId))
const brand = computed(() => catalog.value.brands.find((b) => b.id === product.value?.brandId))
const specs = computed(() => [
  ...(brand.value ? [{ label: 'برند', value: brand.value.name }] : []),
  ...(category.value ? [{ label: 'دسته‌بندی', value: category.value.title }] : []),
  ...(product.value?.specs ?? []),
  ...(product.value?.colors?.length ? [{ label: 'رنگ‌ها', value: product.value.colors.map((c) => c.name).join('، ') }] : []),
  ...(product.value?.expiresAt ? [{ label: 'تاریخ انقضای محموله', value: formatDate(product.value.expiresAt) }] : []),
])

/* ── reviews (added in this visit; a real store posts them for moderation) ── */
const addedReviews = reactive<Record<string, Review[]>>({})
const reviews = computed(() => [...(addedReviews[pid.value] ?? []), ...catalog.value.reviews.filter((r) => r.productId === pid.value)])
const average = computed(() => (reviews.value.length ? reviews.value.reduce((s, r) => s + r.rating, 0) / reviews.value.length : product.value?.rating ?? 0))
const recommendShare = computed(() => {
  const voted = reviews.value.filter((r) => r.recommend !== undefined)
  return voted.length ? Math.round((voted.filter((r) => r.recommend).length / voted.length) * 100) : 0
})
const rForm = reactive({ rating: 0, recommend: true, name: '', phone: '', text: '' })
const rErr = reactive({ rating: '', name: '', phone: '', text: '' })
const rDone = ref(false)
const rFormEl = ref<HTMLFormElement | null>(null)
function submitReview() {
  rErr.rating = rForm.rating ? '' : 'امتیاز خود را انتخاب کنید.'
  rErr.name = rForm.name.trim().length >= 2 ? '' : 'نام خود را وارد کنید.'
  rErr.phone = isIranMobile(rForm.phone) ? '' : 'شماره موبایل معتبر نیست.'
  rErr.text = rForm.text.trim().length >= 10 ? '' : 'متن نظر را کامل‌تر بنویسید.'
  const first = (['rating', 'name', 'phone', 'text'] as const).find((k) => rErr[k])
  if (first) return rFormEl.value?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
  ;(addedReviews[pid.value] ??= []).unshift({
    id: `local-${Date.now()}`,
    author: rForm.name.trim(),
    text: rForm.text.trim(),
    rating: rForm.rating,
    date: new Date().toISOString(),
    productId: pid.value,
    recommend: rForm.recommend,
    role: 'نظر شما',
  })
  Object.assign(rForm, { rating: 0, recommend: true, name: '', phone: '', text: '' })
  rDone.value = true
}

/* ── questions ───────────────────────────────────────────────────── */
const addedQuestions = reactive<Record<string, ProductQuestion[]>>({})
const questions = computed(() => [...(addedQuestions[pid.value] ?? []), ...(product.value?.questions ?? [])])
const qForm = reactive({ name: '', question: '' })
const qErr = reactive({ name: '', question: '' })
const qDone = ref(false)
const qFormEl = ref<HTMLFormElement | null>(null)
function submitQuestion() {
  qErr.name = qForm.name.trim().length >= 2 ? '' : 'نام خود را وارد کنید.'
  qErr.question = qForm.question.trim().length >= 8 ? '' : 'پرسش خود را کامل‌تر بنویسید.'
  const first = (['name', 'question'] as const).find((k) => qErr[k])
  if (first) return qFormEl.value?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
  ;(addedQuestions[pid.value] ??= []).unshift({ id: `local-${Date.now()}`, author: qForm.name.trim(), question: qForm.question.trim(), date: new Date().toISOString() })
  Object.assign(qForm, { name: '', question: '' })
  qDone.value = true
}

watch(pid, () => {
  tab.value = 'intro'
  rDone.value = false
  qDone.value = false
})

/* #specs / #reviews / #questions open the matching tab */
async function fromHash() {
  const id = window.location.hash.slice(1) as Tab
  if (!tabs.value.some((t) => t.id === id)) return
  tab.value = id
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
    <span id="specs" class="sr-only" /><span id="reviews" class="sr-only" /><span id="questions" class="sr-only" />
    <div class="scrollbar-none flex h-14 items-stretch gap-7 overflow-x-auto rounded-full bg-mint px-6 md:h-[68px] md:gap-10 md:px-10 xl:justify-between xl:px-14" role="tablist" aria-label="اطلاعات محصول" @keydown="onTabKey">
      <button
        v-for="t in tabs"
        :id="`${uid}-${t.id}`"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="tab === t.id"
        :aria-controls="`${uid}-panel`"
        :tabindex="tab === t.id ? 0 : -1"
        class="relative shrink-0 text-[14px] whitespace-nowrap transition after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-primary after:transition-transform md:text-[16px]"
        :class="tab === t.id ? 'font-black text-heading after:scale-x-100' : 'text-ink/70 after:scale-x-0 hover:text-heading'"
        @click="select(t.id)"
      >
        {{ t.label }}<span v-if="t.id === 'reviews' && reviews.length" class="ms-1 text-[12px]">({{ toFaDigits(reviews.length) }})</span>
        <span v-if="t.id === 'questions' && questions.length" class="ms-1 text-[12px]">({{ toFaDigits(questions.length) }})</span>
      </button>
    </div>

    <div :id="`${uid}-panel`" role="tabpanel" :aria-labelledby="`${uid}-${tab}`" class="mt-4 rounded-panel bg-surface p-5 sm:p-8 md:mt-5 xl:px-12 xl:py-11">
      <!-- description -->
      <div v-if="tab === 'intro'">
        <h2 class="text-[16px] font-black text-heading md:text-[18px]">معرفی <MixedText :text="product.title" /></h2>
        <ProseText :text="product.description ?? ''" class="prose-article mt-4 text-justify" />
        <ul class="mt-7 space-y-2.5">
          <li v-for="n in buyingNotes" :key="n" class="flex items-start gap-3 text-[13px] leading-[2] text-ink/80 md:text-[14px]"><AppIcon name="check" :size="18" class="mt-1 shrink-0 text-primary" /> {{ n }}</li>
        </ul>
      </div>

      <!-- specs -->
      <dl v-else-if="tab === 'specs'" class="overflow-hidden rounded-card ring-1 ring-line">
        <div v-for="(s, i) in specs" :key="s.label" class="grid grid-cols-[minmax(0,36%)_minmax(0,1fr)] gap-4 px-4 py-3.5 text-[13px] md:px-7 md:py-4 md:text-[14.5px]" :class="i % 2 ? 'bg-surface' : 'bg-mist'">
          <dt class="text-ink/70">{{ s.label }}</dt>
          <dd class="font-medium text-heading" dir="auto"><MixedText :text="s.value" /></dd>
        </div>
      </dl>

      <!-- usage / warnings / storage / expert review -->
      <div v-else-if="tab === 'usage'"><h2 class="text-[16px] font-black text-heading md:text-[18px]">نحوهٔ مصرف</h2><ProseText :text="product.usage ?? ''" class="prose-article mt-4" /></div>
      <div v-else-if="tab === 'warnings'"><h2 class="text-[16px] font-black text-heading md:text-[18px]">هشدارهای مصرف</h2><ProseText :text="product.warnings ?? ''" class="prose-article mt-4" /></div>
      <div v-else-if="tab === 'storage'"><h2 class="text-[16px] font-black text-heading md:text-[18px]">شرایط نگهداری</h2><ProseText :text="product.storage ?? ''" class="prose-article mt-4" /></div>
      <div v-else-if="tab === 'review'"><h2 class="text-[16px] font-black text-heading md:text-[18px]">نقد و بررسی <MixedText :text="product.title" /></h2><ProseText :text="product.expertReview ?? ''" class="prose-article mt-4" /></div>

      <!-- questions -->
      <div v-else-if="tab === 'questions'">
        <ul v-if="questions.length" class="space-y-4">
          <li v-for="item in questions" :key="item.id" class="rounded-card bg-mist p-4 md:p-6">
            <p class="flex flex-wrap items-center gap-x-2 text-[12px] text-ink/65"><AppIcon name="message" :size="17" class="text-primary" /><b class="font-bold text-ink">{{ item.author }}</b><span v-if="item.date">· {{ formatDate(item.date) }}</span></p>
            <p class="mt-2 text-[14px] leading-[2] font-medium text-heading md:text-[15px]">{{ item.question }}</p>
            <div v-if="item.answer" class="mt-3 rounded-tile bg-surface p-4 text-[13px] leading-[2.1] text-ink/85 md:text-[14px]">
              <p class="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-primary"><AppIcon name="check-circle" :size="16" /> {{ answerAuthor }}</p>
              {{ item.answer }}
            </div>
            <p v-else class="mt-3 text-[12px] text-ink-muted">در انتظار پاسخ داروساز</p>
          </li>
        </ul>
        <p v-else class="rounded-card bg-mist p-6 text-center text-[14px] text-ink-muted">هنوز پرسشی دربارهٔ این محصول ثبت نشده است.</p>

        <form ref="qFormEl" class="mt-9" novalidate @submit.prevent="submitQuestion">
          <h3 class="text-[16px] font-black text-heading md:text-[18px]">پرسش خود را بپرسید</h3>
          <p class="mt-1 text-[12.5px] text-ink-muted">داروسازان ما معمولاً در کمتر از ۲۴ ساعت پاسخ می‌دهند.</p>
          <div class="mt-5 grid gap-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
            <div>
              <input v-model="qForm.name" data-field="name" type="text" autocomplete="name" class="field-control rounded-full" placeholder="نام شما*" aria-label="نام" :aria-invalid="!!qErr.name" />
              <p v-if="qErr.name" class="mt-1 ps-4 text-[12px] text-danger">{{ qErr.name }}</p>
            </div>
            <div>
              <input v-model="qForm.question" data-field="question" type="text" class="field-control rounded-full" placeholder="پرسش خود را دربارهٔ این محصول بنویسید*" aria-label="پرسش" :aria-invalid="!!qErr.question" />
              <p v-if="qErr.question" class="mt-1 ps-4 text-[12px] text-danger">{{ qErr.question }}</p>
            </div>
          </div>
          <div class="mt-5 flex flex-wrap items-center gap-4">
            <button type="submit" class="h-12 rounded-full bg-primary px-10 text-[14px] font-bold text-on-primary shadow-glow transition hover:bg-primary-deep">ثبت پرسش</button>
            <p v-if="qDone" class="text-[13px] font-medium text-success" role="status">پرسش شما ثبت شد و پس از پاسخ داروساز نمایش داده می‌شود.</p>
          </div>
        </form>
      </div>

      <!-- customer reviews -->
      <div v-else>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-card bg-mist p-4 text-[13px] md:p-6">
          <span class="text-[30px] leading-none font-black text-heading">{{ formatNumber(Math.round(average * 10) / 10) }}</span>
          <span class="flex flex-col gap-1"><StarRating :value="average" :size="20" /><span class="text-ink-muted">از {{ toFaDigits(reviews.length) }} نظر</span></span>
          <span v-if="recommendShare" class="ms-auto rounded-full bg-success-pale px-4 py-2 text-[12.5px] font-bold text-success">{{ toFaDigits(recommendShare) }}٪ خریداران پیشنهاد کرده‌اند</span>
        </div>

        <ul v-if="reviews.length" class="mt-2">
          <li v-for="r in reviews" :key="r.id" class="grid gap-3 border-b border-line py-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8">
            <div>
              <p class="text-[13px] text-ink/70"><b class="font-bold text-ink">{{ r.author }}</b><span v-if="r.date"> · {{ formatDate(r.date) }}</span></p>
              <StarRating :value="r.rating" :size="17" class="mt-2 flex" />
              <span v-if="r.recommend === true" class="mt-2 inline-block rounded-full bg-success-pale px-3 py-1 text-[11.5px] text-success">پیشنهاد می‌کنم</span>
              <span v-else-if="r.recommend === false" class="mt-2 inline-block rounded-full bg-mist-strong px-3 py-1 text-[11.5px] text-ink/75">پیشنهاد نمی‌کنم</span>
            </div>
            <p class="text-[13px] leading-[2.2] text-ink/85 md:text-[14px]">
              <span v-if="r.role" class="mb-1 block text-[11.5px] font-bold text-primary">{{ r.role }}</span>
              {{ r.text }}
            </p>
          </li>
        </ul>
        <p v-else class="mt-6 rounded-card bg-mist p-6 text-center text-[14px] text-ink-muted">هنوز نظری برای این محصول ثبت نشده است؛ اولین نفر باشید.</p>

        <form ref="rFormEl" class="mt-10" novalidate @submit.prevent="submitReview">
          <h3 class="text-[16px] font-black text-heading md:text-[18px]">نظر خود را بنویسید</h3>
          <div class="mt-5 flex flex-wrap items-center gap-x-10 gap-y-5">
            <fieldset>
              <legend class="text-[13px]">امتیاز شما <span class="text-primary">*</span></legend>
              <div class="mt-2 flex gap-1.5" data-field="rating" tabindex="-1">
                <label v-for="s in 5" :key="s" class="cursor-pointer">
                  <input v-model="rForm.rating" type="radio" name="review-rating" :value="s" class="peer sr-only" :aria-label="`${s} ستاره`" />
                  <AppIcon :name="s <= rForm.rating ? 'star' : 'star-outline'" :size="28" class="text-rating transition hover:scale-110 peer-focus-visible:rounded peer-focus-visible:ring-2 peer-focus-visible:ring-primary" />
                </label>
              </div>
              <p v-if="rErr.rating" class="mt-1 text-[12px] text-danger">{{ rErr.rating }}</p>
            </fieldset>
            <fieldset>
              <legend class="text-[13px]">خرید این محصول را پیشنهاد می‌کنید؟</legend>
              <div class="mt-2 flex gap-2">
                <label v-for="o in [{ v: true, l: 'بله' }, { v: false, l: 'خیر' }]" :key="o.l" class="cursor-pointer">
                  <input v-model="rForm.recommend" type="radio" name="review-recommend" :value="o.v" class="peer sr-only" />
                  <span class="inline-grid h-9 min-w-16 place-items-center rounded-full px-4 text-[13px] ring-1 transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary" :class="rForm.recommend === o.v ? 'bg-mint font-bold text-badge ring-mint-deep' : 'text-ink/75 ring-line-strong hover:bg-mist'">{{ o.l }}</span>
                </label>
              </div>
            </fieldset>
          </div>
          <div class="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
            <div>
              <input v-model="rForm.name" data-field="name" type="text" autocomplete="name" class="field-control rounded-full" placeholder="نام خود را وارد کنید*" aria-label="نام" :aria-invalid="!!rErr.name" />
              <p v-if="rErr.name" class="mt-1 ps-4 text-[12px] text-danger">{{ rErr.name }}</p>
            </div>
            <div>
              <input v-model="rForm.phone" data-field="phone" type="tel" inputmode="tel" autocomplete="tel" class="field-control rounded-full" placeholder="شماره موبایل*" aria-label="شماره موبایل" :aria-invalid="!!rErr.phone" />
              <p v-if="rErr.phone" class="mt-1 ps-4 text-[12px] text-danger">{{ rErr.phone }}</p>
            </div>
            <div class="md:col-span-2">
              <textarea v-model="rForm.text" data-field="text" rows="4" class="field-control resize-y" placeholder="تجربهٔ خود از این محصول را بنویسید*" aria-label="متن نظر" :aria-invalid="!!rErr.text" />
              <p v-if="rErr.text" class="mt-1 ps-4 text-[12px] text-danger">{{ rErr.text }}</p>
            </div>
          </div>
          <div class="mt-5 flex flex-wrap items-center gap-4">
            <button type="submit" class="h-12 rounded-full bg-primary px-10 text-[14px] font-bold text-on-primary shadow-glow transition hover:bg-primary-deep">ثبت نظر</button>
            <p v-if="rDone" class="text-[13px] font-medium text-success" role="status">نظر شما ثبت شد؛ از همراهی‌تان ممنونیم.</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
