<script setup lang="ts">
import { Clock, Newspaper } from 'lucide-vue-next'
import { fa, posts } from '@templates/storefront'
import SectionHead from '@/components/SectionHead.vue'

const [lead, ...rest] = posts
</script>

<template>
  <section>
    <SectionHead title="تازه‌ترین مقالات و راهنماها" subtitle="مجله تکانو" to="/blog" link-label="همه مقالات">
      <template #icon><Newspaper class="size-5" /></template>
    </SectionHead>
    <div class="grid gap-4 lg:grid-cols-2">
      <RouterLink :to="`/blog/${lead!.slug}`" class="group card overflow-hidden">
        <div class="aspect-[16/9] overflow-hidden"><img :src="lead!.image" :alt="lead!.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></div>
        <div class="p-5">
          <div class="flex items-center gap-3 text-xs text-muted">
            <span class="badge bg-brand-50 text-brand-600 dark:bg-brand-500/10">{{ lead!.category }}</span>
            <span>{{ lead!.date }}</span>
            <span class="flex items-center gap-1"><Clock class="size-3.5" /> {{ fa(lead!.readMinutes) }} دقیقه</span>
          </div>
          <p class="mt-3 text-lg font-extrabold leading-8 group-hover:text-brand-600">{{ lead!.title }}</p>
          <p class="mt-2 line-clamp-2 text-sm leading-7 text-muted">{{ lead!.excerpt }}</p>
        </div>
      </RouterLink>
      <div class="card divide-line p-2">
        <RouterLink v-for="(p, i) in rest.slice(0, 4)" :key="p.slug" :to="`/blog/${p.slug}`" class="group flex items-center gap-4 p-3">
          <span class="text-3xl font-black text-line">{{ fa(i + 2) }}</span>
          <div class="min-w-0 flex-1">
            <span class="text-[11px] font-semibold text-brand-600">{{ p.category }}</span>
            <p class="mt-1 line-clamp-2 text-sm font-bold leading-6 group-hover:text-brand-600">{{ p.title }}</p>
            <p class="mt-1 text-[11px] text-muted">{{ p.date }} · {{ fa(p.readMinutes) }} دقیقه</p>
          </div>
          <img :src="p.image" :alt="p.title" class="size-20 shrink-0 rounded-2xl object-cover" loading="lazy">
        </RouterLink>
      </div>
    </div>
  </section>
</template>
