<script setup lang="ts">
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
