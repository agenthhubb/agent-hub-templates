<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { DynIcon, byCategory, categories, useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'

useHead({ title: 'دسته‌بندی‌ها | ولت' })
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'categories' }]" />
    <p class="kicker">// index</p>
    <h1 class="mb-6 mt-1 text-3xl font-black">دسته‌بندی‌ها</h1>
    <div class="grid gap-2 md:grid-cols-2">
      <RouterLink v-for="(c, n) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group panel flex items-stretch overflow-hidden transition hover:border-volt/60">
        <img :src="c.image" :alt="c.title" class="w-32 object-cover transition duration-500 group-hover:scale-105 md:w-40">
        <div class="flex flex-1 flex-col p-4">
          <div class="flex items-center gap-2"><span class="mono text-[10px] text-dim">{{ String(n + 1).padStart(2, '0') }}</span><DynIcon :name="c.icon" class="size-4 text-volt" /><p class="font-black">{{ c.title }}</p><span class="mono ms-auto text-[10px] text-dim">{{ c.en.toUpperCase() }}</span></div>
          <ul class="mt-3 flex-1 space-y-1 text-xs text-dim"><li v-for="p in byCategory(c.slug).slice(0, 3)" :key="p.id" class="truncate">— {{ p.title }}</li></ul>
          <span class="mono mt-3 flex items-center gap-1 text-[11px] font-semibold text-volt">{{ byCategory(c.slug).length }} ITEMS <ArrowLeft class="size-3 transition group-hover:-translate-x-1" /></span>
        </div>
      </RouterLink>
    </div>
  </div>
</template>
