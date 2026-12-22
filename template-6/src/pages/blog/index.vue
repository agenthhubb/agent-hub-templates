<script setup lang="ts">
import { computed, ref } from 'vue'
import { Clock, Search } from 'lucide-vue-next'
import { fa, posts, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'مجله تکانو' })
const cats = ['همه', ...new Set(posts.map((p) => p.category))]
const cat = ref('همه')
const q = ref('')
const list = computed(() => posts.filter((p) => (cat.value === 'همه' || p.category === cat.value) && p.title.includes(q.value)))
const [featured] = posts
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'مجله' }]" />
    <RouterLink :to="`/blog/${featured!.slug}`" class="group relative block overflow-hidden rounded-4xl">
      <img :src="featured!.image" :alt="featured!.title" class="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105 md:aspect-[21/8]">
      <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <div class="absolute inset-x-6 bottom-6 max-w-2xl text-white md:inset-x-10 md:bottom-10">
        <span class="badge bg-brand-500 text-white">{{ featured!.category }}</span>
        <h1 class="mt-3 text-xl font-black leading-snug md:text-3xl">{{ featured!.title }}</h1>
        <p class="mt-2 hidden text-sm text-white/80 md:block">{{ featured!.excerpt }}</p>
      </div>
    </RouterLink>

    <div class="mt-8 flex flex-wrap items-center gap-3">
      <div class="no-scrollbar flex gap-2 overflow-x-auto">
        <button v-for="c in cats" :key="c" class="chip shrink-0" :class="cat === c && 'chip-active'" @click="cat = c">{{ c }}</button>
      </div>
      <div class="relative ms-auto w-full sm:w-64"><Search class="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" /><input v-model="q" class="input h-10 pr-9 text-sm" placeholder="جستجو در مقالات"></div>
    </div>

    <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink v-for="p in list" :key="p.slug" :to="`/blog/${p.slug}`" class="group card overflow-hidden">
        <div class="aspect-[16/10] overflow-hidden"><img :src="p.image" :alt="p.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></div>
        <div class="p-5">
          <div class="flex items-center gap-2 text-[11px] text-muted"><span class="font-semibold text-brand-600">{{ p.category }}</span> · {{ p.date }} · <Clock class="size-3" /> {{ fa(p.readMinutes) }} دقیقه</div>
          <p class="mt-2 font-extrabold leading-7 group-hover:text-brand-600">{{ p.title }}</p>
          <p class="mt-2 line-clamp-2 text-sm leading-6 text-muted">{{ p.excerpt }}</p>
        </div>
      </RouterLink>
    </div>
    <p v-if="!list.length" class="card mt-6 p-10 text-center text-muted">مقاله‌ای پیدا نشد.</p>
  </div>
</template>
