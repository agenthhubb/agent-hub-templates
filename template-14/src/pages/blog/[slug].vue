<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Clock, Share2, UserRound } from 'lucide-vue-next'
import { byTag, fa, getPost, posts, useHead, useShare } from '@templates/storefront'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ProductRail from '@/components/ProductRail.vue'

const route = useRoute()
const post = getPost(route.params.slug as string)
if (!post) throw new Error('مقاله پیدا نشد')
const p = post!
useHead({ title: `${p.title} | مجله ساتیا` })
const share = useShare()
const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3)
</script>

<template>
  <div class="wrap">
    <Breadcrumbs :items="[{ label: 'مجله', to: '/blog' }, { label: p.title }]" />
    <div class="grid gap-6 lg:grid-cols-[1fr_320px]">
      <article class="card min-w-0 overflow-hidden">
        <img :src="p.image.replace('w=800', 'w=1400')" :alt="p.title" class="aspect-[21/9] w-full object-cover">
        <div class="p-5 md:p-8">
          <span class="badge bg-primary-soft text-primary">{{ p.category }}</span>
          <h1 class="mt-3 text-2xl font-black leading-[1.6] md:text-3xl">{{ p.title }}</h1>
          <div class="mt-4 flex flex-wrap items-center gap-4 border-b border-line pb-5 text-xs text-muted"><span class="flex items-center gap-1"><UserRound class="size-3.5" />{{ p.author }}</span><span>{{ p.date }}</span><span class="flex items-center gap-1"><Clock class="size-3.5" />{{ fa(p.readMinutes) }} دقیقه</span><button class="ms-auto flex items-center gap-1 font-bold text-primary" @click="share(p.title)"><Share2 class="size-3.5" />اشتراک</button></div>
          <p class="mt-6 text-lg font-semibold leading-9">{{ p.excerpt }}</p>
          <p v-for="(b, i) in p.body" :key="i" class="mt-4 leading-9 text-muted">{{ b }}</p>
        </div>
      </article>
      <aside class="space-y-4">
        <div class="card p-4"><p class="mb-3 font-black">مقالات بیشتر</p><RouterLink v-for="x in more" :key="x.slug" :to="`/blog/${x.slug}`" class="group flex gap-3 py-2"><img :src="x.image" :alt="x.title" class="size-16 shrink-0 rounded-xl object-cover"><p class="line-clamp-2 text-sm font-bold leading-6 group-hover:text-primary">{{ x.title }}</p></RouterLink></div>
        <div class="sale-band rounded-[1.25rem] p-5 text-white"><p class="font-black">کد تخفیف خوانندگان</p><p class="mt-1 text-sm text-white/80">با کد YALDA ده درصد تخفیف بگیرید.</p><RouterLink to="/shop" class="btn mt-4 h-10 bg-white text-xs text-zinc-900">خرید کنید</RouterLink></div>
      </aside>
    </div>
    <div class="mt-12"><ProductRail :products="byTag('popular')" title="کالاهای مرتبط" icon="Package" /></div>
  </div>
</template>
