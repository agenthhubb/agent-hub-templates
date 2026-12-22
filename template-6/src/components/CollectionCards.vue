<script setup lang="ts">
import { photo } from '@templates/storefront'
import SectionHead from '@/components/SectionHead.vue'

const cards = [
  { en: 'Phones', title: 'گوشی‌های هوشمند', text: 'پرچمدارها و میان‌رده‌های محبوب', to: '/shop?category=mobile', image: photo('phoneSlim', 700) },
  { en: 'Laptops', title: 'لپ‌تاپ‌ها', text: 'برای کار، بازی و دانشگاه', to: '/shop?category=laptop', image: photo('laptopSilver', 700) },
  { en: 'Tablets', title: 'تبلت‌ها', text: 'سبک، قدرتمند، همه‌کاره', to: '/shop?category=tablet', image: photo('tabletDesk', 700) },
  { en: 'Watches', title: 'ساعت‌های هوشمند', text: 'پایش سلامت و سبک زندگی', to: '/shop?category=watch', image: photo('smartwatchBlack', 700) },
  { en: 'Audio', title: 'صوتی', text: 'هدفون، هندزفری و اسپیکر', to: '/shop?category=audio', image: photo('earbudsCase', 700) },
]
</script>

<template>
  <section>
    <SectionHead title="جدیدترین‌ها در یک نگاه" subtitle="کالکشن‌های منتخب این هفته" />
    <div class="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-5 md:px-0">
      <RouterLink v-for="c in cards" :key="c.en" :to="c.to" class="group card w-[70%] shrink-0 snap-start overflow-hidden md:w-auto">
        <div class="p-5">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-muted" dir="ltr">{{ c.en }}</p>
          <p class="mt-1 font-extrabold">{{ c.title }}</p>
          <p class="mt-1 text-xs text-muted">{{ c.text }}</p>
        </div>
        <div class="aspect-[4/3] overflow-hidden">
          <img :src="c.image" :alt="c.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">
        </div>
      </RouterLink>
    </div>
  </section>
</template>
