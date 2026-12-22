<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Share2, GitCompareArrows, BellRing, Star, ShieldCheck, Truck, RotateCcw, Store, BadgeCheck, ChevronLeft, ThumbsUp, ThumbsDown, MessageCircle, Plus, Minus, Maximize2, X, Check } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, getCategory, getProduct, questions, related, reviews, toman, useCart, useCompare, useHead, useRecent, useToast, useWishlist } from '@templates/storefront'
import BottomSheet from '@/components/BottomSheet.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Price from '@/components/Price.vue'
import ProductRail from '@/components/ProductRail.vue'
import Stars from '@/components/Stars.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) throw new Error('محصول پیدا نشد')
const p = computed(() => product.value!)

const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const recent = useRecent()
onMounted(() => recent.track(p.value.id))

const imgIdx = ref(0)
const zoom = ref(false)
const color = ref(p.value.colors[0]?.name)
const qty = ref(1)
watch(() => route.params.slug, () => {
  imgIdx.value = 0
  color.value = p.value.colors[0]?.name
  qty.value = 1
})
const off = computed(() => discountPercent(p.value.price, p.value.oldPrice))
const category = computed(() => getCategory(p.value.category))
const brand = computed(() => getBrand(p.value.brand))
const relatedItems = computed(() => related(p.value))
const recentItems = computed(() => recent.items.value.filter((x) => x.id !== p.value.id))

const tabs = [
  { id: 'intro', label: 'معرفی' },
  { id: 'specs', label: 'مشخصات' },
  { id: 'reviews', label: 'دیدگاه کاربران' },
  { id: 'qa', label: 'پرسش و پاسخ' },
]
const activeTab = ref('intro')
function jump(id: string) {
  activeTab.value = id
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const introOpen = ref(false)
const ratingBars = [5, 4, 3, 2, 1].map((s, i) => ({ s, pct: [68, 20, 7, 3, 2][i]! }))

function addToCart() {
  cart.add(p.value.id, qty.value, color.value)
}
async function share() {
  try {
    if (navigator.share) await navigator.share({ title: p.value.title, url: location.href })
    else {
      await navigator.clipboard.writeText(location.href)
      useToast().push('لینک محصول کپی شد', 'success')
    }
  } catch {}
}
const newReview = reactive({ open: false, rating: 5, text: '' })
function submitReview() {
  newReview.open = false
  newReview.text = ''
  useToast().push('دیدگاه شما ثبت شد و پس از بررسی نمایش داده می‌شود', 'success')
}

useHead(() => ({ title: `${p.value.title} | تکانو`, meta: [{ name: 'description', content: p.value.short }] }))
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'فروشگاه', to: '/shop' }, { label: category!.title, to: `/shop?category=${category!.slug}` }, { label: p.title }]" />

    <section class="card grid gap-6 p-4 md:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_minmax(0,4fr)]">
      <!-- Gallery -->
      <div>
        <div class="relative flex gap-3">
          <div class="flex flex-col gap-2">
            <button class="grid size-10 place-items-center rounded-xl border border-line" :aria-label="wish.has(p.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(p.id)"><Heart class="size-[18px]" :class="wish.has(p.id) && 'fill-brand-500 text-brand-500'" /></button>
            <button class="grid size-10 place-items-center rounded-xl border border-line" aria-label="اشتراک‌گذاری" @click="share"><Share2 class="size-[18px]" /></button>
            <button class="grid size-10 place-items-center rounded-xl border border-line" aria-label="مقایسه" @click="compare.toggle(p.id)"><GitCompareArrows class="size-[18px]" :class="compare.has(p.id) && 'text-brand-500'" /></button>
            <button class="grid size-10 place-items-center rounded-xl border border-line" aria-label="اطلاع از تخفیف" @click="useToast().push('تخفیف‌های این کالا به شما اطلاع داده می‌شود', 'success')"><BellRing class="size-[18px]" /></button>
          </div>
          <button class="group relative aspect-square flex-1 overflow-hidden rounded-3xl bg-page" @click="zoom = true">
            <img :src="p.images[imgIdx]" :alt="p.title" class="size-full object-cover">
            <span class="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">{{ fa(imgIdx + 1) }} / {{ fa(p.images.length) }}</span>
            <span class="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-card/90 opacity-0 transition group-hover:opacity-100"><Maximize2 class="size-4" /></span>
          </button>
        </div>
        <div class="mt-3 flex gap-2 pr-[52px]">
          <button v-for="(im, i) in p.images" :key="im" class="size-16 overflow-hidden rounded-2xl border-2 transition" :class="i === imgIdx ? 'border-brand-500' : 'border-transparent opacity-70 hover:opacity-100'" :aria-label="`تصویر ${i + 1}`" @click="imgIdx = i">
            <img :src="im.replace('w=1000', 'w=200')" alt="" class="size-full object-cover">
          </button>
        </div>
      </div>

      <!-- Info -->
      <div class="min-w-0">
        <RouterLink :to="`/shop?brand=${brand!.slug}`" class="text-xs font-semibold text-brand-600">{{ brand!.title }} · {{ category!.title }}</RouterLink>
        <h1 class="mt-2 text-xl font-black leading-9">{{ p.title }}</h1>
        <p class="mt-1 text-xs text-muted" dir="ltr" style="text-align:right">{{ p.en }}</p>
        <div class="mt-3 flex flex-wrap items-center gap-4 border-b border-line pb-4 text-xs">
          <button class="flex items-center gap-1" @click="jump('reviews')"><Star class="size-4 fill-amber-400 text-amber-400" /> <b>{{ fa(p.rating) }}</b> <span class="text-muted">({{ fa(p.reviewCount) }} دیدگاه)</span></button>
          <button class="flex items-center gap-1 text-muted" @click="jump('qa')"><MessageCircle class="size-4" /> {{ fa(questions.length) }} پرسش</button>
          <span class="badge bg-emerald-50 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"><BadgeCheck class="size-3.5" /> ضمانت اصالت کالا</span>
        </div>

        <div v-if="p.colors.length" class="mt-4">
          <p class="mb-2 text-sm font-bold">رنگ: <span class="font-medium text-muted">{{ color }}</span></p>
          <div class="flex flex-wrap gap-2">
            <button v-for="c in p.colors" :key="c.hex" class="flex items-center gap-2 rounded-2xl border-2 py-1.5 pl-3 pr-1.5 text-xs transition" :class="color === c.name ? 'border-brand-500' : 'border-line'" @click="color = c.name">
              <span class="grid size-7 place-items-center rounded-xl border border-black/5" :style="{ background: c.hex }"><Check v-if="color === c.name" class="size-4 mix-blend-difference text-white" /></span>{{ c.name }}
            </button>
          </div>
        </div>

        <div class="mt-5">
          <p class="mb-2 text-sm font-bold">ویژگی‌های کلیدی</p>
          <div class="grid grid-cols-2 gap-2">
            <div v-for="f in p.features" :key="f[0]" class="rounded-2xl bg-page p-3">
              <p class="text-[11px] text-muted">{{ f[0] }}</p>
              <p class="mt-0.5 text-[13px] font-bold">{{ f[1] }}</p>
            </div>
          </div>
          <button class="mt-3 flex items-center gap-1 text-xs font-semibold text-brand-600" @click="jump('specs')">مشاهده مشخصات کامل <ChevronLeft class="size-3.5" /></button>
        </div>

        <div class="mt-5 rounded-2xl border border-dashed border-line p-4 text-[13px] leading-7 text-muted">{{ p.short }}</div>
      </div>

      <!-- Buy box -->
      <aside>
        <div class="rounded-3xl bg-page p-5 lg:sticky lg:top-32">
          <div class="flex items-center gap-3 border-b border-line pb-4">
            <span class="grid size-10 place-items-center rounded-xl bg-card"><Store class="size-5 text-brand-500" /></span>
            <div class="flex-1">
              <p class="text-sm font-bold">فروشگاه تکانو</p>
              <p class="text-[11px] text-muted">۹۸٪ رضایت خریداران</p>
            </div>
            <Stars :value="5" size="size-3" />
          </div>
          <ul class="space-y-3 border-b border-line py-4 text-xs">
            <li class="flex items-center gap-2"><ShieldCheck class="size-4 text-emerald-500" /> گارانتی ۱۸ ماهه شرکتی</li>
            <li class="flex items-center gap-2"><Truck class="size-4 text-sky-500" /> ارسال از ۱ روز کاری آینده</li>
            <li class="flex items-center gap-2"><RotateCcw class="size-4 text-amber-500" /> ۷ روز ضمانت بازگشت</li>
          </ul>
          <div class="py-4">
            <div v-if="off" class="mb-1 flex items-center justify-end gap-2">
              <del class="text-sm text-muted">{{ fa(p.oldPrice!) }}</del>
              <span class="badge bg-brand-500 text-white">{{ fa(off) }}٪</span>
            </div>
            <p class="text-left text-3xl font-black">{{ fa(p.price) }} <span class="text-sm font-medium text-muted">تومان</span></p>
            <p v-if="off" class="mt-1 text-left text-xs font-semibold text-brand-600">سود شما: {{ toman(p.oldPrice! - p.price) }}</p>
            <p v-if="p.stock <= 3" class="mt-3 rounded-xl bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-600 dark:bg-brand-500/10">تنها {{ fa(p.stock) }} عدد در انبار باقی مانده</p>
          </div>
          <div class="flex items-center justify-between pb-4">
            <span class="text-sm font-bold">تعداد</span>
            <div class="flex h-11 items-center rounded-xl border border-line bg-card">
              <button class="grid h-full w-10 place-items-center text-brand-600" aria-label="افزایش" @click="qty = Math.min(p.stock, qty + 1)"><Plus class="size-4" /></button>
              <span class="w-8 text-center font-bold">{{ fa(qty) }}</span>
              <button class="grid h-full w-10 place-items-center text-brand-600 disabled:opacity-30" :disabled="qty <= 1" aria-label="کاهش" @click="qty--"><Minus class="size-4" /></button>
            </div>
          </div>
          <button class="btn btn-primary h-13 w-full text-base" @click="addToCart">افزودن به سبد خرید</button>
          <div class="mt-3 flex items-center gap-3 rounded-2xl bg-card p-3 text-xs">
            <span class="grid size-9 place-items-center rounded-lg bg-sky-500/10 text-[10px] font-black text-sky-600">اقساط</span>
            <p class="flex-1 leading-5">خرید اقساطی در ۴ قسط ماهانه <b>{{ toman(Math.round(p.price / 4)) }}</b></p>
          </div>
        </div>
      </aside>
    </section>

    <!-- perks -->
    <section class="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
      <div v-for="x in [[Truck,'ارسال سریع','به سراسر کشور'],[ShieldCheck,'ضمانت اصالت','کالای اورجینال'],[RotateCcw,'بازگشت آسان','۷ روز مهلت'],[BadgeCheck,'پرداخت امن','درگاه معتبر']]" :key="(x[1] as string)" class="card flex items-center gap-3 p-4">
        <component :is="x[0]" class="size-7 text-brand-500" />
        <div><p class="text-[13px] font-bold">{{ x[1] }}</p><p class="text-[11px] text-muted">{{ x[2] }}</p></div>
      </div>
    </section>

    <!-- Tabs -->
    <div class="sticky top-[72px] z-30 -mx-4 mt-8 border-b border-line bg-page/95 px-4 backdrop-blur lg:top-[116px]">
      <div class="no-scrollbar flex gap-6 overflow-x-auto">
        <button v-for="t in tabs" :key="t.id" class="relative shrink-0 py-4 text-sm transition" :class="activeTab === t.id ? 'font-bold text-brand-600' : 'text-muted hover:text-ink'" @click="jump(t.id)">
          {{ t.label }}
          <span v-if="activeTab === t.id" class="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand-500" />
        </button>
      </div>
    </div>

    <div class="grid gap-8 py-6 lg:grid-cols-[1fr_300px]">
      <div class="min-w-0 space-y-10">
        <section id="intro" class="scroll-mt-44">
          <h2 class="mb-4 text-lg font-extrabold">معرفی محصول</h2>
          <div class="relative text-sm leading-8 text-muted" :class="!introOpen && 'max-h-40 overflow-hidden'">
            <p>{{ p.short }}</p>
            <p class="mt-3">{{ p.title }} محصولی از برند {{ brand!.title }} است که با تمرکز بر کیفیت و طراحی مدرن عرضه شده است. ویژگی‌هایی مانند {{ p.features.map((f) => f[0]).join('، ') }} آن را به یکی از گزینه‌های جذاب بازار در رده خود تبدیل کرده است. بدنه مقاوم و جزئیات دقیق ساخت، حس یک محصول پرمیوم را به کاربر منتقل می‌کند.</p>
            <p class="mt-3">این کالا با گارانتی معتبر و ضمانت اصالت از تکانو عرضه می‌شود و در صورت هرگونه مشکل، تیم پشتیبانی در کنار شما خواهد بود.</p>
            <div v-if="!introOpen" class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-page" />
          </div>
          <button class="mt-2 text-sm font-semibold text-brand-600" @click="introOpen = !introOpen">{{ introOpen ? 'بستن' : 'ادامه مطلب' }}</button>
        </section>

        <section id="specs" class="scroll-mt-44">
          <h2 class="mb-4 text-lg font-extrabold">مشخصات فنی</h2>
          <div class="space-y-6">
            <div v-for="g in p.specs" :key="g.title" class="grid gap-3 md:grid-cols-[180px_1fr]">
              <p class="text-sm font-bold">{{ g.title }}</p>
              <dl class="card divide-line overflow-hidden">
                <div v-for="it in g.items" :key="it[0]" class="grid grid-cols-[140px_1fr] gap-4 px-4 py-3 text-[13px]">
                  <dt class="text-muted">{{ it[0] }}</dt><dd class="font-medium">{{ it[1] }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="reviews" class="scroll-mt-44">
          <h2 class="mb-4 text-lg font-extrabold">دیدگاه کاربران</h2>
          <div class="grid gap-6 md:grid-cols-[240px_1fr]">
            <div class="card h-fit p-5">
              <p class="text-4xl font-black">{{ fa(p.rating) }} <span class="text-base font-medium text-muted">از ۵</span></p>
              <Stars :value="p.rating" size="size-4" class="mt-2" />
              <p class="mt-1 text-xs text-muted">از مجموع {{ fa(p.reviewCount) }} امتیاز</p>
              <div class="mt-4 space-y-1.5">
                <div v-for="r in ratingBars" :key="r.s" class="flex items-center gap-2 text-[11px]">
                  <span class="w-3">{{ fa(r.s) }}</span>
                  <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-page"><div class="h-full rounded-full bg-amber-400" :style="{ width: r.pct + '%' }" /></div>
                  <span class="w-7 text-muted">{{ fa(r.pct) }}٪</span>
                </div>
              </div>
              <button class="btn btn-soft mt-5 w-full" @click="newReview.open = true">ثبت دیدگاه</button>
            </div>
            <div class="space-y-3">
              <article v-for="r in reviews" :key="r.id" class="card p-5">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <span class="grid size-10 place-items-center rounded-full bg-page font-bold text-muted">{{ r.author[0] }}</span>
                    <div>
                      <p class="text-sm font-bold">{{ r.title }}</p>
                      <p class="text-[11px] text-muted">{{ r.author }} · {{ r.date }} <span v-if="r.bought" class="text-emerald-600">· خریدار</span></p>
                    </div>
                  </div>
                  <span class="badge bg-amber-400/15 text-amber-600"><Star class="size-3 fill-current" /> {{ fa(r.rating) }}</span>
                </div>
                <p class="mt-3 text-sm leading-7">{{ r.body }}</p>
                <div v-if="r.pros?.length || r.cons?.length" class="mt-3 space-y-1 text-xs">
                  <p v-for="x in r.pros" :key="x" class="flex items-center gap-1.5 text-emerald-600"><Plus class="size-3.5" /> {{ x }}</p>
                  <p v-for="x in r.cons" :key="x" class="flex items-center gap-1.5 text-brand-600"><Minus class="size-3.5" /> {{ x }}</p>
                </div>
                <div class="mt-4 flex items-center justify-end gap-3 text-xs text-muted">
                  آیا مفید بود؟
                  <button class="flex items-center gap-1 hover:text-emerald-600"><ThumbsUp class="size-4" /> {{ fa(r.likes) }}</button>
                  <button class="flex items-center gap-1 hover:text-brand-600"><ThumbsDown class="size-4" /></button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="qa" class="scroll-mt-44">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="text-lg font-extrabold">پرسش و پاسخ</h2>
            <button class="btn btn-soft h-10" @click="useToast().push('پرسش شما ثبت شد', 'success')">ثبت پرسش</button>
          </div>
          <div class="space-y-3">
            <article v-for="q in questions" :key="q.id" class="card p-5">
              <p class="flex items-start gap-2 text-sm font-bold"><MessageCircle class="mt-0.5 size-4 shrink-0 text-brand-500" /> {{ q.body }}</p>
              <p class="mr-6 mt-1 text-[11px] text-muted">{{ q.author }} · {{ q.date }}</p>
              <div v-for="(a, i) in q.answers" :key="i" class="mr-6 mt-3 rounded-2xl bg-page p-3 text-[13px] leading-6">
                <p class="mb-1 text-[11px] font-bold" :class="a.seller ? 'text-brand-600' : 'text-muted'">{{ a.author }} <span v-if="a.seller" class="badge bg-brand-50 text-brand-600 dark:bg-brand-500/10">فروشنده</span></p>
                {{ a.body }}
              </div>
            </article>
          </div>
        </section>
      </div>

      <aside class="hidden lg:block">
        <div class="card sticky top-44 p-4">
          <div class="flex gap-3">
            <img :src="p.image" alt="" class="size-16 rounded-xl object-cover">
            <p class="line-clamp-2 text-xs leading-5">{{ p.title }}</p>
          </div>
          <p class="mt-3 text-left text-lg font-black">{{ fa(p.price) }} <span class="text-xs font-medium text-muted">تومان</span></p>
          <button class="btn btn-primary mt-3 w-full" @click="addToCart">افزودن به سبد</button>
        </div>
      </aside>
    </div>

    <ProductRail :products="relatedItems" title="کالاهای مشابه" class="mt-6" />
    <ProductRail v-if="recentItems.length" :products="recentItems" title="بازدیدهای اخیر شما" class="mt-12" />

    <!-- mobile buy bar -->
    <div class="fixed inset-x-0 bottom-[62px] z-30 flex items-center gap-3 border-t border-line bg-card p-3 lg:hidden">
      <button class="btn btn-primary flex-1" @click="addToCart">افزودن به سبد</button>
      <Price :price="p.price" :old-price="p.oldPrice" />
    </div>

    <!-- zoom -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="zoom" class="fixed inset-0 z-[70] flex flex-col bg-black/95 p-4" @click.self="zoom = false">
          <button class="mr-auto grid size-11 place-items-center rounded-full bg-white/10 text-white" aria-label="بستن" @click="zoom = false"><X /></button>
          <img :src="p.images[imgIdx]?.replace('w=1000', 'w=1800')" :alt="p.title" class="m-auto max-h-[78dvh] max-w-full rounded-2xl object-contain">
          <div class="flex justify-center gap-2">
            <button v-for="(im, i) in p.images" :key="im" class="size-14 overflow-hidden rounded-xl border-2" :class="i === imgIdx ? 'border-white' : 'border-transparent opacity-50'" @click="imgIdx = i"><img :src="im.replace('w=1000', 'w=200')" alt="" class="size-full object-cover"></button>
          </div>
        </div>
      </Transition>
    </Teleport>

    <BottomSheet v-model="newReview.open" title="ثبت دیدگاه">
      <p class="mb-2 text-sm font-bold">امتیاز شما</p>
      <div class="mb-4 flex gap-1" dir="ltr">
        <button v-for="i in 5" :key="i" :aria-label="`${i} ستاره`" @click="newReview.rating = i"><Star class="size-8" :class="i <= newReview.rating ? 'fill-amber-400 text-amber-400' : 'text-line'" /></button>
      </div>
      <label class="label" for="rv">متن دیدگاه</label>
      <textarea id="rv" v-model="newReview.text" rows="5" class="input" placeholder="تجربه خود از این کالا را بنویسید…" />
      <template #footer><button class="btn btn-primary w-full" :disabled="newReview.text.length < 5" @click="submitReview">ارسال دیدگاه</button></template>
    </BottomSheet>
  </div>
</template>
