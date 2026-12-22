<script setup lang="ts">
import { getCategory } from '@templates/storefront'
import SectionTitle from '@/components/SectionTitle.vue'

const tiles = ['audio', 'mobile', 'watch', 'laptop', 'camera'].map((s) => getCategory(s)!)
</script>

<template>
  <section>
    <SectionTitle title="مجموعه‌ها" sub="انتخاب شده برای سلیقه شما" icon="LayoutGrid" to="/categories" />
    <div class="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4">
      <RouterLink v-for="(c, i) in tiles" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group relative overflow-hidden rounded-xl" :class="{ 'col-span-2 row-span-2': i === 0 }">
        <img :src="c.image.replace('w=600', 'w=1000')" :alt="c.title" class="absolute inset-0 size-full object-cover transition duration-[1.2s] group-hover:scale-105" loading="lazy">
        <div class="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/10 to-transparent" />
        <div class="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
          <div><p class="kicker">{{ c.en }}</p><p class="mt-1 font-black" :class="i === 0 ? 'text-2xl md:text-3xl' : 'text-lg'">{{ c.title }}</p></div>
          <span class="border-b border-accent pb-0.5 text-xs text-accent opacity-0 transition group-hover:opacity-100">مشاهده</span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
