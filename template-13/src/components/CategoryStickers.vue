<script setup lang="ts">
import { DynIcon, byCategory, categories, fa } from '@templates/storefront'
import SectionTitle from '@/components/SectionTitle.vue'

const tones = ['bg-accent', 'bg-tint-a2', 'bg-[#b8f0e0]', 'bg-[#cfe0ff]', 'bg-[#ffd6c2]']
const rot = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-1', 'rotate-3']
</script>

<template>
  <section>
    <SectionTitle title="دسته‌ها رو بگرد" sub="هر کدوم یه دنیای جدا" icon="LayoutGrid" to="/categories" />
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <RouterLink v-for="(c, i) in categories" :key="c.slug" :to="`/shop?category=${c.slug}`" class="sticker group flex items-center gap-3 rounded-2xl p-4 text-zinc-900 transition hover:rotate-0 hover:scale-[1.03]" :class="[tones[i % 5], rot[i % 5]]">
        <span class="grid size-11 shrink-0 place-items-center rounded-xl border-2 border-zinc-900 bg-white"><DynIcon :name="c.icon" class="size-5" /></span>
        <span class="min-w-0"><span class="block truncate text-sm font-black">{{ c.title }}</span><span class="text-[11px] font-bold opacity-60">{{ fa(byCategory(c.slug).length) }} کالا</span></span>
      </RouterLink>
    </div>
  </section>
</template>
