<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
import ViewMoreLink from './ViewMoreLink.vue'

/** Title at the start, optional tabs in the middle (slot), "مشاهده همه" at the end — the heading row of the home sections. */
withDefaults(
  defineProps<{ title: string; viewMore?: { label: string; href: string }; tone?: 'default' | 'onAccent' | 'onDark'; as?: string; size?: 'md' | 'lg' }>(),
  { viewMore: undefined, tone: 'default', as: 'h2', size: 'lg' },
)
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-4 gap-y-4 md:gap-x-8">
    <slot name="start" />
    <SectionTitle :title="title" :tone="tone" :as="as" :size="size" />
    <slot />
    <ViewMoreLink v-if="viewMore?.label" :label="viewMore.label" :href="viewMore.href" :tone="tone === 'default' ? 'default' : 'light'" class="ms-auto" />
  </div>
</template>
