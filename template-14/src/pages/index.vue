<script setup lang="ts">
import { filterProducts, useHead } from '@templates/storefront'
import BrandWall from '@/components/BrandWall.vue'
import HeroSlider from '@/components/HeroSlider.vue'
import Journal from '@/components/Journal.vue'
import Mosaic from '@/components/Mosaic.vue'
import ProductCard from '@/components/ProductCard.vue'
import SaleBand from '@/components/SaleBand.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import Services from '@/components/Services.vue'
import TheEdit from '@/components/TheEdit.vue'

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
