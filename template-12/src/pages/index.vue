<script setup lang="ts">
import { byTag, filterProducts, useHead } from '@templates/storefront'
import ArchCategories from '@/components/ArchCategories.vue'
import ArchHero from '@/components/ArchHero.vue'
import BlogBlock from '@/components/BlogBlock.vue'
import Collections from '@/components/Collections.vue'
import EditorPick from '@/components/EditorPick.vue'
import Newsletter from '@/components/Newsletter.vue'
import ProductRail from '@/components/ProductRail.vue'
import SaleBand from '@/components/SaleBand.vue'
import Testimonials from '@/components/Testimonials.vue'

useHead({ title: 'آرکا | فروشگاه اینترنتی کالای دیجیتال' })
</script>

<template>
  <div class="wrap space-y-14">
    <ArchHero />
    <ArchCategories />
    <SaleBand />
    <EditorPick />
    <ProductRail :products="filterProducts({ sort: 'newest' })" title="تازه‌واردها" sub="تازه به قفسه‌های آرکا رسیده" icon="Sparkles" to="/shop?sort=newest" />
    <Collections />
    <Testimonials />
    <ProductRail :products="byTag('popular')" title="محبوب مشتری‌ها" icon="Flame" to="/shop?sort=rating" />
    <Newsletter />
    <BlogBlock />
  </div>
</template>
