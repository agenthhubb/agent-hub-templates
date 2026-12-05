<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
import ViewMoreLink from './ViewMoreLink.vue'

/** Title, a hairline across the row, and "مشاهده همه" at the end — the heading row of every home section. */
withDefaults(defineProps<{ title: string; viewMore?: { label: string; href: string }; size?: 'md' | 'lg'; as?: string }>(), { viewMore: undefined, size: 'lg', as: 'h2' })
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-4 gap-y-3 md:flex-nowrap md:gap-7">
    <SectionTitle :title="title" :size="size" :as="as" />
    <span class="hidden h-px min-w-6 flex-1 bg-line min-[420px]:block" aria-hidden="true" />
    <slot name="end" />
    <ViewMoreLink v-if="viewMore?.label" :label="viewMore.label" :href="viewMore.href" />
  </div>
</template>
