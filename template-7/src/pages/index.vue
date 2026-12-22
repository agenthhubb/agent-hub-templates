<script setup lang="ts">
import { Truck, ShieldCheck, RotateCcw, Quote, ArrowUpLeft } from 'lucide-vue-next'
import { fa, posts, products, reviews, useHead } from '@templates/storefront'
import BentoHero from '@/components/BentoHero.vue'
import BrandMarquee from '@/components/BrandMarquee.vue'
import CategoryIndex from '@/components/CategoryIndex.vue'
import DealSpotlight from '@/components/DealSpotlight.vue'
import Lookbook from '@/components/Lookbook.vue'
import ReelRail from '@/components/ReelRail.vue'
import TabbedGrid from '@/components/TabbedGrid.vue'
import ZRail from '@/components/ZRail.vue'
import ZStars from '@/components/ZStars.vue'
import ZTitle from '@/components/ZTitle.vue'

useHead({ title: 'زیگ | گجت، صدا، سبک زندگی' })
const budget = products.filter((p) => p.price < 5_000_000)
const perks = [
  { icon: Truck, t: 'امروز سفارش، فردا تحویل', d: 'ارسال اکسپرس در تهران و ۲ تا ۴ روز برای سایر شهرها.' },
  { icon: ShieldCheck, t: 'اصل، با ضمانت', d: 'هر کالا گارانتی معتبر دارد و اصالتش تضمین شده است.' },
  { icon: RotateCcw, t: '۷ روز، بدون سوال', d: 'پشیمان شدی؟ کالا را برگردان و پولت را پس بگیر.' },
]
</script>

<template>
  <div class="wrap space-y-24 pt-3 md:space-y-32">
    <BentoHero />
    <CategoryIndex />
    <TabbedGrid />
    <ReelRail />
    <DealSpotlight />
    <BrandMarquee />
    <Lookbook />
    <ZRail :products="budget" index="۰۵" eyebrow="زیر ۵ میلیون" title="هدیه‌های خوش‌قیمت" to="/shop?max=5000000&sort=cheap" />

    <section class="grid gap-px overflow-hidden rounded-[2rem] bg-line md:grid-cols-3">
      <div v-for="(p, i) in perks" :key="p.t" class="bg-page p-8">
        <div class="flex items-center justify-between"><component :is="p.icon" class="size-8" /><span class="text-xs font-black text-muted">{{ fa(i + 1) }}/۳</span></div>
        <p class="mt-10 text-xl font-black">{{ p.t }}</p>
        <p class="mt-2 text-sm leading-7 text-muted">{{ p.d }}</p>
      </div>
    </section>

    <section>
      <ZTitle index="۰۶" eyebrow="صدای خریداران" title="آن‌ها گفتند" />
      <div class="grid gap-3 md:grid-cols-3">
        <figure v-for="(r, i) in reviews.slice(0, 3)" :key="r.id" class="z-panel flex flex-col p-7" :class="i === 1 && 'bg-ink text-page'">
          <Quote class="size-8" :class="i === 1 ? 'text-lime' : 'text-muted'" />
          <blockquote class="mt-5 flex-1 text-lg font-bold leading-8">«{{ r.body }}»</blockquote>
          <figcaption class="mt-6 flex items-center justify-between text-sm">
            <span class="font-black">{{ r.author }}</span>
            <ZStars :value="r.rating" :class="i === 1 && '[&_.fill-ink]:fill-lime [&_.fill-ink]:text-lime'" />
          </figcaption>
        </figure>
      </div>
    </section>

    <section>
      <ZTitle index="۰۷" eyebrow="ژورنال" title="خواندنی‌ها" to="/blog" link="همه مقاله‌ها" />
      <div class="grid gap-6 md:grid-cols-3">
        <RouterLink v-for="p in posts.slice(0, 3)" :key="p.slug" :to="`/blog/${p.slug}`" class="group">
          <div class="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-soft"><img :src="p.image" :alt="p.title" class="size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy"></div>
          <p class="eyebrow mt-4">{{ p.category }} · {{ fa(p.readMinutes) }} دقیقه</p>
          <p class="mt-2 text-lg font-black leading-8 group-hover:underline group-hover:underline-offset-4">{{ p.title }}</p>
          <span class="mt-3 inline-flex items-center gap-1 text-sm font-bold">بخوانید <ArrowUpLeft class="size-4" /></span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
