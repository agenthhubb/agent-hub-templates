<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Share2, GitCompareArrows, Truck, ShieldCheck, RotateCcw, Plus, Check, X, ArrowUpLeft, MessageCircle } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, getCategory, getProduct, products, questions, related, reviews, toman, useCart, useCompare, useHead, useRecent, useToast, useWishlist } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'
import ZQty from '@/components/ZQty.vue'
import ZRail from '@/components/ZRail.vue'
import ZStars from '@/components/ZStars.vue'
import ZTitle from '@/components/ZTitle.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) throw new Error('محصول پیدا نشد')
const p = computed(() => product.value!)

const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const recent = useRecent()
onMounted(() => recent.track(p.value.id))

const color = ref(p.value.colors[0]?.name)
const qty = ref(1)
const lightbox = ref<number | null>(null)
const section = ref<string | null>('features')
watch(() => route.params.slug, () => {
  color.value = p.value.colors[0]?.name
  qty.value = 1
})
const off = computed(() => discountPercent(p.value.price, p.value.oldPrice))
const brand = computed(() => getBrand(p.value.brand)!)
const category = computed(() => getCategory(p.value.category)!)
const pairs = computed(() => products.filter((x) => x.category === 'accessory' || x.category === 'audio').filter((x) => x.id !== p.value.id).slice(0, 3))
const recentItems = computed(() => recent.items.value.filter((x) => x.id !== p.value.id))

const reviewSort = ref<'new' | 'top'>('top')
const sortedReviews = computed(() => [...reviews].sort((a, b) => (reviewSort.value === 'top' ? b.likes - a.likes : b.id - a.id)))
const ask = ref('')
const addedFlash = ref(false)
function add() {
  cart.add(p.value.id, qty.value, color.value)
  addedFlash.value = true
  setTimeout(() => (addedFlash.value = false), 1500)
}
function toggle(s: string) {
  section.value = section.value === s ? null : s
}
async function share() {
  try {
    await navigator.clipboard.writeText(location.href)
    useToast().push('لینک کپی شد', 'success')
  } catch {}
}
useHead(() => ({ title: `${p.value.en} | زیگ`, meta: [{ name: 'description', content: p.value.short }] }))
</script>

<template>
  <div class="wrap">
    <ZCrumbs :items="[{ label: 'فروشگاه', to: '/shop' }, { label: category.title, to: `/shop?category=${category.slug}` }, { label: p.en }]" />

    <div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- gallery -->
      <div class="lg:col-span-7">
        <div class="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0">
          <button v-for="(im, i) in p.images" :key="im" class="relative w-[88%] shrink-0 snap-center overflow-hidden rounded-[1.5rem] bg-soft md:w-auto" :class="i === 0 && 'md:col-span-2'" @click="lightbox = i">
            <img :src="im" :alt="`${p.title} — تصویر ${i + 1}`" class="w-full object-cover" :class="i === 0 ? 'aspect-[4/5] md:aspect-[16/12]' : 'aspect-[4/5]'">
          </button>
          <div v-if="p.images.length < 3" class="hidden aspect-[4/5] flex-col justify-end rounded-[1.5rem] bg-ink p-6 text-page md:flex">
            <p class="eyebrow !text-page/60">{{ brand.en }}</p>
            <p class="mt-2 text-2xl font-black leading-tight">{{ p.features[0]?.[1] }}</p>
            <p class="text-sm opacity-60">{{ p.features[0]?.[0] }}</p>
          </div>
        </div>
      </div>

      <!-- buy panel -->
      <div class="lg:col-span-5">
        <div class="lg:sticky lg:top-24">
          <div class="flex items-center justify-between">
            <RouterLink :to="`/shop?brand=${brand.slug}`" class="eyebrow hover:text-ink">{{ brand.en }} — {{ category.title }}</RouterLink>
            <div class="flex">
              <button class="z-icon" :aria-label="wish.has(p.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(p.id)"><Heart class="size-5" :class="wish.has(p.id) && 'fill-ink'" /></button>
              <button class="z-icon" :class="compare.has(p.id) && 'bg-lime text-[#121212]'" aria-label="مقایسه" @click="compare.toggle(p.id)"><GitCompareArrows class="size-5" /></button>
              <button class="z-icon" aria-label="اشتراک‌گذاری" @click="share"><Share2 class="size-5" /></button>
            </div>
          </div>
          <h1 class="mt-3 text-2xl font-black leading-[1.5] md:text-3xl">{{ p.title }}</h1>
          <a href="#reviews" class="mt-3 inline-flex items-center gap-2 text-sm font-bold"><ZStars :value="p.rating" /> {{ fa(p.rating) }} <span class="font-medium text-muted underline underline-offset-4">{{ fa(p.reviewCount) }} نظر</span></a>

          <div class="mt-6 flex items-end gap-3 border-b border-line pb-6">
            <p class="text-4xl font-black tracking-tight">{{ fa(p.price) }}</p>
            <span class="pb-1 text-sm font-bold text-muted">تومان</span>
            <template v-if="off">
              <del class="pb-1 text-sm text-muted">{{ fa(p.oldPrice!) }}</del>
              <span class="z-tag mb-1.5 bg-lime text-[#121212]">−{{ fa(off) }}٪</span>
            </template>
          </div>

          <div v-if="p.colors.length" class="py-6">
            <p class="mb-3 text-sm font-bold">رنگ — <span class="text-muted">{{ color }}</span></p>
            <div class="flex gap-2">
              <button v-for="c in p.colors" :key="c.hex" class="grid size-11 place-items-center rounded-full ring-offset-2 ring-offset-page transition" :class="color === c.name ? 'ring-2 ring-ink' : 'ring-1 ring-line'" :style="{ background: c.hex }" :aria-label="c.name" @click="color = c.name">
                <Check v-if="color === c.name" class="size-4 text-white mix-blend-difference" stroke-width="3" />
              </button>
            </div>
          </div>

          <div class="flex gap-2">
            <ZQty v-model="qty" :min="1" :max="p.stock" class="!h-14" />
            <button class="z-btn h-14 flex-1 text-base" :class="addedFlash ? 'z-btn-lime' : 'z-btn-ink'" @click="add">
              <template v-if="addedFlash"><Check class="size-5" stroke-width="3" /> به سبد اضافه شد</template>
              <template v-else>افزودن به سبد — {{ fa(p.price * qty) }}</template>
            </button>
          </div>
          <p v-if="p.stock <= 3" class="mt-3 flex items-center gap-2 text-xs font-bold"><span class="size-2 animate-pulse rounded-full bg-amber-500" /> فقط {{ fa(p.stock) }} عدد باقی مانده</p>
          <p class="mt-3 rounded-2xl bg-soft p-4 text-xs font-semibold leading-6">یا ۴ قسط <b>{{ toman(Math.round(p.price / 4)) }}</b> بدون کارمزد</p>

          <div class="mt-6 grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
            <div class="rounded-2xl border border-line p-3"><Truck class="mx-auto mb-1.5 size-5" /> ارسال فردا</div>
            <div class="rounded-2xl border border-line p-3"><ShieldCheck class="mx-auto mb-1.5 size-5" /> ۱۸ ماه گارانتی</div>
            <div class="rounded-2xl border border-line p-3"><RotateCcw class="mx-auto mb-1.5 size-5" /> ۷ روز بازگشت</div>
          </div>

          <!-- accordions -->
          <div class="rule mt-6 border-y border-line">
            <div>
              <button class="flex w-full items-center justify-between py-4 font-black" :aria-expanded="section === 'features'" @click="toggle('features')">ویژگی‌های کلیدی <Plus class="size-5 transition" :class="section === 'features' && 'rotate-45'" /></button>
              <ul v-show="section === 'features'" class="grid grid-cols-2 gap-2 pb-5">
                <li v-for="f in p.features" :key="f[0]" class="rounded-2xl bg-soft p-3"><p class="text-[11px] text-muted">{{ f[0] }}</p><p class="mt-0.5 text-sm font-black">{{ f[1] }}</p></li>
              </ul>
            </div>
            <div>
              <button class="flex w-full items-center justify-between py-4 font-black" :aria-expanded="section === 'desc'" @click="toggle('desc')">توضیحات <Plus class="size-5 transition" :class="section === 'desc' && 'rotate-45'" /></button>
              <p v-show="section === 'desc'" class="pb-5 text-sm leading-8 text-muted">{{ p.short }} طراحی دقیق، متریال باکیفیت و پشتیبانی کامل از زیگ، این محصول را به انتخابی مطمئن تبدیل می‌کند.</p>
            </div>
            <div>
              <button class="flex w-full items-center justify-between py-4 font-black" :aria-expanded="section === 'specs'" @click="toggle('specs')">مشخصات فنی <Plus class="size-5 transition" :class="section === 'specs' && 'rotate-45'" /></button>
              <div v-show="section === 'specs'" class="space-y-5 pb-5">
                <dl v-for="g in p.specs" :key="g.title">
                  <p class="eyebrow mb-2">{{ g.title }}</p>
                  <div v-for="it in g.items" :key="it[0]" class="flex justify-between gap-4 border-b border-dashed border-line py-2 text-sm"><dt class="text-muted">{{ it[0] }}</dt><dd class="text-left font-bold">{{ it[1] }}</dd></div>
                </dl>
              </div>
            </div>
            <div>
              <button class="flex w-full items-center justify-between py-4 font-black" :aria-expanded="section === 'ship'" @click="toggle('ship')">ارسال و بازگشت <Plus class="size-5 transition" :class="section === 'ship' && 'rotate-45'" /></button>
              <p v-show="section === 'ship'" class="pb-5 text-sm leading-8 text-muted">ارسال اکسپرس در تهران همان روز، سایر شهرها ۲ تا ۴ روز کاری. تا ۷ روز پس از تحویل می‌توانید کالا را بدون ذکر دلیل بازگردانید.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- pairs well -->
    <section class="mt-24">
      <ZTitle eyebrow="کامل‌ترش کن" title="با این‌ها بهتر است" />
      <div class="grid gap-3 md:grid-cols-3">
        <div v-for="x in pairs" :key="x.id" class="z-panel flex items-center gap-4 p-3">
          <img :src="x.image" alt="" class="size-24 rounded-2xl bg-soft object-cover">
          <div class="min-w-0 flex-1">
            <RouterLink :to="`/product/${x.slug}`" class="line-clamp-2 text-sm font-bold leading-6">{{ x.title }}</RouterLink>
            <p class="mt-1 text-sm font-black">{{ toman(x.price) }}</p>
          </div>
          <button class="z-icon shrink-0 bg-ink text-page hover:bg-ink" aria-label="افزودن" @click="cart.add(x.id)"><Plus class="size-5" /></button>
        </div>
      </div>
    </section>

    <!-- reviews -->
    <section id="reviews" class="mt-24 scroll-mt-24">
      <div class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="eyebrow">نظرات</p>
          <p class="mt-3 text-8xl font-black leading-none tracking-tighter">{{ fa(p.rating) }}</p>
          <ZStars :value="p.rating" size="size-5" class="mt-4" />
          <p class="mt-2 text-sm text-muted">بر اساس {{ fa(p.reviewCount) }} نظر</p>
          <div class="mt-6 space-y-2">
            <div v-for="(pct, i) in [72, 18, 6, 3, 1]" :key="i" class="flex items-center gap-3 text-xs font-bold">
              <span class="w-3">{{ fa(5 - i) }}</span>
              <div class="h-2 flex-1 overflow-hidden rounded-full bg-soft"><div class="h-full rounded-full bg-ink" :style="{ width: pct + '%' }" /></div>
              <span class="w-8 text-muted">{{ fa(pct) }}٪</span>
            </div>
          </div>
          <button class="z-btn z-btn-line mt-8 w-full" @click="useToast().push('فرم نظر در نسخه نهایی متصل می‌شود')">نوشتن نظر</button>
        </div>
        <div class="lg:col-span-8">
          <div class="mb-4 flex gap-1 rounded-full bg-soft p-1 text-sm font-bold" style="width: fit-content">
            <button class="h-9 rounded-full px-4" :class="reviewSort === 'top' && 'bg-card shadow-sm'" @click="reviewSort = 'top'">مفیدترین</button>
            <button class="h-9 rounded-full px-4" :class="reviewSort === 'new' && 'bg-card shadow-sm'" @click="reviewSort = 'new'">جدیدترین</button>
          </div>
          <div class="rule border-y border-line">
            <article v-for="r in sortedReviews" :key="r.id" class="grid gap-3 py-6 md:grid-cols-[160px_1fr]">
              <div class="text-sm">
                <p class="font-black">{{ r.author }}</p>
                <p class="text-xs text-muted">{{ r.date }}</p>
                <p v-if="r.bought" class="mt-1 text-xs font-bold text-violet">✓ خریدار تأییدشده</p>
              </div>
              <div>
                <ZStars :value="r.rating" />
                <p class="mt-2 font-black">{{ r.title }}</p>
                <p class="mt-1 text-sm leading-7 text-muted">{{ r.body }}</p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <span v-for="x in r.pros" :key="x" class="z-tag bg-lime/40">+ {{ x }}</span>
                  <span v-for="x in r.cons" :key="x" class="z-tag bg-soft">− {{ x }}</span>
                </div>
                <p class="mt-3 text-xs font-bold text-muted">{{ fa(r.likes) }} نفر این نظر را مفید دانستند</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Q&A -->
    <section class="mt-24">
      <ZTitle eyebrow="پرسش و پاسخ" :title="`${fa(questions.length)} پرسش`" />
      <form class="mb-6 flex gap-2" @submit.prevent="ask = ''; useToast().push('پرسش شما ثبت شد', 'success')">
        <input v-model="ask" class="z-input h-14 rounded-full px-6" placeholder="سوالی درباره این کالا دارید؟">
        <button class="z-btn z-btn-ink h-14" :disabled="!ask">ارسال</button>
      </form>
      <div class="grid gap-3 md:grid-cols-2">
        <div v-for="q in questions" :key="q.id" class="z-panel p-6">
          <p class="flex items-start gap-2 font-black"><MessageCircle class="mt-1 size-4 shrink-0" /> {{ q.body }}</p>
          <div v-for="(a, i) in q.answers" :key="i" class="mt-4 border-r-2 pr-4 text-sm leading-7" :class="a.seller ? 'border-lime' : 'border-line'">
            <p class="text-xs font-black">{{ a.seller ? 'پاسخ زیگ' : a.author }}</p>
            <p class="text-muted">{{ a.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <ZRail :products="related(p)" eyebrow="مشابه" title="شاید این‌ها را هم بخواهید" class="mt-24" />
    <ZRail v-if="recentItems.length" :products="recentItems" eyebrow="تاریخچه" title="اخیراً دیده‌اید" class="mt-24" />

    <!-- lightbox -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="lightbox !== null" class="fixed inset-0 z-[80] flex items-center justify-center bg-page" @click.self="lightbox = null">
          <button class="absolute left-5 top-5 z-icon border border-line" aria-label="بستن" @click="lightbox = null"><X class="size-5" /></button>
          <img :src="p.images[lightbox]!.replace('w=1000', 'w=1800')" :alt="p.title" class="max-h-[86dvh] max-w-[92vw] rounded-[1.5rem] object-contain">
          <div class="absolute bottom-6 flex gap-2">
            <button v-for="(_, i) in p.images" :key="i" class="h-1.5 rounded-full bg-ink transition-all" :class="i === lightbox ? 'w-10' : 'w-3 opacity-30'" :aria-label="`تصویر ${i + 1}`" @click="lightbox = i" />
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- mobile sticky buy -->
    <div class="fixed inset-x-3 bottom-[76px] z-30 flex items-center gap-3 rounded-full border border-line bg-card p-1.5 pr-5 shadow-xl lg:hidden">
      <p class="flex-1 text-sm font-black">{{ fa(p.price) }} <span class="text-[10px] text-muted">تومان</span></p>
      <button class="z-btn z-btn-lime h-11" @click="add">افزودن به سبد <ArrowUpLeft class="size-4" /></button>
    </div>
  </div>
</template>
