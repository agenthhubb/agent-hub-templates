<script setup lang="ts">
import { Plus, Star, ChevronLeft } from 'lucide-vue-next'
import { byTag, fa, getProduct, toman, useCart } from '@templates/storefront'

const main = getProduct('sonora-studio-max')!
const list = byTag('bestseller').filter((p) => p.id !== main.id).slice(0, 4)
const cart = useCart()
</script>

<template>
  <section>
    <div class="mb-5 flex items-end justify-between"><div><p class="text-xs font-bold text-primary">انتخاب سردبیر</p><h2 class="mt-1 text-2xl font-black">این هفته چی بخریم؟</h2></div><RouterLink to="/shop?sort=bestseller" class="flex items-center text-sm font-bold text-primary">همه<ChevronLeft class="size-4" /></RouterLink></div>
    <div class="grid gap-4 lg:grid-cols-5">
      <article class="card grid overflow-hidden lg:col-span-3 md:grid-cols-2">
        <RouterLink :to="`/product/${main.slug}`" class="block bg-tint-b p-6"><img :src="main.image" :alt="main.title" class="arch mx-auto aspect-[3/4] w-full max-w-60 object-cover shadow-xl"></RouterLink>
        <div class="flex flex-col p-6">
          <p class="flex items-center gap-1 text-xs text-muted"><Star class="size-4 fill-star text-star" />{{ fa(main.rating) }} · {{ fa(main.reviewCount) }} دیدگاه</p>
          <RouterLink :to="`/product/${main.slug}`" class="mt-2 text-lg font-black leading-8 hover:text-primary">{{ main.title }}</RouterLink>
          <p class="mt-3 text-sm leading-7 text-muted">{{ main.short }}</p>
          <div class="mt-4 flex flex-wrap gap-2"><span v-for="f in main.features" :key="f[0]" class="rounded-full bg-sunken px-3 py-1 text-[11px]"><b>{{ f[1] }}</b> <span class="text-muted">{{ f[0] }}</span></span></div>
          <div class="mt-auto flex items-center justify-between pt-6"><b class="text-xl">{{ toman(main.price) }}</b><button class="btn btn-primary" @click="cart.add(main.id)"><Plus class="size-4" />افزودن</button></div>
        </div>
      </article>
      <div class="grid content-start gap-3 lg:col-span-2">
        <RouterLink v-for="(p, i) in list" :key="p.id" :to="`/product/${p.slug}`" class="group card flex items-center gap-4 p-3">
          <span class="w-6 text-center text-2xl font-black text-primary/30">{{ fa(i + 1) }}</span>
          <img :src="p.image" :alt="p.title" class="arch h-20 w-16 object-cover">
          <div class="min-w-0 flex-1"><p class="line-clamp-2 text-sm font-bold leading-6 group-hover:text-primary">{{ p.title }}</p><p class="mt-1 text-xs text-muted">{{ toman(p.price) }}</p></div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
