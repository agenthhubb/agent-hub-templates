<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpLeft } from 'lucide-vue-next'
import { byCategory, categories, fa } from '@templates/storefront'
import ZTitle from '@/components/ZTitle.vue'

const hover = ref(0)
</script>

<template>
  <section>
    <ZTitle index="۰۱" eyebrow="دسته‌بندی" title="از کجا شروع کنیم؟" to="/categories" link="همه دسته‌ها" />
    <!-- desktop: editorial index list with preview -->
    <div class="hidden grid-cols-12 gap-8 lg:grid">
      <ul class="col-span-7 rule border-y border-line">
        <li v-for="(c, i) in categories" :key="c.slug" @mouseenter="hover = i">
          <RouterLink :to="`/shop?category=${c.slug}`" class="group flex items-center gap-6 py-4">
            <span class="w-8 text-xs font-bold text-muted">{{ fa(String(i + 1).padStart(2, '0')) }}</span>
            <span class="flex-1 text-3xl font-black tracking-tight transition" :class="hover === i ? 'translate-x-[-8px] text-ink' : 'text-muted/60'">{{ c.title }}</span>
            <span class="text-xs font-bold text-muted" dir="ltr">{{ c.en }}</span>
            <span class="text-xs font-bold text-muted">{{ fa(byCategory(c.slug).length) }} کالا</span>
            <ArrowUpLeft class="size-5 transition" :class="hover === i ? 'opacity-100' : 'opacity-0'" />
          </RouterLink>
        </li>
      </ul>
      <div class="col-span-5">
        <div class="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2rem] bg-soft">
          <Transition name="fade" mode="out-in">
            <img :key="hover" :src="categories[hover]!.image.replace('w=400', 'w=1000')" :alt="categories[hover]!.title" class="size-full object-cover">
          </Transition>
          <span class="absolute bottom-5 right-5 rounded-full bg-card px-4 py-2 text-sm font-black">{{ categories[hover]!.title }}</span>
        </div>
      </div>
    </div>
    <!-- mobile: tiles -->
    <div class="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 lg:hidden">
      <RouterLink v-for="c in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="relative aspect-[3/4] w-36 shrink-0 overflow-hidden rounded-2xl bg-soft">
        <img :src="c.image" :alt="c.title" class="size-full object-cover" loading="lazy">
        <span class="absolute inset-x-2 bottom-2 rounded-full bg-card/90 py-1.5 text-center text-xs font-black backdrop-blur">{{ c.title }}</span>
      </RouterLink>
    </div>
  </section>
</template>
