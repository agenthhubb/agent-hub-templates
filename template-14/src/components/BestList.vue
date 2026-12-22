<script setup lang="ts">
import { Star } from 'lucide-vue-next'
import { fa, products } from '@templates/storefront'
import SectionTitle from '@/components/SectionTitle.vue'

const list = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 9)
</script>

<template>
  <section>
    <SectionTitle title="پرفروش‌ترین‌ها" sub="محبوب‌ترین‌های این ماه" icon="Flame" to="/shop?sort=bestseller" />
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink v-for="(p, i) in list" :key="p.id" :to="`/product/${p.slug}`" class="group card flex items-center gap-3 p-3 transition hover:border-primary/40">
        <span class="relative shrink-0"><img :src="p.image" :alt="p.title" class="size-20 rounded-xl object-cover" loading="lazy"><span class="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full border-2 border-surface text-xs font-black" :class="i < 3 ? 'bg-primary text-white' : 'bg-sunken'">{{ fa(i + 1) }}</span></span>
        <div class="min-w-0 flex-1">
          <p class="line-clamp-2 text-xs font-semibold leading-5 group-hover:text-primary">{{ p.title }}</p>
          <div class="mt-2 flex items-center justify-between"><span class="flex items-center gap-0.5 text-[11px]"><Star class="size-3 fill-star text-star" />{{ fa(p.rating) }}</span><b class="text-sm">{{ fa(p.price) }} <span class="text-[10px] font-normal text-muted">تومان</span></b></div>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
