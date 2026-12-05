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
const heading = computed(() => (category.value ? `**${category.value.title}**` : props.title))
const crumbs = computed(() =>
  category.value ? [{ label: 'فروشگاه', href: '/shop' }, { label: category.value.title }] : [{ label: props.title.replace(/\*\*/g, '') }],
)
</script>

<template>
  <section class="page-container">
    <div class="relative isolate overflow-hidden rounded-panel bg-mist px-6 py-8 md:px-10 md:py-11">
      <span class="absolute -top-20 -left-10 -z-10 size-56 rounded-full bg-primary/[0.07]" aria-hidden="true" />
      <span class="absolute -bottom-24 left-[22%] -z-10 size-48 rounded-full bg-accent/[0.06]" aria-hidden="true" />
      <Breadcrumbs :items="crumbs" />
      <RichText as="h1" :text="heading" class="mt-3 text-[22px] font-black md:text-[30px]" style="--emphasis: var(--color-primary)" />
      <p v-if="subtitle && !category" class="mt-2 max-w-2xl text-[13px] leading-[2] text-ink-muted md:text-[15px]">{{ subtitle }}</p>
    </div>
  </section>
</template>
