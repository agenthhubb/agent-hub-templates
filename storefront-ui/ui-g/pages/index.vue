<script setup lang="ts">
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
