<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Clock, Share2 } from 'lucide-vue-next'
import { fa, getPost, posts, useHead, useShare } from '@templates/storefront'
import PCrumbs from '@/components/PCrumbs.vue'
import PTitle from '@/components/PTitle.vue'

const route = useRoute()
const post = computed(() => getPost(route.params.slug as string))
if (!post.value) throw new Error('مطلب پیدا نشد')
const p = computed(() => post.value!)
useHead({ title: () => `${p.value.title} | مجله پرتو` })
const share = useShare()
const more = computed(() => posts.filter((x) => x.slug !== p.value.slug).slice(0, 3))
</script>

<template>
  <div class="box">
    <PCrumbs :items="[{ label: 'مجله', to: '/blog' }, { label: p.title }]" />
    <article class="mx-auto max-w-3xl">
      <span class="p-badge bg-primary/10 text-primary">{{ p.category }}</span>
      <h1 class="mt-4 text-3xl font-black leading-[1.5] md:text-4xl">{{ p.title }}</h1>
      <div class="mt-5 flex items-center gap-3 text-sm text-muted">
        <span class="grid size-10 place-items-center rounded-full bg-gradient-to-br from-primary to-peach font-black text-white">{{ p.author[0] }}</span>
        <span class="flex-1"><b class="block text-ink">{{ p.author }}</b>{{ p.date }} · <Clock class="inline size-3" /> {{ fa(p.readMinutes) }} دقیقه</span>
        <button class="p-round glass" aria-label="اشتراک" @click="share(p.title)"><Share2 class="size-4" /></button>
      </div>
      <img :src="p.image.replace('w=800', 'w=1400')" :alt="p.title" class="mt-8 aspect-[16/9] w-full rounded-[2rem] object-cover">
      <div class="tile mt-8 space-y-5 p-6 text-[17px] leading-9 md:p-10">
        <p class="text-lg font-semibold">{{ p.excerpt }}</p>
        <p v-for="(b, i) in p.body" :key="i" class="text-muted">{{ b }}</p>
      </div>
    </article>
    <section class="mt-16">
      <PTitle title="بیشتر بخوانید" emoji="📖" to="/blog" />
      <div class="grid gap-4 md:grid-cols-3">
        <RouterLink v-for="x in more" :key="x.slug" :to="`/blog/${x.slug}`" class="group tile p-3"><img :src="x.image" alt="" class="aspect-[16/10] w-full rounded-[1.4rem] object-cover"><p class="p-3 font-black leading-7 group-hover:text-primary">{{ x.title }}</p></RouterLink>
      </div>
    </section>
  </div>
</template>
