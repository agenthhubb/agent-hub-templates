<script setup lang="ts">
import { brands, fa, products } from '@templates/storefront'

const list = brands.map((b) => ({ b, p: products.filter((p) => p.brand === b.slug) })).filter((x) => x.p.length)
</script>

<template>
  <section>
    <div class="mb-5"><p class="text-xs font-bold text-primary">برندها</p><h2 class="mt-1 text-2xl font-black">کلکسیون برندها</h2></div>
    <div class="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2">
      <RouterLink v-for="x in list" :key="x.b.slug" :to="`/shop?brand=${x.b.slug}`" class="group relative h-80 w-52 shrink-0 overflow-hidden rounded-[999px_999px_1.5rem_1.5rem]">
        <img :src="x.p[0]!.image" :alt="x.b.title" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" loading="lazy">
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <div class="absolute inset-x-0 bottom-0 p-5 text-center text-white"><p class="text-lg font-black" dir="ltr">{{ x.b.en }}</p><p class="text-xs text-white/70">{{ fa(x.p.length) }} کالا</p></div>
      </RouterLink>
    </div>
  </section>
</template>
