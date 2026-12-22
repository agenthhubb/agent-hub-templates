<script setup lang="ts">
import { computed, ref } from 'vue'
import { Clock } from 'lucide-vue-next'
import { fa, posts, useHead } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'

useHead({ title: 'مجله | پرتو' })
const cat = ref('همه')
const cats = ['همه', ...new Set(posts.map((p) => p.category))]
const list = computed(() => (cat.value === 'همه' ? posts : posts.filter((p) => p.category === cat.value)))
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: 'مجله' }]" />
    <h1 class="text-3xl font-black">مجله <span class="grad-text">پرتو</span></h1>
    <p class="mt-2 text-muted">راهنمای خرید، بررسی و ترفندهای دنیای تکنولوژی</p>
    <div class="no-scrollbar my-6 flex gap-2 overflow-x-auto"><button v-for="c in cats" :key="c" class="p-chip" :class="cat === c && 'p-chip-on'" @click="cat = c">{{ c }}</button></div>
    <RouterLink v-if="list[0]" :to="`/blog/${list[0].slug}`" class="group tile mb-5 grid overflow-hidden p-3 md:grid-cols-2">
      <img :src="list[0].image" alt="" class="aspect-[16/10] w-full rounded-[1.4rem] object-cover">
      <div class="flex flex-col justify-center p-5 md:p-10">
        <span class="p-badge w-fit bg-primary/10 text-primary">{{ list[0].category }}</span>
        <h2 class="mt-4 text-2xl font-black leading-10 group-hover:text-primary">{{ list[0].title }}</h2>
        <p class="mt-3 leading-7 text-muted">{{ list[0].excerpt }}</p>
        <p class="mt-5 text-xs text-muted">{{ list[0].author }} · {{ list[0].date }}</p>
      </div>
    </RouterLink>
    <div class="grid gap-4 md:grid-cols-3">
      <RouterLink v-for="p in list.slice(1)" :key="p.slug" :to="`/blog/${p.slug}`" class="group tile p-3">
        <img :src="p.image" alt="" class="aspect-[16/10] w-full rounded-[1.4rem] object-cover" loading="lazy">
        <div class="p-3">
          <p class="flex items-center gap-2 text-[11px] text-muted"><span class="p-badge bg-primary/10 text-primary">{{ p.category }}</span><Clock class="size-3" />{{ fa(p.readMinutes) }} دقیقه</p>
          <p class="mt-2 font-black leading-7 group-hover:text-primary">{{ p.title }}</p>
          <p class="mt-2 line-clamp-2 text-sm leading-6 text-muted">{{ p.excerpt }}</p>
        </div>
      </RouterLink>
    </div>
  </div>
</template>
