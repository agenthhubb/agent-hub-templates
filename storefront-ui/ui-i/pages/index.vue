<script setup lang="ts">
useHead({ title: 'ساتیا | فروشگاه اینترنتی کالای دیجیتال' })
</script>

<template>
  <div class="wrap space-y-16">
    <HeroSlider />
    <Services />
    <Mosaic />
    <TheEdit />
    <SaleBand />
    <BrandWall />
    <section>
      <SectionTitle title="پرفروش‌ها" sub="محبوب‌ترین‌های مشتریان ساتیا" icon="Flame" to="/shop?sort=bestseller" />
      <div class="grid grid-cols-2 gap-4 md:grid-cols-4"><ProductCard v-for="p in filterProducts({ sort: 'bestseller' }).slice(0, 8)" :key="p.id" :product="p" /></div>
    </section>
    <Journal />
  </div>
</template>
