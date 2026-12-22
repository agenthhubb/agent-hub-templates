<script setup lang="ts">
import { ArrowUpLeft, Star, Truck } from 'lucide-vue-next'
import { fa, getProduct, products, toman } from '@templates/storefront'

const floats = ['sonora-studio-max', 'aurix-watch-5', 'nova-x9-pro'].map((s) => getProduct(s)!)
</script>

<template>
  <section class="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#efeaff] via-[#fde8f1] to-[#ffe9df] p-6 dark:from-[#1d1840] dark:via-[#2a1631] dark:to-[#2b1a17] md:p-12 lg:p-16">
    <div class="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-primary/25 blur-3xl" />
    <div class="pointer-events-none absolute -bottom-32 right-1/3 size-96 rounded-full bg-peach/40 blur-3xl" />
    <div class="relative grid items-center gap-10 lg:grid-cols-2">
      <div>
        <span class="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold"><span class="size-2 animate-pulse rounded-full bg-mint" /> جشنواره زمستانه پرتو</span>
        <h1 class="mt-6 text-4xl font-black leading-[1.25] md:text-6xl md:leading-[1.2]">خرید دیجیتال،<br><span class="grad-text">نرم و دلنشین.</span></h1>
        <p class="mt-5 max-w-md leading-8 text-muted">هر چیزی که برای زندگی هوشمندتر لازم داری؛ با ارسال سریع، قیمت منصفانه و تا ۲۵٪ تخفیف ویژه این هفته.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink to="/shop" class="p-btn p-btn-main h-13 px-7">شروع خرید <ArrowUpLeft class="size-4" /></RouterLink>
          <RouterLink to="/shop?discounted=1" class="p-btn glass h-13 px-7">تخفیف‌های ویژه</RouterLink>
        </div>
        <div class="mt-10 flex flex-wrap gap-6 text-sm">
          <div><p class="text-2xl font-black">{{ fa(products.length * 25) }}+</p><p class="text-muted">کالای اصل</p></div>
          <div><p class="flex items-center gap-1 text-2xl font-black">۴٫۸ <Star class="size-5 fill-amber-400 text-amber-400" /></p><p class="text-muted">رضایت خریداران</p></div>
          <div><p class="flex items-center gap-1 text-2xl font-black">۲۴ <Truck class="size-5 text-primary" /></p><p class="text-muted">ساعت تا تحویل</p></div>
        </div>
      </div>
      <div class="relative hidden h-[460px] lg:block">
        <RouterLink v-for="(p, i) in floats" :key="p.id" :to="`/product/${p.slug}`" class="glass floaty absolute w-56 rounded-[2rem] p-3 shadow-2xl" :style="{ top: ['0%', '32%', '58%'][i], right: ['8%', '48%', '4%'][i], '--r': ['-4deg', '5deg', '-2deg'][i], animationDelay: i * 1.2 + 's' }">
          <img :src="p.image" :alt="p.title" class="aspect-square w-full rounded-[1.5rem] object-cover">
          <p class="mt-2 line-clamp-1 px-1 text-sm font-black">{{ p.en }}</p>
          <p class="px-1 text-xs text-muted">{{ toman(p.price) }}</p>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
