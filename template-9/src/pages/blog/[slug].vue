<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Share2 } from 'lucide-vue-next'
import { fa, getPost, products, useHead, useShare } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'

const route = useRoute()
const post = computed(() => getPost(route.params.slug as string))
if (!post.value) throw new Error('مطلب پیدا نشد')
const p = computed(() => post.value!)
useHead({ title: () => `${p.value.title} | ولت` })
const share = useShare()
const picks = computed(() => products.slice(p.value.slug.length % 8, (p.value.slug.length % 8) + 3))
</script>

<template>
  <div class="shell">
    <VCrumbs :items="[{ label: 'reviews', to: '/blog' }, { label: p.title }]" />
    <div class="grid gap-8 lg:grid-cols-[1fr_300px]">
      <article>
        <p class="mono text-[11px] text-volt">{{ p.category }} · {{ p.readMinutes }} MIN READ</p>
        <h1 class="mt-3 text-3xl font-black leading-[1.5] md:text-4xl">{{ p.title }}</h1>
        <div class="mt-4 flex items-center gap-3 border-y border-edge py-3 text-sm"><b>{{ p.author }}</b><span class="mono text-xs text-dim">{{ p.date }}</span><button class="v-ico ms-auto size-9" aria-label="اشتراک" @click="share(p.title)"><Share2 class="size-4" /></button></div>
        <img :src="p.image" :alt="p.title" class="mt-6 aspect-video w-full rounded-xl border border-edge object-cover">
        <div class="mt-8 space-y-5 text-[17px] leading-9">
          <p class="border-r-2 border-volt pr-4 font-semibold">{{ p.excerpt }}</p>
          <p v-for="(b, i) in p.body" :key="i" class="text-dim">{{ b }}</p>
        </div>
      </article>
      <aside class="space-y-3 lg:sticky lg:top-36 lg:h-fit">
        <p class="kicker">// mentioned.products</p>
        <RouterLink v-for="x in picks" :key="x.id" :to="`/product/${x.slug}`" class="panel flex items-center gap-3 p-3 hover:border-volt/60"><img :src="x.image" alt="" class="size-14 rounded-md object-cover"><div class="min-w-0"><p class="line-clamp-2 text-xs font-bold leading-5">{{ x.title }}</p><p class="mono mt-1 text-xs text-volt">{{ fa(x.price) }}</p></div></RouterLink>
      </aside>
    </div>
  </div>
</template>
