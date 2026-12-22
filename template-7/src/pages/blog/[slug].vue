<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { byTag, fa, getPost, posts, useHead } from '@templates/storefront'
import ZCrumbs from '@/components/ZCrumbs.vue'
import ZRail from '@/components/ZRail.vue'

const route = useRoute()
const post = computed(() => getPost(route.params.slug as string))
if (!post.value) throw new Error('مقاله پیدا نشد')
const progress = ref(0)
onMounted(() => {
  const on = () => {
    const h = document.documentElement
    progress.value = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100
  }
  window.addEventListener('scroll', on, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', on))
})
const next = computed(() => posts[(posts.findIndex((p) => p.slug === post.value!.slug) + 1) % posts.length]!)
useHead(() => ({ title: `${post.value!.title} | ژورنال زیگ` }))
</script>

<template>
  <div>
    <div class="fixed inset-x-0 top-0 z-50 h-1 bg-transparent"><div class="h-full bg-lime" :style="{ width: progress + '%' }" /></div>
    <div class="wrap">
      <ZCrumbs :items="[{ label: 'ژورنال', to: '/blog' }, { label: post!.category }]" />
      <header class="mx-auto max-w-4xl py-10 text-center">
        <p class="eyebrow">{{ post!.category }} · {{ fa(post!.readMinutes) }} دقیقه مطالعه</p>
        <h1 class="mt-5 text-3xl font-black leading-[1.35] tracking-tight md:text-6xl md:leading-[1.2]">{{ post!.title }}</h1>
        <p class="mt-6 text-sm font-bold text-muted">نوشته {{ post!.author }} — {{ post!.date }}</p>
      </header>
      <img :src="post!.image" :alt="post!.title" class="aspect-[21/10] w-full rounded-[2rem] object-cover">
      <article class="mx-auto max-w-2xl py-14">
        <p class="text-xl font-bold leading-10">{{ post!.excerpt }}</p>
        <template v-for="(para, i) in post!.body" :key="i">
          <h2 v-if="i === 2" class="mt-12 text-2xl font-black">نکته‌ای که اغلب فراموش می‌شود</h2>
          <p class="mt-6 text-[17px] leading-9 text-ink/80">{{ para }}</p>
        </template>
        <aside class="my-12 rounded-[1.5rem] bg-lime p-8 text-[#121212]">
          <p class="text-2xl font-black leading-snug">«خوب خریدن، یعنی کمتر خریدن.»</p>
          <p class="mt-3 text-sm font-bold opacity-60">— فلسفه زیگ</p>
        </aside>
      </article>
      <RouterLink :to="`/blog/${next.slug}`" class="group block rounded-[2rem] bg-ink p-8 text-page md:p-14">
        <p class="eyebrow !text-page/50">مقاله بعدی</p>
        <p class="mt-4 text-2xl font-black leading-snug group-hover:underline group-hover:underline-offset-8 md:text-4xl">{{ next.title }}</p>
      </RouterLink>
      <ZRail :products="byTag('bestseller')" eyebrow="در این مقاله" title="کالاهای مرتبط" class="mt-24" />
    </div>
  </div>
</template>
