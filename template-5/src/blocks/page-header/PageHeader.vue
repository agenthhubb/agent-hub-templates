<script setup lang="ts">
import { RichText, useCatalog } from '@templates/core'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue'
import type { PageHeaderProps } from '.'

const props = defineProps<PageHeaderProps>()
const route = useRoute()
const catalog = useCatalog()

const category = computed(() => (props.categoryTitle ? catalog.value.categories.find((c) => c.slug === route.params.category) : undefined))
const parent = computed(() => catalog.value.categories.find((c) => c.id === category.value?.parentId))
const heading = computed(() => (category.value ? category.value.title : props.title))
const crumbs = computed(() =>
  category.value
    ? [{ label: 'فروشگاه', href: '/shop' }, ...(parent.value ? [{ label: parent.value.title, href: `/shop/${parent.value.slug}` }] : []), { label: category.value.title }]
    : [{ label: props.title.replace(/\*\*/g, '') }],
)
const text = computed(() => (category.value ? `خرید ${category.value.title} اصل با تاریخ انقضای معتبر و مشاورهٔ رایگان داروساز` : props.subtitle))
</script>

<template>
  <section class="page-container">
    <div class="relative isolate overflow-hidden rounded-hero bg-mint px-6 py-7 md:px-10 md:py-10 xl:px-14">
      <span class="absolute top-1/2 -left-[12%] -z-10 aspect-square w-[min(56%,26rem)] -translate-y-1/2 rounded-full bg-mint-deep sm:-left-[6%]" aria-hidden="true" />
      <svg class="absolute bottom-3 left-[6%] -z-10 hidden w-24 text-mint opacity-70 md:block" viewBox="0 0 96 64" aria-hidden="true">
        <path d="M8 58C30 46 50 30 66 6" fill="none" stroke="currentColor" stroke-width="2" />
        <path d="M34 42c-9-2-14-10-12-19 9 2 13 10 12 19ZM48 28c8-5 11-13 9-21-8 4-11 12-9 21ZM44 36c9 3 18 0 23-8-9-3-18 0-23 8Z" fill="currentColor" />
      </svg>
      <Breadcrumbs :items="crumbs" />
      <div class="mt-4 max-w-2xl md:mt-5">
        <RichText as="h1" :text="heading" class="text-[22px] leading-[1.6] font-black text-heading [--emphasis:var(--theme-primary)] md:text-[30px]" />
        <p v-if="text" class="mt-1.5 max-w-xl text-[13px] leading-[2] text-ink/75 md:text-[15px]">{{ text }}</p>
      </div>
    </div>
  </section>
</template>
