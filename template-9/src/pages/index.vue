<script setup lang="ts">
import { computed } from 'vue'
import { Zap, ArrowLeft, Truck, ShieldCheck, RotateCcw, Headset } from 'lucide-vue-next'
import { DynIcon, brands, byCategory, byTag, categories, fa, getBrand, getProduct, photo, posts, products, useCountdown, useHead, type Product } from '@templates/storefront'
import VCard from '@/components/VCard.vue'
import VHero from '@/components/VHero.vue'
import VRail from '@/components/VRail.vue'
import VRow from '@/components/VRow.vue'
import VTitle from '@/components/VTitle.vue'

useHead({ title: 'ولت | فروشگاه تخصصی تکنولوژی' })
const left = useCountdown()
const deals = byTag('special')
const duel = [getProduct('nova-x9-pro')!, products.find((p) => p.category === 'mobile' && p.slug !== 'nova-x9-pro')!]
const duelKeys = computed(() => duel[0]!.features.map((f) => f[0]).filter((k) => duel[1]!.features.some((f) => f[0] === k)))
const val = (p: Product, k: string) => p.features.find((f) => f[0] === k)?.[1] ?? '—'
</script>

<template>
  <div class="shell space-y-16">
    <VHero />

    <div class="panel grid grid-cols-2 md:grid-cols-4">
      <div v-for="(x, n) in [[Truck, 'ارسال اکسپرس', '< 24h تهران'], [ShieldCheck, 'گارانتی رسمی', '18 MONTH'], [RotateCcw, 'بازگشت کالا', '7 DAYS'], [Headset, 'پشتیبانی فنی', '24/7']]" :key="n" class="flex items-center gap-3 p-4" :class="{ 'border-edge md:border-r': n }">
        <component :is="x[0]" class="size-5 text-volt" /><div><p class="text-sm font-bold">{{ x[1] }}</p><p class="mono text-[10px] text-dim">{{ x[2] }}</p></div>
      </div>
    </div>

    <section>
      <VTitle title="دسته‌بندی‌ها" code="categories" to="/categories" />
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        <RouterLink v-for="(c, n) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group panel relative flex items-center gap-3 overflow-hidden p-4 transition hover:border-volt/60">
          <span class="grid size-11 place-items-center rounded-lg border border-edge bg-panel-2 transition group-hover:border-volt group-hover:text-volt"><DynIcon :name="c.icon" class="size-5" /></span>
          <span class="flex-1"><span class="block text-sm font-bold">{{ c.title }}</span><span class="mono text-[10px] text-dim">{{ byCategory(c.slug).length }} ITEMS</span></span>
          <span class="mono absolute left-2 top-2 text-[9px] text-dim/60">{{ String(n + 1).padStart(2, '0') }}</span>
        </RouterLink>
      </div>
    </section>

    <section class="panel overflow-hidden">
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-edge bg-gradient-to-l from-hot/15 to-transparent p-5">
        <div class="flex items-center gap-3"><span class="grid size-11 place-items-center rounded-lg bg-hot text-white"><Zap class="size-5" /></span><div><p class="text-xl font-black">فروش ویژه امروز</p><p class="mono text-[11px] text-dim">FLASH_SALE · ENDS IN</p></div></div>
        <div class="mono flex items-center gap-1.5 text-2xl font-extrabold" dir="ltr">
          <template v-for="(v, k, n) in left" :key="k"><span v-if="n" class="text-hot">:</span><span class="rounded-md border border-edge bg-panel-2 px-2 py-1">{{ v }}</span></template>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2 p-2 md:grid-cols-3 lg:grid-cols-5"><VCard v-for="p in deals" :key="p.id" :product="p" /></div>
    </section>

    <VRail :products="byCategory('laptop').concat(byCategory('tablet'))" title="لپ‌تاپ و تبلت" code="compute" to="/shop?category=laptop" />

    <section>
      <VTitle title="نبرد مشخصات" code="spec_duel" to="/compare" />
      <div class="panel grid md:grid-cols-[1fr_auto_1fr]">
        <RouterLink v-for="(d, n) in duel" :key="d.id" :to="`/product/${d.slug}`" class="flex items-center gap-4 p-5 hover:bg-panel-2" :class="n === 1 && 'md:order-3 md:flex-row-reverse md:text-left'">
          <img :src="d.image" alt="" class="size-24 rounded-lg object-cover"><div><p class="mono text-[10px] text-dim">{{ getBrand(d.brand)?.en }}</p><p class="font-black" dir="ltr">{{ d.en }}</p><p class="mono mt-1 text-sm text-volt">{{ fa(d.price) }}</p></div>
        </RouterLink>
        <div class="mono grid place-items-center border-y border-edge px-6 py-3 text-2xl font-extrabold text-volt md:order-2 md:border-x md:border-y-0">VS</div>
        <dl class="rows border-t border-edge md:order-4 md:col-span-3">
          <div v-for="k in duelKeys" :key="k" class="grid grid-cols-3 px-5 py-2.5 text-sm"><dd class="mono font-semibold">{{ val(duel[0]!, k) }}</dd><dt class="text-center text-xs text-dim">{{ k }}</dt><dd class="mono text-left font-semibold">{{ val(duel[1]!, k) }}</dd></div>
        </dl>
      </div>
    </section>

    <VRail :products="byCategory('audio').concat(byCategory('speaker'))" title="صدا و صوت" code="audio" to="/shop?category=audio" />

    <section class="grid gap-4 md:grid-cols-2">
      <RouterLink to="/shop?category=gaming" class="group panel relative min-h-64 overflow-hidden">
        <img :src="photo('console', 1000)" alt="" class="absolute inset-0 size-full object-cover opacity-60 transition duration-700 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-l from-black/90 via-black/50 to-transparent" />
        <div class="relative flex h-full flex-col justify-end p-6 text-white"><p class="kicker text-cyan">// gaming.setup</p><p class="mt-2 text-2xl font-black">سطح بازی‌ات را ارتقا بده</p><span class="mono mt-4 flex items-center gap-1 text-xs text-cyan">EXPLORE <ArrowLeft class="size-3.5" /></span></div>
      </RouterLink>
      <RouterLink to="/shop?category=accessory" class="group panel relative min-h-64 overflow-hidden">
        <img :src="photo('setupFlatlay', 1000)" alt="" class="absolute inset-0 size-full object-cover opacity-60 transition duration-700 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-l from-black/90 via-black/50 to-transparent" />
        <div class="relative flex h-full flex-col justify-end p-6 text-white"><p class="kicker text-cyan">// desk.setup</p><p class="mt-2 text-2xl font-black">میز کار حرفه‌ای بچین</p><span class="mono mt-4 flex items-center gap-1 text-xs text-cyan">EXPLORE <ArrowLeft class="size-3.5" /></span></div>
      </RouterLink>
    </section>

    <section>
      <VTitle title="پرفروش‌ترین‌ها" code="top_sellers" to="/shop?sort=bestseller" />
      <div class="space-y-2"><VRow v-for="p in [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5)" :key="p.id" :product="p" /></div>
    </section>

    <section>
      <VTitle title="برندها" code="vendors" />
      <div class="panel grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
        <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="group grid h-24 place-items-center border-edge text-center transition hover:bg-panel-2 [&:not(:last-child)]:border-l">
          <span><span class="mono block text-base font-extrabold group-hover:text-volt">{{ b.en.toUpperCase() }}</span><span class="text-[10px] text-dim">{{ b.title }}</span></span>
        </RouterLink>
      </div>
    </section>

    <section>
      <VTitle title="بررسی‌ها و راهنماها" code="reviews.log" to="/blog" />
      <div class="grid gap-3 md:grid-cols-3">
        <RouterLink v-for="p in posts.slice(0, 3)" :key="p.slug" :to="`/blog/${p.slug}`" class="group panel overflow-hidden">
          <img :src="p.image" alt="" class="aspect-video w-full border-b border-edge object-cover" loading="lazy">
          <div class="p-4"><p class="mono text-[10px] text-dim">{{ p.category }} · {{ p.readMinutes }} MIN READ</p><p class="mt-2 font-bold leading-7 group-hover:text-volt">{{ p.title }}</p></div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
