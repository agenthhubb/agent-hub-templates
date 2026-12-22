<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { discountPercent, fa, getBrand, getCategory, getProduct, questions, related, reviews, toman, useCart, useCompare, useHead, useRecent, useShare, useWishlist } from '@templates/storefront'
import MCard from '@/components/MCard.vue'
import MCrumbs from '@/components/MCrumbs.vue'
import MHead from '@/components/MHead.vue'
import MQty from '@/components/MQty.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) throw new Error('محصول پیدا نشد')
const p = computed(() => product.value!)
useHead({ title: () => `${p.value.en} — مینو` })
const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const recent = useRecent()
const share = useShare()
const color = ref(p.value.colors[0]?.name)
const qty = ref(1)
const strip = ref<HTMLElement | null>(null)
const cur = ref(0)
const open = ref<string | null>('specs')
watch(() => route.params.slug, () => {
  qty.value = 1
  color.value = p.value.colors[0]?.name
  cur.value = 0
  strip.value?.scrollTo({ left: 0 })
  recent.track(p.value.id)
})
onMounted(() => recent.track(p.value.id))
function onStrip() {
  const el = strip.value
  if (!el) return
  cur.value = Math.round(Math.abs(el.scrollLeft) / (el.scrollWidth / p.value.images.length))
}
function go(i: number) {
  const el = strip.value
  if (!el) return
  el.scrollTo({ left: -(el.scrollWidth / p.value.images.length) * i, behavior: 'smooth' })
}
const off = computed(() => discountPercent(p.value.price, p.value.oldPrice))
const add = () => cart.add(p.value.id, qty.value, color.value)
const toggle = (k: string) => (open.value = open.value === k ? null : k)
</script>

<template>
  <div>
    <div class="frame"><MCrumbs :items="[{ label: getCategory(p.category)?.title ?? '', to: `/shop?category=${p.category}` }, { label: p.en }]" /></div>
    <section class="relative border-y border-rule">
      <div ref="strip" class="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" @scroll.passive="onStrip">
        <div v-for="(im, i) in p.images" :key="i" class="relative w-[88%] shrink-0 snap-start border-l border-rule bg-sub md:w-[48%] lg:w-[40%]">
          <img :src="im.replace('w=800', 'w=1200')" :alt="`${p.title} — ${i + 1}`" class="aspect-[4/5] w-full object-cover">
          <span class="num absolute bottom-3 right-3 bg-bg px-2 py-0.5 text-xs">{{ fa(i + 1) }} / {{ fa(p.images.length) }}</span>
        </div>
      </div>
      <div class="frame absolute inset-x-0 bottom-3 hidden justify-end gap-1 md:flex">
        <button v-for="(_, i) in p.images" :key="i" class="h-1 w-8 transition" :class="cur === i ? 'bg-accent' : 'bg-fg/30'" :aria-label="`تصویر ${i + 1}`" @click="go(i)" />
      </div>
    </section>

    <section class="frame grid gap-10 py-10 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <p class="label">{{ getBrand(p.brand)?.title }} — {{ getCategory(p.category)?.title }}</p>
        <h1 class="mt-3 text-4xl font-black leading-tight md:text-5xl" dir="ltr" style="text-align: right">{{ p.en }}</h1>
        <p class="mt-3 text-sm leading-7 text-mute">{{ p.title }}</p>
        <button class="mt-4 text-sm" @click="open = 'reviews'"><span class="text-accent">{{ '●'.repeat(Math.round(p.rating)) }}</span><span class="text-soft">{{ '●'.repeat(5 - Math.round(p.rating)) }}</span> <span class="num ms-1">{{ fa(p.rating) }}</span> <span class="text-mute">· {{ fa(p.reviewCount) }} نظر</span></button>
      </div>
      <div class="text-[15px] leading-8 lg:col-span-4">
        <p>{{ p.short }}</p>
        <dl class="ruled mt-6 border-y border-soft text-sm">
          <div v-for="f in p.features" :key="f[0]" class="flex justify-between gap-4 py-2.5"><dt class="text-mute">{{ f[0] }}</dt><dd>{{ f[1] }}</dd></div>
        </dl>
      </div>
      <div class="lg:col-span-4">
        <div class="border border-rule p-6 lg:sticky lg:top-24">
          <p class="num text-3xl font-black">{{ fa(p.price) }} <span class="text-sm font-normal text-mute">تومان</span></p>
          <p v-if="off" class="num mt-1 text-sm"><del class="text-mute">{{ fa(p.oldPrice!) }}</del> <span class="text-accent">−{{ fa(off) }}٪</span></p>
          <div v-if="p.colors.length" class="mt-6">
            <p class="label mb-3">رنگ — <span class="text-fg">{{ color }}</span></p>
            <div class="flex gap-2"><button v-for="c in p.colors" :key="c.name" class="size-9 border transition" :class="color === c.name ? 'border-fg p-1' : 'border-soft p-1.5'" :aria-label="c.name" @click="color = c.name"><span class="block size-full" :style="{ background: c.hex }" /></button></div>
          </div>
          <div class="mt-6 flex items-center gap-3"><span class="label">تعداد</span><MQty v-model="qty" :min="1" :max="p.stock" /><span v-if="p.stock < 6" class="text-xs text-accent">فقط {{ fa(p.stock) }} عدد</span></div>
          <button class="m-btn m-btn-fill mt-6 h-14 w-full text-base" @click="add">افزودن به سبد — {{ fa(p.price * qty) }}</button>
          <div class="mt-4 flex justify-between text-sm">
            <button class="m-link" @click="wish.toggle(p.id)">{{ wish.has(p.id) ? '● نشان‌شده' : '○ نشان کردن' }}</button>
            <button class="m-link" @click="compare.toggle(p.id)">{{ compare.has(p.id) ? '− از مقایسه' : '+ مقایسه' }}</button>
            <button class="m-link" @click="share(p.title)">اشتراک</button>
          </div>
          <ul class="ruled mt-6 border-t border-soft text-xs text-mute"><li class="py-2.5">ارسال رایگان بالای ۵ میلیون · تهران همان روز</li><li class="py-2.5">۱۸ ماه گارانتی رسمی</li><li class="py-2.5">۷ روز فرصت بازگشت</li></ul>
        </div>
      </div>
    </section>

    <section class="frame">
      <div class="border-t border-rule">
        <div v-for="sec in [{ k: 'specs', t: 'مشخصات کامل' }, { k: 'reviews', t: `نظرها (${fa(reviews.length)})` }, { k: 'qa', t: 'پرسش‌ها' }, { k: 'ship', t: 'ارسال و بازگشت' }]" :key="sec.k" class="border-b border-rule">
          <button class="flex w-full items-center justify-between py-6 text-right text-2xl font-black md:text-3xl" :aria-expanded="open === sec.k" @click="toggle(sec.k)">{{ sec.t }}<span class="text-xl font-light">{{ open === sec.k ? '−' : '+' }}</span></button>
          <div v-if="open === sec.k" class="pb-10">
            <div v-if="sec.k === 'specs'" class="grid gap-10 md:grid-cols-2">
              <div v-for="g in p.specs" :key="g.title"><p class="label mb-2">{{ g.title }}</p><dl class="ruled border-t border-soft text-sm"><div v-for="r in g.items" :key="r[0]" class="grid grid-cols-2 gap-4 py-3"><dt class="text-mute">{{ r[0] }}</dt><dd>{{ r[1] }}</dd></div></dl></div>
            </div>
            <div v-else-if="sec.k === 'reviews'" class="grid gap-x-10 gap-y-8 md:grid-cols-2">
              <article v-for="r in reviews" :key="r.id" class="border-t border-soft pt-4">
                <p class="flex justify-between text-sm"><b>{{ r.author }}<span v-if="r.bought" class="ms-2 text-xs font-normal text-mute">خریدار</span></b><span class="text-accent">{{ '●'.repeat(r.rating) }}</span></p>
                <p class="mt-3 font-black">«{{ r.title }}»</p>
                <p class="mt-2 text-sm leading-7 text-mute">{{ r.body }}</p>
                <p class="label mt-3">{{ r.date }} · {{ fa(r.likes) }} نفر مفید دانستند</p>
              </article>
            </div>
            <div v-else-if="sec.k === 'qa'" class="max-w-3xl space-y-8">
              <div v-for="q in questions" :key="q.id"><p class="font-black">— {{ q.body }}</p><p v-for="(a, i) in q.answers" :key="i" class="mt-2 border-r-2 border-accent pr-4 text-sm leading-7 text-mute">{{ a.body }} <span class="text-xs">({{ a.seller ? 'مینو' : a.author }})</span></p></div>
            </div>
            <div v-else class="max-w-2xl space-y-3 leading-8 text-mute"><p>سفارش‌های تهران همان روز و سایر شهرها ۲ تا ۴ روز کاری تحویل می‌شوند. برای سفارش‌های بالای ۵ میلیون تومان ارسال رایگان است.</p><p>اگر از خرید راضی نبودی، تا ۷ روز فرصت داری کالا را با بسته‌بندی سالم برگردانی.</p></div>
          </div>
        </div>
      </div>
    </section>

    <section class="frame mt-24">
      <MHead title="شاید این‌ها هم" />
      <div class="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"><MCard v-for="r in related(p, 4)" :key="r.id" :product="r" /></div>
    </section>
    <section v-if="recent.items.value.length > 1" class="frame mt-20">
      <MHead title="دیده‌شده‌ها" />
      <div class="no-scrollbar flex gap-4 overflow-x-auto"><RouterLink v-for="r in recent.items.value.filter((x) => x.id !== p.id)" :key="r.id" :to="`/product/${r.slug}`" class="w-32 shrink-0 text-xs"><img :src="r.image" alt="" class="aspect-[4/5] w-full object-cover"><p class="mt-2 truncate">{{ r.en }}</p></RouterLink></div>
    </section>

    <div class="fixed inset-x-0 bottom-14 z-30 flex items-center border-t border-rule bg-bg lg:hidden">
      <p class="num flex-1 px-4 text-sm font-black">{{ toman(p.price) }}</p>
      <button class="h-12 bg-accent px-6 text-sm font-semibold text-white" @click="add">افزودن به سبد</button>
    </div>
  </div>
</template>
