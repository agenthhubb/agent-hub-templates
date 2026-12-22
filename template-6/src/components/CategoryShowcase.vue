<script setup lang="ts">
import { computed, ref } from 'vue'
import { LayoutGrid } from 'lucide-vue-next'
import { byCategory, categories, getCategory } from '@templates/storefront'
import SectionHead from '@/components/SectionHead.vue'

const active = ref(categories[0]!.slug)
const chips = computed(() => byCategory(active.value).slice(0, 6))
</script>

<template>
  <section>
    <SectionHead title="دسته‌ها" subtitle="هرچی بخوای، دسته‌بندی‌شده" to="/categories" link-label="همه دسته‌ها">
      <template #icon><LayoutGrid class="size-5" /></template>
    </SectionHead>
    <div class="card p-4 md:p-6">
      <div class="no-scrollbar flex gap-3 overflow-x-auto pb-1">
        <button v-for="c in categories" :key="c.slug" class="group flex w-[96px] shrink-0 flex-col items-center gap-2 rounded-2xl border-2 p-2 transition" :class="active === c.slug ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-transparent hover:bg-page'" @click="active = c.slug">
          <span class="relative aspect-square w-full overflow-hidden rounded-xl bg-page">
            <img :src="c.image" :alt="c.title" class="size-full object-cover transition group-hover:scale-105" loading="lazy">
          </span>
          <span class="line-clamp-1 text-[11px] font-semibold" :class="active === c.slug ? 'text-brand-600' : ''">{{ c.title }}</span>
        </button>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <RouterLink v-for="p in chips" :key="p.id" :to="`/product/${p.slug}`" class="chip">{{ p.en }}</RouterLink>
        <RouterLink :to="{ path: '/shop', query: { category: active } }" class="chip chip-active">مشاهده همه {{ getCategory(active)?.title }}</RouterLink>
      </div>
    </div>
  </section>
</template>
