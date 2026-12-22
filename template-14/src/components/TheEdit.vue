<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import { fa, getBrand, products, toman, useCart } from '@templates/storefront'

const list = [...products].sort((a, b) => b.rating - a.rating).slice(0, 5)
const cart = useCart()
</script>

<template>
  <section class="grid gap-8 lg:grid-cols-[300px_1fr]">
    <div class="lg:sticky lg:top-40 lg:self-start">
      <p class="kicker">The Edit</p>
      <h2 class="mt-3 text-3xl font-black leading-[1.5]">پنج انتخاب<br>این ماه ساتیا</h2>
      <p class="mt-3 text-sm leading-7 text-muted">کالاهایی که تیم ما امتحان کرده و با خیال راحت پیشنهادشان می‌کند.</p>
      <div class="hairline mt-6" />
    </div>
    <ol>
      <li v-for="(p, i) in list" :key="p.id" class="group grid grid-cols-[auto_auto_1fr_auto] items-center gap-4 border-b border-line py-5 md:gap-8">
        <span class="w-10 text-3xl font-black text-line transition group-hover:text-accent md:text-5xl">{{ fa(String(i + 1).padStart(2, '0')) }}</span>
        <RouterLink :to="`/product/${p.slug}`"><img :src="p.image" :alt="p.title" class="size-16 rounded-lg object-cover md:size-24"></RouterLink>
        <div class="min-w-0"><p class="kicker !text-muted">{{ getBrand(p.brand)?.en }}</p><RouterLink :to="`/product/${p.slug}`" class="mt-1 line-clamp-2 text-sm font-bold leading-6 hover:text-accent md:text-base">{{ p.title }}</RouterLink><p class="mt-1 text-xs text-muted md:hidden">{{ toman(p.price) }}</p></div>
        <div class="flex items-center gap-4"><b class="hidden text-sm md:block">{{ toman(p.price) }}</b><button class="grid size-10 place-items-center rounded-full border border-line transition hover:border-primary hover:bg-primary hover:text-white" aria-label="افزودن به سبد" @click="cart.add(p.id)"><Plus class="size-4" /></button></div>
      </li>
    </ol>
  </section>
</template>
