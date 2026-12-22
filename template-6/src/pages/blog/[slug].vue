<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Clock, Share2, Bookmark, UserRound } from 'lucide-vue-next'
import { byTag, fa, getPost, posts, useHead } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ProductCard from '@/components/ProductCard.vue'
import SectionHead from '@/components/SectionHead.vue'

const route = useRoute()
const post = computed(() => getPost(route.params.slug as string))
if (!post.value) throw new Error('مقاله پیدا نشد')
const more = computed(() => posts.filter((p) => p.slug !== post.value!.slug).slice(0, 3))
useHead(() => ({ title: `${post.value!.title} | مجله تکانو` }))
</script>

<template>
  <div class="container-x">
    <Breadcrumbs :items="[{ label: 'مجله', to: '/blog' }, { label: post!.title }]" />
    <article class="mx-auto max-w-3xl">
      <span class="badge bg-brand-50 text-brand-600 dark:bg-brand-500/10">{{ post!.category }}</span>
      <h1 class="mt-4 text-2xl font-black leading-[1.6] md:text-4xl md:leading-[1.5]">{{ post!.title }}</h1>
      <div class="mt-5 flex flex-wrap items-center gap-4 border-b border-line pb-5 text-xs text-muted">
        <span class="flex items-center gap-1.5"><UserRound class="size-4" /> {{ post!.author }}</span>
        <span>{{ post!.date }}</span>
        <span class="flex items-center gap-1"><Clock class="size-3.5" /> {{ fa(post!.readMinutes) }} دقیقه مطالعه</span>
        <span class="ms-auto flex gap-1">
          <button class="btn btn-ghost btn-icon size-9" aria-label="ذخیره"><Bookmark class="size-4" /></button>
          <button class="btn btn-ghost btn-icon size-9" aria-label="اشتراک‌گذاری"><Share2 class="size-4" /></button>
        </span>
      </div>
      <img :src="post!.image" :alt="post!.title" class="my-8 aspect-[16/9] w-full rounded-4xl object-cover">
      <p class="text-lg font-semibold leading-9">{{ post!.excerpt }}</p>
      <p v-for="(para, i) in post!.body" :key="i" class="mt-5 leading-9 text-ink/80">{{ para }}</p>
      <blockquote class="my-8 border-r-4 border-brand-500 bg-brand-50/60 p-5 text-sm leading-8 dark:bg-brand-500/5">نکته: پیش از خرید، همیشه گارانتی و اصالت کالا را بررسی کنید و از فروشگاه‌های معتبر خرید کنید.</blockquote>
      <div class="mt-10 flex flex-wrap gap-2">
        <span v-for="t in ['راهنمای خرید', 'تکنولوژی', 'بررسی']" :key="t" class="chip">#{{ t }}</span>
      </div>
    </article>

    <section class="mt-16">
      <SectionHead title="محصولات مرتبط" />
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <ProductCard v-for="p in byTag('bestseller').slice(0, 4)" :key="p.id" :product="p" />
      </div>
    </section>
    <section class="mt-16">
      <SectionHead title="مطالب بیشتر" to="/blog" />
      <div class="grid gap-5 md:grid-cols-3">
        <RouterLink v-for="p in more" :key="p.slug" :to="`/blog/${p.slug}`" class="group card overflow-hidden">
          <img :src="p.image" :alt="p.title" class="aspect-[16/10] w-full object-cover">
          <p class="p-5 font-bold leading-7 group-hover:text-brand-600">{{ p.title }}</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
