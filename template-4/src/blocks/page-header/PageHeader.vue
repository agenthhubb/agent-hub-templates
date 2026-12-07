<script setup lang="ts">
import { RichText, useCatalog } from '@templates/core'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue'
import SquiggleDecor from '@/components/ui/SquiggleDecor.vue'
import TrianglePattern from '@/components/ui/TrianglePattern.vue'
import type { PageHeaderProps } from '.'

const props = defineProps<PageHeaderProps>()
const route = useRoute()
const catalog = useCatalog()

const category = computed(() => (props.categoryTitle ? catalog.value.categories.find((c) => c.slug === route.params.category) : undefined))
const heading = computed(() => (category.value ? category.value.title : props.title))
const crumbs = computed(() =>
  category.value ? [{ label: 'محصولات', href: '/shop' }, { label: category.value.title }] : [{ label: props.title.replace(/\*\*/g, '') }],
)
</script>

<template>
  <section class="page-container">
    <div class="relative isolate overflow-hidden rounded-hero bg-sand-pale px-5 py-6 ring-1 ring-sand md:px-10 md:py-9 xl:px-12">
      <SquiggleDecor class="absolute -top-10 end-[3%] -z-10 w-[190px] text-sand md:w-[260px]" />
      <TrianglePattern class="absolute end-[22%] bottom-0 -z-10 hidden h-[46%] w-[16%] text-accent/30 md:block" :gap="20" />
      <Breadcrumbs :items="crumbs" />
      <div class="relative mt-4 max-w-3xl ps-4 md:mt-5 md:ps-5">
        <span class="absolute inset-y-1 start-0 w-[5px] rounded-full bg-accent md:w-[7px]" aria-hidden="true" />
        <RichText as="h1" :text="heading" class="text-[21px] leading-[1.6] font-black text-heading md:text-[28px]" style="--emphasis: var(--theme-accent)" />
        <p v-if="subtitle && !category" class="mt-1 text-[13px] leading-[2] text-ink/70 md:text-[15px]">{{ subtitle }}</p>
        <p v-else-if="category" class="mt-1 text-[13px] leading-[2] text-ink/70 md:text-[15px]">خرید {{ category.title }} اصل با گارانتی معتبر و مشاورهٔ رایگان پیش از خرید</p>
      </div>
    </div>
  </section>
</template>
