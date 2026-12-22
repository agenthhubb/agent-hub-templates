<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Share2, GitCompareArrows, ShieldCheck, Truck, RotateCcw, Star, ThumbsUp, ShoppingCart, BadgeCheck, Copy } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, getCategory, getProduct, questions, related, reviews, toman, useCart, useCompare, useHead, useRecent, useShare, useToast, useWishlist } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'
import VQty from '@/components/VQty.vue'
import VRail from '@/components/VRail.vue'
import VTitle from '@/components/VTitle.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) throw new Error('محصول پیدا نشد')
const p = computed(() => product.value!)
useHead({ title: () => `${p.value.en} | ولت` })
const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const recent = useRecent()
const share = useShare()
const img = ref(0)
const color = ref(p.value.colors[0]?.name)
const qty = ref(1)
watch(() => route.params.slug, () => {
  img.value = 0
  qty.value = 1
  color.value = p.value.colors[0]?.name
  recent.track(p.value.id)
})
const off = computed(() => discountPercent(p.value.price, p.value.oldPrice))
const sku = computed(() => `VLT-${p.value.category.toUpperCase().slice(0, 3)}-${String(p.value.id).padStart(4, '0')}`)
const sections = [['overview', 'نمای کلی'], ['specs', 'مشخصات فنی'], ['reviews', 'نظرات'], ['qa', 'پرسش و پاسخ']] as const
const active = ref('overview')
const bar = ref(false)
let io: IntersectionObserver | undefined
onMounted(() => {
  recent.track(p.value.id)
  io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (active.value = e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
  sections.forEach(([id]) => document.getElementById(id) && io!.observe(document.getElementById(id)!))
  window.addEventListener('scroll', onScroll, { passive: true })
})
const onScroll = () => (bar.value = window.scrollY > 700)
onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('scroll', onScroll)
})
const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
function copySku() {
  navigator.clipboard?.writeText(sku.value)
  useToast().push('کد کالا کپی شد', 'success')
}
const add = () => cart.add(p.value.id, qty.value, color.value)
const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }))
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'shop', to: '/shop' }, { label: getCategory(p.category)?.en.toLowerCase() ?? '', to: `/shop?category=${p.category}` }, { label: p.title }]" />

    <div class="grid gap-4 lg:grid-cols-12">
      <section class="panel min-w-0 overflow-hidden lg:col-span-7">
        <div class="grid md:grid-cols-[84px_1fr]">
          <div class="no-scrollbar order-2 flex gap-2 overflow-x-auto border-t border-edge p-3 md:order-1 md:flex-col md:border-l md:border-t-0">
            <button v-for="(im, i) in p.images" :key="i" class="size-16 shrink-0 overflow-hidden rounded-md border-2 transition" :class="img === i ? 'border-volt' : 'border-transparent opacity-50 hover:opacity-100'" :aria-label="`تصویر ${i + 1}`" @click="img = i"><img :src="im" alt="" class="size-full object-cover"></button>
          </div>
          <div class="relative order-1 aspect-square bg-panel-2 md:order-2">
            <Transition name="fade" mode="out-in"><img :key="img" :src="p.images[img]!.replace('w=800', 'w=1200')" :alt="p.title" class="size-full object-cover"></Transition>
            <span class="mono absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-[10px] text-cyan">IMG {{ img + 1 }}/{{ p.images.length }}</span>
          </div>
        </div>
      </section>

      <section class="min-w-0 lg:col-span-5">
        <div class="panel p-5 lg:sticky lg:top-36">
          <div class="mono flex items-center justify-between text-[11px] text-dim">
            <button class="flex items-center gap-1 hover:text-volt" @click="copySku">{{ sku }} <Copy class="size-3" /></button>
            <span class="flex items-center gap-1" :class="p.stock < 6 ? 'text-hot' : 'text-ok'"><span class="size-1.5 rounded-full bg-current" />{{ p.stock < 6 ? `LOW STOCK · ${p.stock}` : 'IN STOCK' }}</span>
          </div>
          <h1 class="mt-3 text-xl font-black leading-9">{{ p.title }}</h1>
          <div class="mt-2 flex items-center gap-3 text-sm">
            <RouterLink :to="`/shop?brand=${p.brand}`" class="mono text-xs font-bold text-volt">{{ getBrand(p.brand)?.en.toUpperCase() }}</RouterLink>
            <button class="mono flex items-center gap-1 text-xs" @click="jump('reviews')"><Star class="size-3.5 fill-amber-400 text-amber-400" />{{ p.rating }} <span class="text-dim">/ {{ p.reviewCount }} reviews</span></button>
          </div>
          <dl class="mono mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-edge bg-edge text-[11px]">
            <div v-for="f in p.features" :key="f[0]" class="bg-panel-2 p-3"><dt class="font-sans text-dim">{{ f[0] }}</dt><dd class="mt-1 font-semibold">{{ f[1] }}</dd></div>
          </dl>
          <div v-if="p.colors.length" class="mt-5">
            <p class="v-label">رنگ: <span class="text-ink">{{ color }}</span></p>
            <div class="flex flex-wrap gap-2">
              <button v-for="c in p.colors" :key="c.name" class="flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition" :class="color === c.name ? 'border-volt bg-volt/10' : 'border-edge'" @click="color = c.name"><span class="size-4 rounded border border-black/10" :style="{ background: c.hex }" />{{ c.name }}</button>
            </div>
          </div>
          <div class="mt-5 border-t border-dashed border-edge pt-5">
            <p v-if="off" class="mono text-xs"><del class="text-dim">{{ fa(p.oldPrice!) }}</del> <span class="text-hot">-{{ off }}% · صرفه‌جویی {{ fa(p.oldPrice! - p.price) }}</span></p>
            <p class="mono text-3xl font-extrabold">{{ fa(p.price) }} <span class="font-sans text-sm font-medium text-dim">تومان</span></p>
            <div class="mt-4 flex flex-wrap gap-2">
              <VQty v-model="qty" :min="1" :max="p.stock" class="h-12" />
              <button class="v-btn v-btn-volt order-last h-12 w-full sm:order-none sm:w-auto sm:flex-1" @click="add"><ShoppingCart class="size-4" />افزودن به سبد</button>
              <button class="v-ico size-12" :aria-label="wish.has(p.id) ? 'حذف از علاقه‌مندی' : 'علاقه‌مندی'" @click="wish.toggle(p.id)"><Heart class="size-5" :class="wish.has(p.id) && 'fill-hot text-hot'" /></button>
              <button class="v-ico size-12" :class="compare.has(p.id) && '!border-volt text-volt'" aria-label="مقایسه" @click="compare.toggle(p.id)"><GitCompareArrows class="size-5" /></button>
            </div>
          </div>
          <ul class="mt-4 space-y-2 text-xs">
            <li v-for="x in [[Truck, 'ارسال اکسپرس تهران — تحویل امروز'], [ShieldCheck, 'گارانتی ۱۸ ماهه + ضمانت اصالت'], [RotateCcw, '۷ روز مهلت تست و بازگشت']]" :key="String(x[1])" class="flex items-center gap-2 text-dim"><component :is="x[0]" class="size-4 text-volt" />{{ x[1] }}</li>
          </ul>
        </div>
      </section>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-[200px_1fr]">
      <nav class="no-scrollbar sticky top-[8.5rem] z-20 -mx-4 flex gap-1 overflow-x-auto border-y border-edge bg-bg/90 px-4 py-2 backdrop-blur lg:top-40 lg:mx-0 lg:h-fit lg:flex-col lg:border-0 lg:bg-transparent lg:p-0" aria-label="بخش‌ها">
        <button v-for="s in sections" :key="s[0]" class="mono flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-right text-xs font-semibold transition" :class="active === s[0] ? 'bg-volt/10 text-volt' : 'text-dim hover:text-ink'" @click="jump(s[0])"><span class="h-4 w-0.5 rounded-full" :class="active === s[0] ? 'bg-volt' : 'bg-edge'" /><span class="font-sans">{{ s[1] }}</span></button>
      </nav>
      <div class="space-y-10">
        <section id="overview" class="scroll-mt-40">
          <VTitle title="نمای کلی" code="overview" />
          <div class="panel p-6 leading-8 text-dim"><p class="text-ink">{{ p.short }}</p><p class="mt-3">{{ p.en }} برای کاربرانی ساخته شده که کارایی پایدار و کیفیت ساخت برایشان مهم است. همه نسخه‌های فروخته‌شده در ولت پلمب، اصل و دارای گارانتی رسمی هستند و پیش از ارسال تست کیفیت می‌شوند.</p></div>
        </section>
        <section id="specs" class="scroll-mt-40">
          <VTitle title="مشخصات فنی" code="spec_sheet" />
          <div class="panel overflow-hidden">
            <template v-for="g in p.specs" :key="g.title">
              <p class="mono border-b border-edge bg-panel-2 px-5 py-2.5 text-[11px] font-bold uppercase text-volt">{{ g.title }}</p>
              <dl class="rows border-b border-edge last:border-0">
                <div v-for="r in g.items" :key="r[0]" class="grid grid-cols-[140px_1fr] gap-4 px-5 py-3 text-sm md:grid-cols-[220px_1fr]"><dt class="text-dim">{{ r[0] }}</dt><dd class="mono font-semibold">{{ r[1] }}</dd></div>
              </dl>
            </template>
          </div>
        </section>
        <section id="reviews" class="scroll-mt-40">
          <VTitle title="نظرات کاربران" code="reviews" />
          <div class="grid gap-3 md:grid-cols-[240px_1fr]">
            <div class="panel h-fit p-5">
              <p class="mono text-5xl font-extrabold">{{ p.rating }}<span class="text-lg text-dim">/5</span></p>
              <div class="mt-4 space-y-1.5">
                <div v-for="d in dist" :key="d.s" class="mono flex items-center gap-2 text-[11px]"><span>{{ d.s }}★</span><span class="h-1.5 flex-1 rounded-full bg-panel-2"><span class="block h-full rounded-full bg-volt" :style="{ width: (d.n / reviews.length) * 100 + '%' }" /></span><span class="w-4 text-dim">{{ d.n }}</span></div>
              </div>
            </div>
            <div class="space-y-2">
              <article v-for="r in reviews" :key="r.id" class="panel p-5">
                <div class="flex flex-wrap items-center gap-2 text-xs"><b class="text-sm">{{ r.author }}</b><span v-if="r.bought" class="v-tag bg-ok/10 text-ok"><BadgeCheck class="size-3" />VERIFIED</span><span class="mono text-dim">{{ r.date }}</span><span class="mono ms-auto text-amber-500">{{ '★'.repeat(r.rating) }}<span class="text-edge">{{ '★'.repeat(5 - r.rating) }}</span></span></div>
                <p class="mt-3 font-bold">{{ r.title }}</p>
                <p class="mt-1 text-sm leading-7 text-dim">{{ r.body }}</p>
                <div v-if="r.pros || r.cons" class="mono mt-3 grid gap-1 text-[11px] sm:grid-cols-2">
                  <p v-for="x in r.pros" :key="x" class="text-ok">+ <span class="font-sans">{{ x }}</span></p>
                  <p v-for="x in r.cons" :key="x" class="text-hot">− <span class="font-sans">{{ x }}</span></p>
                </div>
                <button class="mono mt-3 flex items-center gap-1 text-[11px] text-dim hover:text-volt"><ThumbsUp class="size-3" />HELPFUL ({{ r.likes }})</button>
              </article>
            </div>
          </div>
        </section>
        <section id="qa" class="scroll-mt-40">
          <VTitle title="پرسش و پاسخ" code="q&a" />
          <div class="space-y-2">
            <details v-for="q in questions" :key="q.id" class="panel group p-5" open>
              <summary class="flex cursor-pointer list-none items-start gap-3 font-bold"><span class="mono text-volt">Q.</span>{{ q.body }}</summary>
              <div v-for="(a, i) in q.answers" :key="i" class="mt-3 flex gap-3 border-t border-edge pt-3 text-sm leading-7 text-dim"><span class="mono font-bold text-ok">A.</span><p><b v-if="a.seller" class="text-ink">[فروشنده] </b>{{ a.body }}</p></div>
            </details>
          </div>
        </section>
      </div>
    </div>

    <div class="mt-16 space-y-14">
      <VRail :products="related(p)" title="کالاهای مشابه" code="related" />
      <VRail v-if="recent.items.value.length > 1" :products="recent.items.value.filter((x) => x.id !== p.id)" title="اخیراً دیده‌اید" code="history" />
    </div>

    <Transition name="drop">
      <div v-if="bar" class="fixed inset-x-0 bottom-[61px] z-30 border-t border-edge bg-panel/95 backdrop-blur-xl lg:bottom-auto lg:top-0 lg:border-b lg:border-t-0">
        <div class="shell flex h-16 items-center gap-3">
          <img :src="p.image" alt="" class="hidden size-10 rounded-md object-cover sm:block">
          <p class="hidden flex-1 truncate text-sm font-bold sm:block">{{ p.title }}</p>
          <p class="mono flex-1 font-extrabold sm:flex-none">{{ toman(p.price) }}</p>
          <button class="v-btn v-btn-volt h-10" @click="add"><ShoppingCart class="size-4" />افزودن</button>
          <button class="v-ico hidden md:grid" aria-label="اشتراک" @click="share(p.title)"><Share2 class="size-4" /></button>
        </div>
      </div>
    </Transition>
  </div>
</template>
