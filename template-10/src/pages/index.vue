<script setup lang="ts">
import { ref } from 'vue'
import { brands, byCategory, byTag, categories, discountPercent, fa, filterProducts, getProduct, posts, toman, useCountdown, useHead } from '@templates/storefront'
import MCard from '@/components/MCard.vue'
import MHead from '@/components/MHead.vue'

useHead({ title: 'مینو — اشیای خوب دیجیتال' })
const hero = getProduct('sonora-studio-max')!
const week = byTag('bestseller').slice(0, 4)
const fresh = filterProducts({ sort: 'newest' }).slice(0, 8)
const hover = ref(0)
const notes = posts.slice(0, 3)
const deal = byTag('special').sort((a, b) => discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice))[0]!
const left = useCountdown()
</script>

<template>
  <div>
    <section class="frame grid border-b border-rule lg:grid-cols-12">
      <div class="flex flex-col justify-between py-10 lg:col-span-5 lg:border-l lg:border-rule lg:py-16 lg:pl-10">
        <p class="label">شماره ۱۲ — زمستان ۱۴۰۵</p>
        <div class="my-12">
          <h1 class="text-5xl font-black leading-[1.15] tracking-tight md:text-7xl">ابزار خوب،<br>زندگی <span class="text-accent">ساده.</span></h1>
          <p class="mt-6 max-w-sm leading-8 text-mute">ما هر فصل فقط چند شیء را انتخاب می‌کنیم؛ آن‌هایی که خوب ساخته شده‌اند، خوب کار می‌کنند و سال‌ها می‌مانند.</p>
        </div>
        <div class="flex flex-wrap gap-2"><RouterLink to="/shop" class="m-btn m-btn-fill">دیدن گزیده‌ها ←</RouterLink><RouterLink to="/about" class="m-btn m-btn-line">چرا مینو</RouterLink></div>
      </div>
      <RouterLink :to="`/product/${hero.slug}`" class="group relative -mx-4 block min-h-[60vh] overflow-hidden bg-sub md:mx-0 lg:col-span-7">
        <img :src="hero.image.replace('w=800', 'w=1600')" :alt="hero.title" class="absolute inset-0 size-full object-cover transition duration-[1.5s] group-hover:scale-105">
        <div class="absolute bottom-0 right-0 bg-bg p-5 text-sm md:p-6">
          <p class="label">شیء شماره ۰۱</p>
          <p class="mt-1 font-black">{{ hero.en }}</p>
          <p class="num mt-1">{{ toman(hero.price) }}</p>
        </div>
      </RouterLink>
    </section>

    <section class="frame py-16 md:py-24">
      <MHead n="۰۱" title="فهرست" to="/categories" more="همه دسته‌ها" />
      <div class="grid gap-10 lg:grid-cols-2">
        <ol class="border-t border-soft">
          <li v-for="(c, i) in categories" :key="c.slug" @mouseenter="hover = i">
            <RouterLink :to="`/shop?category=${c.slug}`" class="group flex items-baseline gap-5 border-b border-soft py-3.5 transition" :class="hover === i && 'text-accent'">
              <span class="num w-6 text-xs text-mute">{{ fa(String(i + 1).padStart(2, '0')) }}</span>
              <span class="flex-1 text-2xl font-black md:text-3xl">{{ c.title }}</span>
              <span class="num text-xs text-mute">{{ fa(byCategory(c.slug).length) }}</span>
            </RouterLink>
          </li>
        </ol>
        <div class="relative hidden aspect-[4/5] overflow-hidden bg-sub lg:block">
          <TransitionGroup name="fade"><img v-for="(c, i) in categories" v-show="hover === i" :key="c.slug" :src="c.image.replace('w=800', 'w=1200')" :alt="c.title" class="absolute inset-0 size-full object-cover"></TransitionGroup>
          <p class="absolute bottom-0 right-0 bg-bg px-4 py-2 text-sm">{{ categories[hover]?.en }}</p>
        </div>
      </div>
    </section>

    <section class="frame">
      <MHead n="۰۲" title="انتخاب‌های این هفته" to="/shop?sort=bestseller" />
      <div class="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"><MCard v-for="(p, i) in week" :key="p.id" :product="p" :index="i" /></div>
    </section>

    <section class="mt-24 border-y border-rule bg-fg text-bg">
      <div class="frame grid items-center gap-10 py-14 md:grid-cols-2">
        <div>
          <p class="text-xs opacity-60">۰۳ — پیشنهاد امروز</p>
          <p class="mt-4 text-4xl font-black leading-tight md:text-6xl">{{ deal.en }}</p>
          <p class="mt-4 max-w-md leading-8 opacity-70">{{ deal.short }}</p>
          <div class="mt-8 flex items-end gap-8">
            <div><p class="text-xs opacity-60">قیمت امروز</p><p class="num mt-1 text-3xl font-black"><span class="text-accent">−{{ fa(discountPercent(deal.price, deal.oldPrice)) }}٪</span> {{ fa(deal.price) }}</p></div>
            <div dir="ltr"><p class="text-right text-xs opacity-60">تا پایان</p><p class="num mt-1 text-3xl font-light">{{ left.h }}:{{ left.m }}:{{ left.s }}</p></div>
          </div>
          <RouterLink :to="`/product/${deal.slug}`" class="m-btn m-btn-accent mt-10">دیدن و خرید ←</RouterLink>
        </div>
        <img :src="deal.image.replace('w=800', 'w=1200')" :alt="deal.title" class="aspect-square w-full object-cover">
      </div>
    </section>

    <section class="frame mt-24">
      <MHead n="۰۴" title="تازه رسیده" to="/shop?sort=newest" />
      <div class="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4"><MCard v-for="p in fresh" :key="p.id" :product="p" /></div>
    </section>

    <section class="frame mt-24 grid gap-px border border-rule bg-rule md:grid-cols-3">
      <div v-for="(x, i) in [['ارسال', 'رایگان برای سفارش‌های بالای ۵ میلیون تومان. تهران همان روز.'], ['بازگشت', 'هفت روز فرصت داری. بدون سؤال، بدون دردسر.'], ['ضمانت', 'همه کالاها اصل و با گارانتی رسمی ۱۸ ماهه.']]" :key="x[0]" class="bg-bg p-8">
        <p class="num text-xs text-mute">{{ fa(i + 1) }}/۳</p><p class="mt-6 text-2xl font-black">{{ x[0] }}</p><p class="mt-2 text-sm leading-7 text-mute">{{ x[1] }}</p>
      </div>
    </section>

    <section class="frame mt-24">
      <MHead n="۰۵" title="برندها" />
      <div class="flex flex-wrap gap-x-10 gap-y-4 text-3xl font-black md:text-5xl">
        <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="text-soft transition hover:text-fg" dir="ltr">{{ b.en }}</RouterLink>
      </div>
    </section>

    <section class="frame mt-24">
      <MHead n="۰۶" title="یادداشت‌ها" to="/blog" />
      <div class="grid gap-10 md:grid-cols-3">
        <RouterLink v-for="p in notes" :key="p.slug" :to="`/blog/${p.slug}`" class="group">
          <div class="aspect-[3/2] overflow-hidden bg-sub"><img :src="p.image" :alt="p.title" class="size-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" loading="lazy"></div>
          <p class="label mt-4">{{ p.category }} · {{ p.date }}</p>
          <p class="mt-2 text-lg font-black leading-8 group-hover:text-accent">{{ p.title }}</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
