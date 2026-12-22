<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
import { brands, categories, fa, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'همه دسته‌بندی‌ها | تکانو' })
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'دسته‌بندی‌ها' }]" />
    <h1 class="mb-6 text-2xl font-black">همه دسته‌بندی‌ها</h1>
    <div class="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="group card overflow-hidden">
        <div class="aspect-[4/3] overflow-hidden bg-page"><img :src="c.image" :alt="c.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></div>
        <div class="flex items-center justify-between p-4">
          <div>
            <p class="font-extrabold">{{ c.title }}</p>
            <p class="text-xs text-muted">{{ fa(c.count) }} کالا</p>
          </div>
          <span class="grid size-9 place-items-center rounded-xl bg-page transition group-hover:bg-brand-500 group-hover:text-white"><ChevronLeft class="size-4" /></span>
        </div>
      </RouterLink>
    </div>
    <h2 class="mb-4 mt-12 text-lg font-extrabold">برندها</h2>
    <div class="flex flex-wrap gap-2">
      <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="chip px-5 py-2.5">{{ b.title }} <span class="text-muted" dir="ltr">{{ b.en }}</span></RouterLink>
    </div>
  </div>
</template>
