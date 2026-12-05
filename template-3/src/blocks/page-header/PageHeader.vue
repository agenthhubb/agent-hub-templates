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
const heading = computed(() => (category.value ? category.value.title : props.title))
const crumbs = computed(() =>
  category.value ? [{ label: 'محصولات', href: '/shop' }, { label: category.value.title }] : [{ label: props.title.replace(/\*\*/g, '') }],
)
</script>

<template>
  <section class="page-container">
    <Breadcrumbs :items="crumbs" />
    <div class="mt-5 flex items-center gap-6 md:mt-7">
      <div class="relative max-w-3xl ps-4 md:ps-5">
        <span class="absolute inset-y-1 start-0 w-[5px] rounded-full bg-primary md:w-1.5" aria-hidden="true" />
        <RichText as="h1" :text="heading" class="text-[21px] leading-[1.6] font-black md:text-[28px]" style="--emphasis: var(--color-primary)" />
        <p v-if="subtitle && !category" class="mt-1 text-[13px] leading-[2] text-ink/70 md:text-[15px]">{{ subtitle }}</p>
      </div>
      <span class="hidden h-px flex-1 bg-line md:block" aria-hidden="true" />
    </div>
  </section>
</template>
