<script setup lang="ts">
import { Flame, Sparkles, Trophy, Headphones, Smartphone, Laptop, ChevronLeft } from 'lucide-vue-next'
import { brands, byCategory, byTag, filterProducts, photo, products, useHead } from '@templates/storefront'
import BlogTeaser from '@/components/BlogTeaser.vue'
import CategoryShowcase from '@/components/CategoryShowcase.vue'
import CollectionCards from '@/components/CollectionCards.vue'
import FlashSale from '@/components/FlashSale.vue'
import HeroSlider from '@/components/HeroSlider.vue'
import ProductRail from '@/components/ProductRail.vue'
import ProductRow from '@/components/ProductRow.vue'
import PromoBanner from '@/components/PromoBanner.vue'
import SectionHead from '@/components/SectionHead.vue'
import StoryBar from '@/components/StoryBar.vue'

useHead({ title: 'تکانو | فروشگاه آنلاین کالای دیجیتال' })

const bestsellers = [...products].sort((a, b) => b.reviewCount - a.reviewCount)
const newest = filterProducts({ sort: 'newest' })
const trios = [
  { title: 'گوشی موبایل', subtitle: 'به‌روزترین مدل‌ها', icon: Smartphone, slug: 'mobile' },
  { title: 'لپ‌تاپ', subtitle: 'قدرت در هر اندازه', icon: Laptop, slug: 'laptop' },
  { title: 'صوتی', subtitle: 'کیفیت صدا را تجربه کنید', icon: Headphones, slug: 'audio' },
]
</script>

<template>
  <div class="container-x space-y-12 pt-4 md:space-y-16">
    <div class="space-y-4">
      <StoryBar />
      <HeroSlider />
    </div>

    <CategoryShowcase />

    <FlashSale />

    <ProductRail :products="byCategory('mobile').concat(byCategory('tablet'))" title="گوشی و تبلت" subtitle="محبوب‌ترین‌های این هفته" to="/shop?category=mobile">
      <template #icon><Smartphone class="size-5" /></template>
    </ProductRail>

    <PromoBanner />

    <CollectionCards />

    <!-- three mini lists -->
    <section class="grid gap-4 lg:grid-cols-3">
      <div v-for="t in trios" :key="t.slug" class="card p-4">
        <div class="mb-2 flex items-center justify-between px-2">
          <div class="flex items-center gap-3">
            <span class="grid size-10 place-items-center rounded-xl bg-page"><component :is="t.icon" class="size-5 text-brand-500" /></span>
            <div>
              <p class="font-extrabold">{{ t.title }}</p>
              <p class="text-[11px] text-muted">{{ t.subtitle }}</p>
            </div>
          </div>
          <RouterLink :to="`/shop?category=${t.slug}`" class="btn btn-soft h-8 px-3 text-xs">بیشتر <ChevronLeft class="size-3.5" /></RouterLink>
        </div>
        <ProductRow v-for="p in byCategory(t.slug).slice(0, 4)" :key="p.id" :product="p" />
      </div>
    </section>

    <ProductRail :products="newest" title="جدیدترین‌ها" subtitle="تازه از راه رسیده" to="/shop?sort=newest">
      <template #icon><Sparkles class="size-5" /></template>
    </ProductRail>

    <!-- bestsellers grid -->
    <section>
      <SectionHead title="پرفروش‌ترین‌ها" subtitle="انتخاب بیشترین خریداران" to="/shop?sort=bestseller">
        <template #icon><Trophy class="size-5" /></template>
      </SectionHead>
      <div class="card grid gap-x-6 p-3 sm:grid-cols-2 lg:grid-cols-4">
        <ProductRow v-for="(p, i) in bestsellers.slice(0, 12)" :key="p.id" :product="p" :index="i + 1" />
      </div>
    </section>

    <!-- dual banners -->
    <section class="grid gap-4 md:grid-cols-2">
      <RouterLink to="/shop?category=gaming" class="group relative overflow-hidden rounded-4xl bg-zinc-900 p-8 text-white">
        <img :src="photo('console', 1000)" alt="" class="absolute inset-0 size-full object-cover opacity-50 transition duration-700 group-hover:scale-105">
        <div class="relative">
          <p class="text-xs font-semibold text-white/70">گیمینگ</p>
          <p class="mt-2 text-2xl font-black">بازی را جدی بگیر</p>
          <p class="mt-2 max-w-xs text-sm text-white/80">کنسول‌ها و لوازم جانبی با بهترین قیمت</p>
          <span class="btn mt-6 bg-white text-zinc-900">خرید کنید</span>
        </div>
      </RouterLink>
      <RouterLink to="/shop?category=accessory" class="group relative overflow-hidden rounded-4xl bg-amber-100 p-8 dark:bg-amber-500/10">
        <img :src="photo('setupFlatlay', 1000)" alt="" class="absolute inset-0 size-full object-cover opacity-30 transition duration-700 group-hover:scale-105">
        <div class="relative">
          <p class="text-xs font-semibold text-muted">لوازم جانبی</p>
          <p class="mt-2 text-2xl font-black">میز کار رویایی‌ات را بساز</p>
          <p class="mt-2 max-w-xs text-sm text-muted">کیبورد، ماوس، مانیتور و هرچی لازم داری</p>
          <span class="btn btn-primary mt-6">مشاهده</span>
        </div>
      </RouterLink>
    </section>

    <ProductRail :products="byTag('popular')" title="محبوب‌ترین‌ها" to="/shop?sort=rating">
      <template #icon><Flame class="size-5" /></template>
    </ProductRail>

    <!-- brands -->
    <section>
      <SectionHead title="برندهای محبوب" />
      <div class="grid grid-cols-4 gap-3 md:grid-cols-8">
        <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="card grid aspect-[4/3] place-items-center p-3 text-center transition hover:border-brand-300">
          <div>
            <p class="text-base font-black tracking-tight md:text-lg" dir="ltr">{{ b.en }}</p>
            <p class="text-[10px] text-muted">{{ b.title }}</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <BlogTeaser />
  </div>
</template>
