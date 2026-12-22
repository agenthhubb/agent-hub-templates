<script setup lang="ts">
import { Clock, ArrowUpLeft } from 'lucide-vue-next'
import { fa, posts } from '@templates/storefront'
import SectionTitle from '@/components/SectionTitle.vue'

const [lead, ...rest] = posts
</script>

<template>
  <section>
    <SectionTitle title="مجله نوبار" sub="جدیدترین مقالات و راهنماها" icon="Newspaper" to="/blog" />
    <div class="grid gap-4 lg:grid-cols-5">
      <RouterLink v-if="lead" :to="`/blog/${lead.slug}`" class="group relative min-h-80 overflow-hidden rounded-[1.75rem] lg:col-span-3">
        <img :src="lead.image" :alt="lead.title" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105">
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <span class="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-white text-zinc-900 transition group-hover:-rotate-45"><ArrowUpLeft class="size-4" /></span>
        <div class="absolute inset-x-0 bottom-0 p-6 text-white"><p class="flex items-center gap-2 text-[11px] text-white/80"><span class="badge bg-primary text-white">{{ lead.category }}</span><Clock class="size-3" />{{ fa(lead.readMinutes) }} دقیقه</p><p class="mt-3 text-xl font-black leading-9">{{ lead.title }}</p><p class="mt-2 line-clamp-2 text-sm text-white/75">{{ lead.excerpt }}</p></div>
      </RouterLink>
      <div class="space-y-3 lg:col-span-2">
        <RouterLink v-for="p in rest.slice(0, 4)" :key="p.slug" :to="`/blog/${p.slug}`" class="group card flex gap-3 p-3">
          <img :src="p.image" :alt="p.title" class="h-20 w-28 shrink-0 rounded-xl object-cover" loading="lazy">
          <div class="min-w-0"><p class="text-[11px] font-bold text-primary">{{ p.category }}</p><p class="mt-1 line-clamp-2 text-sm font-bold leading-6 group-hover:text-primary">{{ p.title }}</p><p class="mt-1 text-[11px] text-muted">{{ p.date }}</p></div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
