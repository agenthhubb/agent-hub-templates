<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { fa, getPost, posts, useHead, useShare } from '@templates/storefront'
import MCrumbs from '@/components/MCrumbs.vue'

const route = useRoute()
const post = computed(() => getPost(route.params.slug as string))
if (!post.value) throw new Error('یادداشت پیدا نشد')
const p = computed(() => post.value!)
useHead({ title: () => `${p.value.title} — مینو` })
const share = useShare()
const next = computed(() => posts[(posts.findIndex((x) => x.slug === p.value.slug) + 1) % posts.length]!)
</script>

<template>
  <article>
    <div class="frame"><MCrumbs :items="[{ label: 'یادداشت‌ها', to: '/blog' }, { label: p.title }]" /></div>
    <header class="frame grid gap-6 border-b border-rule pb-10 lg:grid-cols-12">
      <p class="label lg:col-span-3">{{ p.category }}<br>{{ p.date }}<br>{{ p.author }}<br>{{ fa(p.readMinutes) }} دقیقه مطالعه</p>
      <h1 class="text-4xl font-black leading-[1.35] md:text-6xl md:leading-[1.25] lg:col-span-9">{{ p.title }}</h1>
    </header>
    <img :src="p.image" :alt="p.title" class="aspect-[21/9] w-full border-b border-rule object-cover">
    <div class="frame grid gap-10 py-14 lg:grid-cols-12">
      <aside class="lg:col-span-3"><button class="m-link text-sm" @click="share(p.title)">اشتراک‌گذاری ↗</button></aside>
      <div class="max-w-2xl space-y-6 text-lg leading-[2.1] lg:col-span-6">
        <p class="text-xl font-semibold">{{ p.excerpt }}</p>
        <p v-for="(b, i) in p.body" :key="i">{{ b }}</p>
      </div>
    </div>
    <RouterLink :to="`/blog/${next.slug}`" class="group block border-y border-rule">
      <div class="frame py-10"><p class="label">یادداشت بعدی</p><p class="mt-3 text-3xl font-black group-hover:text-accent md:text-5xl">{{ next.title }} ←</p></div>
    </RouterLink>
  </article>
</template>
