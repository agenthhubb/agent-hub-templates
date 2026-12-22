<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Share2, GitCompareArrows, BellRing, Star, ShieldCheck, Truck, RotateCcw, Store, ChevronLeft, MessageCircle, ThumbsUp, ThumbsDown, CreditCard, Check, BadgeCheck, Maximize2, X } from 'lucide-vue-next'
import { discountPercent, fa, getBrand, getCategory, getProduct, questions, related, reviews, toman, useCart, useCompare, useHead, useRecent, useShare, useToast, useWishlist } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Modal from '@/components/Modal.vue'
import ProductRail from '@/components/ProductRail.vue'
import Qty from '@/components/Qty.vue'
import Stars from '@/components/Stars.vue'

const route = useRoute()
const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) throw new Error('محصول پیدا نشد')
const p = computed(() => product.value!)
useHead({ title: () => `${p.value.title} | آرکا` })
const cart = useCart()
const wish = useWishlist()
const compare = useCompare()
const recent = useRecent()
const share = useShare()
const img = ref(0)
const zoom = ref(false)
const color = ref(p.value.colors[0]?.name)
const qty = ref(1)
const more = ref(false)
watch(() => route.params.slug, () => {
  img.value = 0
  qty.value = 1
  color.value = p.value.colors[0]?.name
  recent.track(p.value.id)
})
onMounted(() => recent.track(p.value.id))
const off = computed(() => discountPercent(p.value.price, p.value.oldPrice))
const add = () => cart.add(p.value.id, qty.value, color.value)
const active = ref('intro')
const jump = (id: string) => {
  active.value = id
  nextTick(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}
const dist = [5, 4, 3, 2, 1].map((s) => ({ s, n: reviews.filter((r) => r.rating === s).length }))
const rSort = ref<'new' | 'top' | 'buyer'>('new')
const rList = computed(() => (rSort.value === 'top' ? [...reviews].sort((a, b) => b.rating - a.rating) : rSort.value === 'buyer' ? reviews.filter((r) => r.bought) : reviews))
const writeOpen = ref(false)
const sent = ref(false)
const stars = ref(5)
const notify = () => useToast().push('موجود شد خبرتان می‌کنیم', 'success')
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: getCategory(p.category)?.title ?? '', to: `/shop?category=${p.category}` }, { label: p.title }]" />
    <div class="grid gap-8 lg:grid-cols-2">
      <section><div class="lg:sticky lg:top-24">
        <div class="flex gap-3">
          <div class="flex flex-col gap-1">
            <button class="icon-btn" :aria-label="wish.has(p.id) ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'" @click="wish.toggle(p.id)"><Heart class="size-5" :class="wish.has(p.id) && 'fill-hot text-hot'" /></button>
            <button class="icon-btn" :class="compare.has(p.id) && 'text-primary'" aria-label="مقایسه" @click="compare.toggle(p.id)"><GitCompareArrows class="size-5" /></button>
            <button class="icon-btn" aria-label="اشتراک‌گذاری" @click="share(p.title)"><Share2 class="size-5" /></button>
            <button class="icon-btn" aria-label="اطلاع از تخفیف" @click="notify"><BellRing class="size-5" /></button>
          </div>
          <div class="flex-1">
            <button class="arch group relative block aspect-[4/5] w-full overflow-hidden bg-tint-a" aria-label="بزرگ‌نمایی" @click="zoom = true">
              <Transition name="fade" mode="out-in"><img :key="img" :src="p.images[img]" :alt="p.title" class="size-full object-cover"></Transition>
              <span class="absolute bottom-3 left-3 rounded-lg bg-surface/90 px-2 py-1 text-xs font-bold">{{ fa(img + 1) }} / {{ fa(p.images.length) }}</span>
              <Maximize2 class="absolute right-3 top-3 size-5 opacity-0 transition group-hover:opacity-70" />
            </button>
            <div class="mt-3 flex gap-2"><button v-for="(im, i) in p.images" :key="i" class="arch h-20 w-16 overflow-hidden border-2 transition" :class="img === i ? 'border-primary' : 'border-transparent opacity-60'" :aria-label="`تصویر ${i + 1}`" @click="img = i"><img :src="im" alt="" class="size-full object-cover"></button></div>
          </div>
        </div>
      </div></section>

      <section>
        <RouterLink :to="`/shop?brand=${p.brand}`" class="text-xs font-bold text-primary">{{ getBrand(p.brand)?.title }}</RouterLink>
        <h1 class="mt-2 text-2xl font-black leading-[1.7]">{{ p.title }}</h1>
        <p class="mt-1 text-xs text-muted" dir="ltr" style="text-align: right">{{ p.en }}</p>
        <div class="mt-3 flex flex-wrap items-center gap-3 text-xs">
          <span class="flex items-center gap-1"><Star class="size-4 fill-star text-star" /><b>{{ fa(p.rating) }}</b><span class="text-muted">({{ fa(p.reviewCount) }} دیدگاه)</span></span>
          <button class="text-primary" @click="jump('qa')">{{ fa(questions.length) }} پرسش و پاسخ</button>
          <span class="badge bg-primary-soft text-primary"><BadgeCheck class="size-3.5" />ضمانت اصالت کالا</span>
        </div>
        <div class="mt-5 flex items-center gap-3 rounded-2xl bg-gradient-to-l from-primary-soft to-sunken p-4">
          <span class="grid size-10 place-items-center rounded-xl bg-surface text-primary"><CreditCard class="size-5" /></span>
          <div><p class="text-sm font-bold">خرید اقساطی بدون پیش‌پرداخت</p><p class="mt-0.5 text-xs text-muted">۴ قسط ماهانه <b class="text-primary">{{ toman(Math.round(p.price / 4)) }}</b></p></div>
        </div>
        <div v-if="p.colors.length" class="mt-5">
          <p class="mb-2 text-sm font-bold">رنگ: <span class="font-normal text-muted">{{ color }}</span></p>
          <div class="flex gap-2"><button v-for="c in p.colors" :key="c.name" class="flex h-10 items-center gap-2 rounded-xl border-2 px-3 text-xs font-semibold" :class="color === c.name ? 'border-primary' : 'border-line'" @click="color = c.name"><span class="size-4 rounded-full border border-black/10" :style="{ background: c.hex }" />{{ c.name }}</button></div>
        </div>
        <p class="mb-2 mt-5 text-sm font-bold">ویژگی‌های کلیدی</p>
        <div class="grid grid-cols-2 gap-2"><div v-for="f in p.features" :key="f[0]" class="rounded-xl bg-sunken p-3 text-xs"><p class="text-muted">{{ f[0] }}</p><p class="mt-1 font-bold">{{ f[1] }}</p></div></div>
        <button class="mt-3 flex items-center gap-1 text-xs font-bold text-primary" @click="jump('specs')">مشاهده مشخصات کامل <ChevronLeft class="size-4" /></button>
      <div class="mt-6">
          <div class="rounded-[1.75rem] bg-surface p-5 shadow-[0_20px_50px_-30px_rgb(240_83_45/.5)] ring-1 ring-line">
            <div class="flex items-center gap-3 border-b border-line pb-4"><span class="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><Store class="size-5" /></span><div><p class="text-sm font-bold">فروشگاه آرکا</p><p class="flex items-center gap-1 text-[11px] text-muted"><Star class="size-3 fill-star text-star" />۴٫۸ · عملکرد عالی</p></div></div>
            <p class="mt-4 flex gap-2 text-xs leading-6 text-muted"><ShieldCheck class="mt-0.5 size-4 shrink-0 text-primary" />دارای گارانتی ۱۸ ماهه؛ در صورت مغایرت امکان مرجوعی وجود دارد.</p>
            <div class="mt-4">
              <div v-if="off" class="flex items-center justify-between"><del class="text-sm text-muted">{{ fa(p.oldPrice!) }}</del><span class="badge bg-hot text-white">{{ fa(off) }}٪</span></div>
              <p class="mt-1 text-left text-2xl font-black">{{ fa(p.price) }} <span class="text-xs font-medium text-muted">تومان</span></p>
              <p v-if="off" class="text-left text-[11px] font-bold text-hot">{{ toman(p.oldPrice! - p.price) }} سود شما</p>
            </div>
            <div class="mt-4 flex items-center justify-between"><span class="text-xs text-muted">تعداد</span><Qty v-model="qty" :min="1" :max="p.stock" /></div>
            <button class="btn btn-primary mt-4 h-12 w-full" @click="add">افزودن به سبد خرید</button>
            <p v-if="p.stock < 6" class="mt-2 text-center text-[11px] font-bold text-hot">تنها {{ fa(p.stock) }} عدد در انبار باقی مانده</p>
            <ul class="mt-4 space-y-3 border-t border-line pt-4 text-xs">
              <li v-for="x in [[RotateCcw, 'هفت روز ضمانت بازگشت کالا'], [Truck, 'ارسال از ۲ روز کاری آینده'], [ShieldCheck, 'ضمانت اصالت و سلامت فیزیکی']]" :key="String(x[1])" class="flex items-center gap-2 text-muted"><component :is="x[0]" class="size-4 text-primary" />{{ x[1] }}</li>
            </ul>
          </div>
        </div>
          <p class="mb-1 mt-5 text-sm font-bold">توضیحات کوتاه</p>
        <p class="text-sm leading-7 text-muted" :class="!more && 'line-clamp-2'">{{ p.short }} این کالا با گارانتی رسمی و ضمانت اصالت عرضه می‌شود و پیش از ارسال توسط تیم کنترل کیفیت آرکا بررسی می‌شود.</p>
        <button class="mt-1 text-xs font-bold text-primary" @click="more = !more">{{ more ? 'بستن' : 'بیشتر' }}</button>
      </section>

    </div>


    <div class="mx-auto mt-12 max-w-4xl space-y-3 py-4">
      <details id="intro" class="group card scroll-mt-32 overflow-hidden" :open="active === 'intro'">
        <summary class="flex cursor-pointer list-none items-center justify-between p-5 text-lg font-black">معرفی محصول<span class="grid size-8 place-items-center rounded-full bg-primary-soft text-primary transition group-open:rotate-45">+</span></summary>
        <div class="border-t border-line p-5">
        <div class="text-sm leading-8 text-muted"><p>{{ p.short }}</p><p class="mt-3">{{ p.en }} یکی از گزینه‌های محبوب در دسته {{ getCategory(p.category)?.title }} است. طراحی خوش‌دست، کیفیت ساخت بالا و پشتیبانی رسمی، آن را به انتخابی مطمئن برای استفاده روزمره تبدیل کرده است.</p></div>
        </div>
      </details>
      <details id="specs" class="group card scroll-mt-32 overflow-hidden" :open="active === 'specs'">
        <summary class="flex cursor-pointer list-none items-center justify-between p-5 text-lg font-black">مشخصات فنی<span class="grid size-8 place-items-center rounded-full bg-primary-soft text-primary transition group-open:rotate-45">+</span></summary>
        <div class="border-t border-line p-5">
        <div class="grid gap-4 md:grid-cols-2">
          <div v-for="g in p.specs" :key="g.title" class="card p-5"><p class="mb-3 font-black">{{ g.title }}</p><dl class="divide text-sm"><div v-for="r in g.items" :key="r[0]" class="grid grid-cols-[120px_1fr] gap-3 py-2.5"><dt class="text-muted">{{ r[0] }}</dt><dd class="font-semibold">{{ r[1] }}</dd></div></dl></div>
        </div>
        </div>
      </details>
      <details id="reviews" class="group card scroll-mt-32 overflow-hidden" :open="active === 'reviews'">
        <summary class="flex cursor-pointer list-none items-center justify-between p-5 text-lg font-black">دیدگاه کاربران<span class="grid size-8 place-items-center rounded-full bg-primary-soft text-primary transition group-open:rotate-45">+</span></summary>
        <div class="border-t border-line p-5">
        <div class="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div class="card h-fit p-5">
            <div class="flex items-center gap-3"><p class="text-4xl font-black">{{ fa(p.rating) }}</p><div><Stars :value="p.rating" /><p class="mt-1 text-xs text-muted">از {{ fa(p.reviewCount) }} دیدگاه</p></div></div>
            <div class="mt-4 space-y-1.5"><div v-for="d in dist" :key="d.s" class="flex items-center gap-2 text-xs"><span class="w-3">{{ fa(d.s) }}</span><span class="h-1.5 flex-1 overflow-hidden rounded-full bg-sunken"><span class="block h-full rounded-full bg-star" :style="{ width: (d.n / reviews.length) * 100 + '%' }" /></span><span class="w-4 text-muted">{{ fa(d.n) }}</span></div></div>
            <p class="mt-4 rounded-xl bg-primary-soft p-3 text-xs font-bold text-primary">۹۲٪ از خریداران این کالا را پیشنهاد کرده‌اند</p>
            <button class="btn btn-line mt-4 w-full border-primary text-primary" @click="writeOpen = true">ثبت دیدگاه</button>
          </div>
          <div>
            <div class="mb-3 flex gap-2"><button v-for="s in [['new', 'جدیدترین'], ['top', 'بیشترین امتیاز'], ['buyer', 'خریداران']] as const" :key="s[0]" class="chip" :class="rSort === s[0] && 'chip-on'" @click="rSort = s[0]">{{ s[1] }}</button></div>
            <div class="space-y-3">
              <article v-for="r in rList" :key="r.id" class="card p-5">
                <div class="flex items-center justify-between"><Stars :value="r.rating" /><span class="text-[11px] text-muted">{{ r.date }}</span></div>
                <p class="mt-2 text-sm font-bold">{{ r.author }} <span v-if="r.bought" class="badge bg-primary-soft text-primary">خریدار</span></p>
                <p class="mt-2 font-bold">{{ r.title }}</p>
                <p class="mt-1 text-sm leading-7 text-muted">{{ r.body }}</p>
                <div v-if="r.pros?.length || r.cons?.length" class="mt-2 space-y-1 text-xs"><p v-for="x in r.pros" :key="x" class="text-primary">+ {{ x }}</p><p v-for="x in r.cons" :key="x" class="text-hot">− {{ x }}</p></div>
                <div class="mt-3 flex items-center gap-3 text-xs text-muted"><span>آیا این دیدگاه مفید بود؟</span><button class="flex items-center gap-1 hover:text-primary"><ThumbsUp class="size-3.5" />{{ fa(r.likes) }}</button><button class="hover:text-hot" aria-label="مفید نبود"><ThumbsDown class="size-3.5" /></button></div>
              </article>
            </div>
          </div>
        </div>
        </div>
      </details>
      <details id="qa" class="group card scroll-mt-32 overflow-hidden" :open="active === 'qa'">
        <summary class="flex cursor-pointer list-none items-center justify-between p-5 text-lg font-black">پرسش و پاسخ<span class="grid size-8 place-items-center rounded-full bg-primary-soft text-primary transition group-open:rotate-45">+</span></summary>
        <div class="border-t border-line p-5">
        <div class="space-y-3">
          <article v-for="q in questions" :key="q.id" class="card p-5">
            <p class="flex gap-2 font-bold"><MessageCircle class="mt-1 size-4 shrink-0 text-primary" />{{ q.body }}</p>
            <p class="mt-1 text-[11px] text-muted">{{ q.author }} · {{ q.date }}</p>
            <div v-for="(a, i) in q.answers" :key="i" class="mt-3 rounded-xl bg-sunken p-3 text-sm leading-7"><b class="text-xs" :class="a.seller ? 'text-primary' : ''">{{ a.seller ? 'پاسخ فروشنده' : a.author }}:</b> {{ a.body }}</div>
          </article>
        </div>
        </div>
      </details>
    </div>

    <div class="space-y-12">
      <ProductRail :products="related(p)" title="محصولات مشابه" icon="Package" />
      <ProductRail v-if="recent.items.value.length > 1" :products="recent.items.value.filter((x) => x.id !== p.id)" title="بازدیدهای اخیر شما" icon="Sparkles" />
    </div>

    <div class="fixed inset-x-0 bottom-[61px] z-30 flex items-center gap-3 border-t border-line bg-surface px-4 py-2.5 lg:hidden">
      <button class="btn btn-primary h-11 flex-1" @click="add">افزودن به سبد</button>
      <div class="text-left"><del v-if="off" class="block text-[11px] text-muted">{{ fa(p.oldPrice!) }}</del><b>{{ toman(p.price) }}</b></div>
    </div>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="zoom" class="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4" @click.self="zoom = false">
          <button class="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-white/10 text-white" aria-label="بستن" @click="zoom = false"><X class="size-5" /></button>
          <img :src="p.images[img]!.replace('w=800', 'w=1600')" :alt="p.title" class="max-h-[85dvh] max-w-full rounded-2xl object-contain">
          <div class="absolute bottom-6 flex gap-2"><button v-for="(im, i) in p.images" :key="i" class="size-14 overflow-hidden rounded-lg border-2" :class="img === i ? 'border-white' : 'border-transparent opacity-50'" :aria-label="`تصویر ${i + 1}`" @click="img = i"><img :src="im" alt="" class="size-full object-cover"></button></div>
        </div>
      </Transition>
    </Teleport>

    <Modal v-model="writeOpen" title="ثبت دیدگاه">
      <div v-if="sent" class="py-8 text-center"><span class="mx-auto grid size-16 place-items-center rounded-full bg-primary-soft text-primary"><Check class="size-8" /></span><p class="mt-3 font-black">دیدگاه شما ثبت شد و پس از تأیید نمایش داده می‌شود.</p></div>
      <form v-else id="rv" class="space-y-4" @submit.prevent="sent = true">
        <div class="flex justify-center gap-1"><button v-for="i in 5" :key="i" type="button" :aria-label="`${i} ستاره`" @click="stars = i"><Star class="size-8" :class="i <= stars ? 'fill-star text-star' : 'text-line'" /></button></div>
        <div><label class="label" for="rt">عنوان دیدگاه</label><input id="rt" required class="input"></div>
        <div><label class="label" for="rb">متن دیدگاه</label><textarea id="rb" required rows="4" class="input" /></div>
      </form>
      <template v-if="!sent" #footer><button form="rv" class="btn btn-primary w-full">ثبت دیدگاه</button></template>
    </Modal>
  </div>
</template>
