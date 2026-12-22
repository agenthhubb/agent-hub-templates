<script setup lang="ts">
import { computed, ref } from 'vue'
import { Clock } from 'lucide-vue-next'
import { fa, posts, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'

useHead({ title: 'مجله ساتیا' })
const cats = ['همه', ...new Set(posts.map((p) => p.category))]
const cat = ref('همه')
const list = computed(() => (cat.value === 'همه' ? posts : posts.filter((p) => p.category === cat.value)))
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'مجله' }]" />
    <div class="sale-band mb-6 rounded-[1.75rem] p-8 text-white"><h1 class="text-3xl font-black">مجله ساتیا</h1><p class="mt-2 text-sm text-white/80">بررسی، راهنمای خرید و تازه‌های دنیای تکنولوژی</p></div>
    <div class="no-scrollbar mb-5 flex gap-2 overflow-x-auto"><button v-for="c in cats" :key="c" class="chip" :class="cat === c && 'chip-on'" @click="cat = c">{{ c }}</button></div>
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <RouterLink v-for="p in list" :key="p.slug" :to="`/blog/${p.slug}`" class="group card overflow-hidden">
        <div class="aspect-[16/10] overflow-hidden"><img :src="p.image" :alt="p.title" class="size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></div>
        <div class="p-5"><p class="flex items-center gap-2 text-[11px] text-muted"><span class="badge bg-primary-soft text-primary">{{ p.category }}</span>{{ p.date }} · <Clock class="size-3" />{{ fa(p.readMinutes) }} دقیقه</p><h2 class="mt-3 line-clamp-2 font-black leading-8 group-hover:text-primary">{{ p.title }}</h2><p class="mt-2 line-clamp-2 text-sm leading-7 text-muted">{{ p.excerpt }}</p></div>
      </RouterLink>
    </div>
  </div>
</template>
