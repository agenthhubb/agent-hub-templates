<script setup lang="ts">
import { byCategory, useHead } from '@templates/storefront'
import BentoHero from '@/components/BentoHero.vue'
import BlogBlock from '@/components/BlogBlock.vue'
import BrandStrip from '@/components/BrandStrip.vue'
import CategoryBubbles from '@/components/CategoryBubbles.vue'
import DealOfDay from '@/components/DealOfDay.vue'
import ProductRail from '@/components/ProductRail.vue'
import PromoBanner from '@/components/PromoBanner.vue'
import TabbedGrid from '@/components/TabbedGrid.vue'

useHead({ title: 'نوبار | فروشگاه اینترنتی کالای دیجیتال' })
</script>

<template>
  <div class="wrap space-y-10">
    <BentoHero />
    <CategoryBubbles />
    <DealOfDay />
    <TabbedGrid />
    <PromoBanner title="عجب خریدی بود!" text="با هر خرید ۵ درصد اعتبار هدیه بگیر و در خرید بعدی خرج کن." to="/shop" />
    <ProductRail :products="byCategory('laptop').concat(byCategory('accessory'))" title="لپ‌تاپ و لوازم جانبی" icon="Laptop" to="/shop?category=laptop" />
    <BrandStrip />
    <BlogBlock />
  </div>
</template>
