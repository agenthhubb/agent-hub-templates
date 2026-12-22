<script setup lang="ts">
import { ArrowUpLeft, Clock } from 'lucide-vue-next'
import { brands, byCategory, byTag, categories, fa, filterProducts, photo, posts, products, toman, useHead } from '@templates/storefront'
import PDeals from '@/components/PDeals.vue'
import PHero from '@/components/PHero.vue'
import PRail from '@/components/PRail.vue'
import PStories from '@/components/PStories.vue'
import PTitle from '@/components/PTitle.vue'

useHead({ title: 'پرتو | خرید آسان کالای دیجیتال' })
const tints = ['from-[#ede8ff] to-[#f9e9ff]', 'from-[#ffe9df] to-[#fff4e0]', 'from-[#dcf7ef] to-[#e8f4ff]', 'from-[#fde4ee] to-[#efe8ff]', 'from-[#e8f4ff] to-[#e9fbf3]']
const collections = [
  { title: 'برای عاشقان موسیقی', text: 'هدفون، هندزفری و اسپیکر', to: '/shop?category=audio', img: photo('headphoneYellow', 800), tone: 'from-amber-200/70 to-peach/60' },
  { title: 'میز کار رؤیایی', text: 'کیبورد، ماوس و مانیتور', to: '/shop?category=accessory', img: photo('keyboard', 800), tone: 'from-mint/60 to-sky-200/60' },
  { title: 'سلامت روی مچ', text: 'ساعت و مچ‌بند هوشمند', to: '/shop?category=watch', img: photo('smartwatch', 800), tone: 'from-primary/40 to-[#e46fb1]/40' },
]
const best = [...products].sort((a, b) => b.reviewCount - a.reviewCount)
</script>

<template>
  <div class="box space-y-14 md:space-y-20">
    <div class="space-y-5">
      <PStories />
      <PHero />
    </div>

    <section>
      <PTitle title="دسته‌بندی‌ها" sub="از کجا شروع کنیم؟" emoji="🧭" to="/categories" />
      <div class="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-10">
        <RouterLink v-for="(c, i) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group flex flex-col items-center gap-2 text-center">
          <span class="relative aspect-square w-full overflow-hidden rounded-[1.75rem] bg-gradient-to-br p-2" :class="tints[i % tints.length]">
            <img :src="c.image" :alt="c.title" class="size-full rounded-[1.3rem] object-cover transition duration-500 group-hover:scale-105 group-hover:rotate-2" loading="lazy">
          </span>
          <span class="text-xs font-bold">{{ c.title }}</span>
        </RouterLink>
      </div>
    </section>

    <PDeals />

    <PRail :products="byCategory('mobile').concat(byCategory('tablet'))" title="گوشی و تبلت" sub="پرطرفدارهای این هفته" emoji="📱" to="/shop?category=mobile" />

    <section class="grid gap-4 md:grid-cols-3">
      <RouterLink v-for="c in collections" :key="c.title" :to="c.to" class="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-[2.25rem] p-6">
        <img :src="c.img" alt="" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105">
        <span class="absolute inset-0 bg-gradient-to-t opacity-90 mix-blend-multiply" :class="c.tone" />
        <span class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div class="glass relative flex items-center justify-between rounded-3xl p-4 text-white">
          <div><p class="font-black">{{ c.title }}</p><p class="text-xs text-white/80">{{ c.text }}</p></div>
          <span class="grid size-10 place-items-center rounded-full bg-white text-[#1d1a33] transition group-hover:-rotate-45"><ArrowUpLeft class="size-4" /></span>
        </div>
      </RouterLink>
    </section>

    <PRail :products="filterProducts({ sort: 'newest' })" title="تازه‌واردها" sub="جدیدترین کالاهای پرتو" emoji="✨" to="/shop?sort=newest" />

    <section class="grid gap-4 lg:grid-cols-12">
      <div class="tile p-5 lg:col-span-8">
        <PTitle title="پرفروش‌ترین‌ها" emoji="🏆" to="/shop?sort=bestseller" />
        <div class="grid gap-2 sm:grid-cols-2">
          <RouterLink v-for="(p, i) in best.slice(0, 8)" :key="p.id" :to="`/product/${p.slug}`" class="group flex items-center gap-3 rounded-3xl p-2 transition hover:bg-primary/[.05]">
            <span class="grid size-8 shrink-0 place-items-center rounded-full text-sm font-black" :class="i < 3 ? 'bg-gradient-to-br from-primary to-primary-2 text-white' : 'bg-primary/10 text-primary'">{{ fa(i + 1) }}</span>
            <img :src="p.image" alt="" class="size-16 rounded-2xl object-cover">
            <div class="min-w-0 flex-1"><p class="line-clamp-1 text-sm font-semibold group-hover:text-primary">{{ p.title }}</p><p class="mt-1 text-sm font-black">{{ toman(p.price) }}</p></div>
          </RouterLink>
        </div>
      </div>
      <div class="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-mint to-[#8fd3ff] p-7 text-[#1d1a33] lg:col-span-4">
        <span class="pointer-events-none absolute -left-8 -top-8 text-[9rem] opacity-20">🎁</span>
        <div class="relative">
          <p class="text-sm font-bold opacity-70">کد تخفیف اولین خرید</p>
          <p class="mt-2 text-3xl font-black leading-snug">۱۰٪ تخفیف<br>روی کل سبد</p>
        </div>
        <div class="relative mt-8">
          <p class="rounded-2xl border-2 border-dashed border-[#1d1a33]/30 bg-white/50 p-3 text-center font-mono text-xl font-black tracking-[.3em]" dir="ltr">YALDA</p>
          <RouterLink to="/shop" class="p-btn mt-3 w-full bg-[#1d1a33] text-white">استفاده کن</RouterLink>
        </div>
      </div>
    </section>

    <PRail :products="byTag('popular')" title="محبوب کاربران" emoji="💜" to="/shop?sort=rating" />

    <section>
      <PTitle title="برندهای محبوب" emoji="🏷️" />
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="tile grid h-24 place-items-center text-center transition hover:-translate-y-1">
          <span><span class="block text-lg font-black" dir="ltr">{{ b.en }}</span><span class="text-[11px] text-muted">{{ b.title }}</span></span>
        </RouterLink>
      </div>
    </section>

    <section>
      <PTitle title="از مجله پرتو" sub="راهنما و بررسی" emoji="📖" to="/blog" />
      <div class="grid gap-4 md:grid-cols-3">
        <RouterLink v-for="p in posts.slice(0, 3)" :key="p.slug" :to="`/blog/${p.slug}`" class="group tile overflow-hidden p-2.5">
          <img :src="p.image" :alt="p.title" class="aspect-[16/10] w-full rounded-[1.4rem] object-cover" loading="lazy">
          <div class="p-3">
            <p class="flex items-center gap-2 text-[11px] text-muted"><span class="p-badge bg-primary/10 text-primary">{{ p.category }}</span><Clock class="size-3" /> {{ fa(p.readMinutes) }} دقیقه</p>
            <p class="mt-2 font-black leading-7 group-hover:text-primary">{{ p.title }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
