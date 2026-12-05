<script setup lang="ts">
import { useCatalog, useProducts } from '@templates/core'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import type { ProductGridProps } from '.'

const props = defineProps<ProductGridProps>()
const route = useRoute()
const catalog = useCatalog()
const base = useProducts(() => props.collection)

type Sort = 'default' | 'cheap' | 'expensive'
const sort = ref<Sort>('default')
const visible = ref(props.pageSize)

const activeSlug = computed(() => (route.params.category as string | undefined) ?? '')
const query = computed(() => String(route.query.q ?? '').trim())

const list = computed(() => {
  const cat = catalog.value.categories.find((c) => c.slug === activeSlug.value)
  let items = base.value.filter((p) => (cat ? p.categoryId === cat.id : true))
  if (query.value) items = items.filter((p) => p.title.includes(query.value))
  if (sort.value === 'cheap') items = [...items].sort((a, b) => a.price - b.price)
  if (sort.value === 'expensive') items = [...items].sort((a, b) => b.price - a.price)
  return items
})

watch([activeSlug, query, sort], () => (visible.value = props.pageSize))
</script>

<template>
  <section class="page-container">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <SectionHeading :title="title" />
      <label class="flex items-center gap-2 text-[13px] text-ink-muted">
        مرتب‌سازی:
        <select v-model="sort" class="h-10 rounded-chip bg-surface px-3 text-[13px] text-ink shadow-soft outline-none">
          <option value="default">پیشنهادی</option>
          <option value="cheap">ارزان‌ترین</option>
          <option value="expensive">گران‌ترین</option>
        </select>
      </label>
    </div>

    <nav v-if="showFilters" class="scrollbar-none bleed-x mt-6 flex gap-2 overflow-x-auto md:mx-0 md:flex-wrap md:px-0" aria-label="دسته‌بندی‌ها">
      <RouterLink
        :to="{ path: '/shop', query: route.query }"
        class="h-10 shrink-0 rounded-full px-5 text-[13px] leading-10 font-medium transition"
        :class="!activeSlug ? 'bg-primary text-on-primary' : 'bg-surface text-ink-muted hover:text-ink'"
      >
        همه
      </RouterLink>
      <RouterLink
        v-for="c in catalog.categories"
        :key="c.id"
        :to="{ path: `/shop/${c.slug}`, query: route.query }"
        class="h-10 shrink-0 rounded-full px-5 text-[13px] leading-10 font-medium transition"
        :class="activeSlug === c.slug ? 'bg-primary text-on-primary' : 'bg-surface text-ink-muted hover:text-ink'"
      >
        {{ c.title }}
      </RouterLink>
    </nav>

    <p v-if="query" class="mt-5 text-[13px] text-ink-muted">
      نتایج جستجو برای «<span class="font-bold text-ink">{{ query }}</span>»
    </p>

    <ul v-if="list.length" class="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4 xl:gap-x-[34px]">
      <li v-for="product in list.slice(0, visible)" :key="product.id">
        <ProductCard :product="product" />
      </li>
    </ul>
    <div v-else class="mt-10 rounded-panel bg-surface px-6 py-16 text-center">
      <AppIcon name="search" :size="36" class="mx-auto text-primary" />
      <p class="mt-4 text-[16px] font-bold">محصولی پیدا نشد</p>
      <p class="mt-2 text-[13px] text-ink-muted">فیلتر یا عبارت جستجو را تغییر دهید.</p>
    </div>

    <div v-if="visible < list.length" class="mt-12 text-center">
      <button type="button" class="h-12 rounded-full bg-primary px-8 text-[14px] font-bold text-on-primary transition hover:shadow-card" @click="visible += pageSize">
        نمایش بیشتر
      </button>
    </div>
  </section>
</template>
