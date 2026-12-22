<script setup lang="ts">
import { Zap, Plus } from 'lucide-vue-next'
import { byTag, fa, toman, useCart, useCountdown } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'

const left = useCountdown()
const [hero, ...rest] = byTag('special')
const cart = useCart()
</script>

<template>
  <section class="grid gap-4 lg:grid-cols-5">
    <div v-if="hero" class="sale-band relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 text-white lg:col-span-2">
      <div class="flex items-center justify-between"><p class="flex items-center gap-2 text-lg font-black"><Zap class="size-5 fill-accent text-accent" />پیشنهاد امروز</p><div class="flex gap-1 text-sm font-black" dir="ltr"><span v-for="(v, k) in left" :key="k" class="rounded-lg bg-white/15 px-2 py-1">{{ v }}</span></div></div>
      <RouterLink :to="`/product/${hero.slug}`" class="my-auto block py-5"><img :src="hero.image" :alt="hero.title" class="mx-auto aspect-square w-full max-w-80 rounded-[1.5rem] object-cover shadow-2xl"></RouterLink>
      <RouterLink :to="`/product/${hero.slug}`" class="mt-5 line-clamp-2 block font-bold leading-7">{{ hero.title }}</RouterLink>
      <div class="mt-3 h-2 overflow-hidden rounded-full bg-white/20"><span class="block h-full rounded-full bg-accent" :style="{ width: hero.soldPercent + '%' }" /></div>
      <div class="mt-4 flex items-end justify-between"><div><del class="text-xs text-white/60">{{ fa(hero.oldPrice ?? hero.price) }}</del><p class="text-2xl font-black">{{ toman(hero.price) }}</p></div><button class="btn h-11 bg-white text-zinc-900" @click="cart.add(hero.id)"><Plus class="size-4" />افزودن</button></div>
    </div>
    <div class="grid grid-cols-2 gap-3 lg:col-span-3">
      <ProductCard v-for="p in rest.slice(0, 4)" :key="p.id" :product="p" sold />
    </div>
  </section>
</template>
