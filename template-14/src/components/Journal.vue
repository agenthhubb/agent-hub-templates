<script setup lang="ts">
import { ArrowUpLeft } from 'lucide-vue-next'
import { posts } from '@templates/storefront'
import SectionTitle from '@/components/SectionTitle.vue'
</script>

<template>
  <section>
    <SectionTitle title="ژورنال ساتیا" sub="خواندنی‌های دنیای تکنولوژی" icon="Newspaper" to="/blog" />
    <div class="grid gap-6 md:grid-cols-3">
      <RouterLink v-for="(p, i) in posts.slice(0, 3)" :key="p.slug" :to="`/blog/${p.slug}`" class="group" :class="i === 1 && 'md:mt-12'">
        <div class="overflow-hidden rounded-xl"><img :src="p.image" :alt="p.title" class="aspect-[4/5] w-full object-cover transition duration-[1.2s] group-hover:scale-105" loading="lazy"></div>
        <p class="kicker mt-4">{{ p.category }} · {{ p.date }}</p>
        <p class="mt-2 text-lg font-black leading-8 group-hover:text-accent">{{ p.title }}</p>
        <span class="mt-3 inline-flex items-center gap-1 border-b border-line pb-0.5 text-xs font-bold">بخوانید <ArrowUpLeft class="size-3.5" /></span>
      </RouterLink>
    </div>
  </section>
</template>
