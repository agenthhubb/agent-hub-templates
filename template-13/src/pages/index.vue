<script setup lang="ts">
import { filterProducts, useHead } from '@templates/storefront'
import BestList from '@/components/BestList.vue'
import BlogBlock from '@/components/BlogBlock.vue'
import CategoryStickers from '@/components/CategoryStickers.vue'
import FlashWall from '@/components/FlashWall.vue'
import LuckyBox from '@/components/LuckyBox.vue'
import MoodPicker from '@/components/MoodPicker.vue'
import ProductRail from '@/components/ProductRail.vue'
import StickerHero from '@/components/StickerHero.vue'

useHead({ title: 'پیکو | فروشگاه اینترنتی کالای دیجیتال' })
</script>

<template>
  <div class="wrap space-y-14 pt-2">
    <StickerHero />
    <CategoryStickers />
    <MoodPicker />
    <FlashWall />
    <ProductRail :products="filterProducts({ sort: 'newest' })" title="تازه رسیده‌ها" sub="داغ داغ از انبار" icon="Sparkles" to="/shop?sort=newest" />
    <LuckyBox />
    <BestList />
    <BlogBlock />
  </div>
</template>
