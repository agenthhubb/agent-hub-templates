<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Share2, GitCompareArrows, ShieldCheck, Truck, RotateCcw, Check, ThumbsUp, MessageCircle, BadgeCheck, Star, ShoppingBag } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, getCategory, getProduct, questions, related, reviews, toman, useCart, useCompare, useHead, useRecent, useShare, useWishlist } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'
import PModal from '@/components/PModal.vue'
import PQty from '@/components/PQty.vue'
import PRail from '@/components/PRail.vue'
import PStars from '@/components/PStars.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) throw new Error('محصول پیدا نشد')
const p = computed(() => product.value!)
useHead({ title: () => `${p.value.title} | پرتو` })

const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const recent = useRecent()
const share = useShare()
onMounted(() => recent.track(p.value.id))

const img = ref(0)
const color = ref(p.value.colors[0]?.name)
const qty = ref(1)
const tab = ref<'about' | 'specs' | 'reviews' | 'qa'>('about')
watch(() => route.params.slug, () => {
  img.value = 0
  qty.value = 1
  color.value = p.value.colors[0]?.name
  recent.track(p.value.id)
})
const off = computed(() => discountPercent(p.value.price, p.value.oldPrice))
const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }))
const reviewOpen = ref(false)
const reviewSent = ref(false)
const stars = ref(5)
function add() {
  cart.add(p.value.id, qty.value, color.value)
}
const tabs = [['about', 'معرفی'], ['specs', 'مشخصات'], ['reviews', 'نظرات'], ['qa', 'پرسش‌ها']] as const
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: getCategory(p.category)?.title ?? '', to: `/shop?category=${p.category}` }, { label: p.title }]" />

    <div class="grid gap-6 lg:grid-cols-12">
      <section class="lg:col-span-7">
        <div class="tile relative overflow-hidden p-3">
          <div class="relative aspect-square overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-primary/[.06] to-peach/[.12] md:aspect-[5/4]">
            <Transition name="fade" mode="out-in"><img :key="img" :src="p.images[img]!.replace('w=800', 'w=1200')" :alt="p.title" class="size-full object-cover"></Transition>
            <span v-if="off" class="p-badge absolute right-4 top-4 bg-gradient-to-l from-[#e46fb1] to-peach px-3 py-1 text-sm text-white">{{ fa(off) }}٪</span>
          </div>
          <div class="mt-3 flex justify-center gap-2">
            <button v-for="(im, i) in p.images" :key="i" class="size-16 overflow-hidden rounded-2xl ring-2 transition md:size-20" :class="img === i ? 'ring-primary' : 'ring-transparent opacity-60 hover:opacity-100'" :aria-label="`تصویر ${i + 1}`" @click="img = i"><img :src="im" alt="" class="size-full object-cover"></button>
          </div>
        </div>
      </section>

      <section class="lg:col-span-5">
        <div class="tile p-6 lg:sticky lg:top-28">
          <div class="flex items-center justify-between text-xs">
            <RouterLink :to="`/shop?brand=${p.brand}`" class="p-badge bg-primary/10 py-1 text-primary">{{ getBrand(p.brand)?.title }}</RouterLink>
            <div class="flex">
              <button class="p-round" aria-label="علاقه‌مندی" @click="wish.toggle(p.id)"><Heart class="size-5" :class="wish.has(p.id) && 'fill-rose-500 text-rose-500'" /></button>
              <button class="p-round" :class="compare.has(p.id) && 'text-primary'" aria-label="مقایسه" @click="compare.toggle(p.id)"><GitCompareArrows class="size-5" /></button>
              <button class="p-round" aria-label="اشتراک‌گذاری" @click="share(p.title)"><Share2 class="size-5" /></button>
            </div>
          </div>
          <h1 class="mt-3 text-xl font-black leading-9 md:text-2xl md:leading-10">{{ p.title }}</h1>
          <p class="mt-1 text-sm text-muted" dir="ltr">{{ p.en }}</p>
          <button class="mt-3 flex items-center gap-2 text-sm" @click="tab = 'reviews'"><PStars :value="p.rating" /><b>{{ fa(p.rating) }}</b><span class="text-muted">({{ fa(p.reviewCount) }} نظر)</span></button>

          <div v-if="p.colors.length" class="mt-6">
            <p class="p-label">رنگ: <span class="text-ink">{{ color }}</span></p>
            <div class="flex gap-2">
              <button v-for="c in p.colors" :key="c.name" class="grid size-11 place-items-center rounded-2xl ring-2 ring-offset-2 ring-offset-card transition" :class="color === c.name ? 'ring-primary' : 'ring-transparent'" :style="{ background: c.hex }" :aria-label="c.name" @click="color = c.name">
                <Check v-if="color === c.name" class="size-4" :class="['#f4f4f5', '#c9ccd1', '#e9c94a', '#d8b26e'].includes(c.hex) ? 'text-black' : 'text-white'" />
              </button>
            </div>
          </div>

          <div class="mt-6 rounded-3xl bg-gradient-to-br from-primary/[.07] to-peach/[.12] p-5">
            <div class="flex items-end justify-between">
              <div>
                <p v-if="off" class="flex items-center gap-2 text-sm"><del class="text-muted">{{ fa(p.oldPrice!) }}</del><span class="p-badge bg-rose-500 text-white">{{ fa(off) }}٪</span></p>
                <p class="text-3xl font-black">{{ fa(p.price) }} <span class="text-sm font-medium text-muted">تومان</span></p>
              </div>
              <PQty v-model="qty" :min="1" :max="p.stock" />
            </div>
            <p v-if="p.stock < 6" class="mt-2 text-xs font-bold text-rose-500">فقط {{ fa(p.stock) }} عدد در انبار باقی مانده</p>
            <button class="p-btn p-btn-main mt-4 h-13 w-full text-base" @click="add"><ShoppingBag class="size-5" />افزودن به سبد</button>
            <p class="mt-3 text-center text-xs text-muted">یا ۴ قسط {{ toman(Math.round(p.price / 4)) }} بدون کارمزد</p>
          </div>
          <ul class="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
            <li v-for="x in [[Truck, 'ارسال سریع'], [ShieldCheck, '۱۸ ماه گارانتی'], [RotateCcw, '۷ روز بازگشت']]" :key="String(x[1])" class="rounded-2xl bg-primary/[.05] p-3"><component :is="x[0]" class="mx-auto mb-1.5 size-5 text-primary" />{{ x[1] }}</li>
          </ul>
        </div>
      </section>
    </div>

    <section class="mt-10">
      <div class="glass no-scrollbar sticky top-24 z-20 mx-auto mb-6 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5 lg:top-28">
        <button v-for="t in tabs" :key="t[0]" class="h-10 shrink-0 rounded-full px-5 text-sm font-bold transition" :class="tab === t[0] ? 'bg-gradient-to-l from-primary to-primary-2 text-white shadow' : 'text-muted'" @click="tab = t[0]">{{ t[1] }}</button>
      </div>

      <Transition name="fade" mode="out-in">
        <div v-if="tab === 'about'" key="a" class="grid gap-4 lg:grid-cols-3">
          <div class="tile p-6 leading-8 lg:col-span-2">
            <h2 class="mb-3 text-lg font-black">معرفی {{ p.en }}</h2>
            <p class="text-muted">{{ p.short }}</p>
            <p class="mt-3 text-muted">این محصول با تمرکز بر تجربه کاربری روزمره طراحی شده است؛ بدنه‌ای خوش‌دست، کارایی پایدار و پشتیبانی رسمی از ویژگی‌های بارز آن است. پرتو این کالا را با ضمانت اصالت و گارانتی معتبر عرضه می‌کند.</p>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div v-for="f in p.features" :key="f[0]" class="tile p-4"><p class="text-[11px] text-muted">{{ f[0] }}</p><p class="mt-1 font-black">{{ f[1] }}</p></div>
          </div>
        </div>
        <div v-else-if="tab === 'specs'" key="s" class="grid gap-4 md:grid-cols-2">
          <div v-for="g in p.specs" :key="g.title" class="tile p-6">
            <h3 class="mb-3 font-black">{{ g.title }}</h3>
            <dl class="sep"><div v-for="r in g.items" :key="r[0]" class="flex justify-between gap-4 py-3 text-sm"><dt class="text-muted">{{ r[0] }}</dt><dd class="text-left font-semibold">{{ r[1] }}</dd></div></dl>
          </div>
        </div>
        <div v-else-if="tab === 'reviews'" key="r" class="grid gap-4 lg:grid-cols-3">
          <div class="tile h-fit p-6 text-center">
            <p class="text-6xl font-black">{{ fa(p.rating) }}</p>
            <PStars :value="p.rating" size="size-5" class="mt-2" />
            <p class="mt-1 text-xs text-muted">از {{ fa(p.reviewCount) }} نظر</p>
            <div class="mt-5 space-y-2">
              <div v-for="d in dist" :key="d.s" class="flex items-center gap-2 text-xs"><span class="w-3">{{ fa(d.s) }}</span><Star class="size-3 fill-amber-400 text-amber-400" /><span class="h-2 flex-1 overflow-hidden rounded-full bg-primary/10"><span class="block h-full rounded-full bg-gradient-to-l from-primary to-peach" :style="{ width: (d.n / reviews.length) * 100 + '%' }" /></span></div>
            </div>
            <button class="p-btn p-btn-main mt-6 w-full" @click="reviewOpen = true">ثبت نظر</button>
          </div>
          <div class="space-y-3 lg:col-span-2">
            <article v-for="r in reviews" :key="r.id" class="tile p-5">
              <div class="flex items-center gap-3">
                <span class="grid size-10 place-items-center rounded-full bg-gradient-to-br from-primary to-peach font-black text-white">{{ r.author[0] }}</span>
                <div class="flex-1"><p class="text-sm font-bold">{{ r.author }} <span v-if="r.bought" class="p-badge bg-mint/30 text-emerald-700 dark:text-mint"><BadgeCheck class="size-3" />خریدار</span></p><p class="text-[11px] text-muted">{{ r.date }}</p></div>
                <PStars :value="r.rating" />
              </div>
              <p class="mt-3 font-bold">{{ r.title }}</p>
              <p class="mt-1 text-sm leading-7 text-muted">{{ r.body }}</p>
              <div v-if="r.pros?.length || r.cons?.length" class="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                <span v-for="x in r.pros" :key="x" class="p-badge bg-mint/25 font-semibold text-emerald-700 dark:text-mint">+ {{ x }}</span>
                <span v-for="x in r.cons" :key="x" class="p-badge bg-rose-500/10 font-semibold text-rose-600">− {{ x }}</span>
              </div>
              <button class="mt-3 flex items-center gap-1 text-xs text-muted hover:text-primary"><ThumbsUp class="size-3.5" />{{ fa(r.likes) }} نفر مفید دانستند</button>
            </article>
          </div>
        </div>
        <div v-else key="q" class="mx-auto max-w-3xl space-y-3">
          <article v-for="q in questions" :key="q.id" class="tile p-5">
            <p class="flex gap-2 font-bold"><MessageCircle class="mt-1 size-4 shrink-0 text-primary" />{{ q.body }}</p>
            <p class="mt-1 text-[11px] text-muted">{{ q.author }} · {{ q.date }}</p>
            <div v-for="(a, i) in q.answers" :key="i" class="mt-3 rounded-2xl bg-primary/[.05] p-3 text-sm leading-7"><b class="text-xs" :class="a.seller && 'text-primary'">{{ a.seller ? 'پاسخ فروشنده' : a.author }}:</b> {{ a.body }}</div>
          </article>
        </div>
      </Transition>
    </section>

    <div class="mt-16 space-y-14">
      <PRail :products="related(p)" title="کالاهای مشابه" emoji="🧩" />
      <PRail v-if="recent.items.value.length > 1" :products="recent.items.value.filter((x) => x.id !== p.id)" title="بازدیدهای اخیر شما" emoji="👀" />
    </div>

    <div class="glass fixed inset-x-3 bottom-24 z-30 flex items-center gap-3 rounded-[1.5rem] p-2.5 shadow-xl lg:hidden">
      <div class="flex-1 pr-2"><p class="text-[11px] text-muted">قیمت</p><p class="font-black">{{ toman(p.price) }}</p></div>
      <button class="p-btn p-btn-main" @click="add"><ShoppingBag class="size-4" />افزودن</button>
    </div>

    <PModal v-model="reviewOpen" title="نظر شما درباره این کالا">
      <div v-if="reviewSent" class="py-8 text-center"><p class="text-5xl">💜</p><p class="mt-3 font-black">ممنون! نظرت بعد از تأیید منتشر می‌شود.</p></div>
      <form v-else id="rv" class="space-y-4" @submit.prevent="reviewSent = true">
        <div class="flex justify-center gap-1"><button v-for="i in 5" :key="i" type="button" :aria-label="`${i} ستاره`" @click="stars = i"><Star class="size-8" :class="i <= stars ? 'fill-amber-400 text-amber-400' : 'text-primary/20'" /></button></div>
        <div><label class="p-label" for="rt">عنوان</label><input id="rt" required class="p-input"></div>
        <div><label class="p-label" for="rb">متن نظر</label><textarea id="rb" required rows="4" class="p-input" /></div>
      </form>
      <template v-if="!reviewSent" #footer><button form="rv" class="p-btn p-btn-main w-full">ارسال نظر</button></template>
    </PModal>
  </div>
</template>
