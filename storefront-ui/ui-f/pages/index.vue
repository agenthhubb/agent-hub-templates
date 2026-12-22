<script setup lang="ts">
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
