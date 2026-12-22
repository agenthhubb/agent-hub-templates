<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { fa, getProduct, photo, toman } from '@templates/storefront'
import ZTitle from '@/components/ZTitle.vue'

// Shoppable image: hotspots link to products on the desk.
const spots = [
  { x: 22, y: 58, slug: 'kavir-mech-k2' },
  { x: 62, y: 38, slug: 'lumen-view-27' },
  { x: 78, y: 70, slug: 'kavir-glide-mouse' },
  { x: 40, y: 20, slug: 'sonora-studio-max' },
].map((s) => ({ ...s, product: getProduct(s.slug)! }))
const active = ref(0)
</script>

<template>
  <section>
    <ZTitle index="۰۴" eyebrow="لوک‌بوک" title="میز کار، به سبک زیگ" />
    <div class="grid gap-3 lg:grid-cols-12">
      <div class="relative overflow-hidden rounded-[2rem] lg:col-span-8">
        <img :src="photo('setupFlatlay', 1600)" alt="چیدمان میز کار" class="aspect-[4/3] w-full object-cover lg:aspect-[16/10]">
        <button v-for="(s, i) in spots" :key="s.slug" class="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition" :class="active === i ? 'scale-110 bg-lime text-[#121212]' : 'bg-white/90 text-[#121212]'" :style="{ left: s.x + '%', top: s.y + '%' }" :aria-label="s.product.title" @click="active = i" @mouseenter="active = i">
          <span class="absolute inset-0 animate-ping rounded-full bg-white/50" />
          <Plus class="relative size-4" stroke-width="3" />
        </button>
      </div>
      <div class="flex flex-col gap-3 lg:col-span-4">
        <RouterLink v-for="(s, i) in spots" :key="s.slug" :to="`/product/${s.slug}`" class="z-panel flex items-center gap-4 p-3 transition" :class="active === i ? 'ring-2 ring-ink' : 'opacity-70 hover:opacity-100'" @mouseenter="active = i">
          <span class="grid size-7 shrink-0 place-items-center rounded-full bg-soft text-xs font-black">{{ fa(i + 1) }}</span>
          <img :src="s.product.image" alt="" class="size-16 rounded-xl object-cover">
          <div class="min-w-0 flex-1">
            <p class="line-clamp-1 text-sm font-black">{{ s.product.en }}</p>
            <p class="text-xs text-muted">{{ toman(s.product.price) }}</p>
          </div>
        </RouterLink>
        <RouterLink to="/shop?category=accessory" class="z-btn z-btn-ink mt-auto">خرید کل ست</RouterLink>
      </div>
    </div>
  </section>
</template>
