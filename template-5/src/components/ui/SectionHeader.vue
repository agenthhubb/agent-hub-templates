<script setup lang="ts">
import CircleArrow from './CircleArrow.vue'
import SectionTitle from './SectionTitle.vue'
import TailButton from './TailButton.vue'

/**
 * Heading row of the grey panels: the title at the start, a hairline that runs to the
 * two round arrows (when the panel slides), a short divider and «مشاهده همه».
 */
withDefaults(
  defineProps<{ title: string; viewMore?: { label: string; href: string }; arrows?: boolean; canPrev?: boolean; canNext?: boolean; as?: string }>(),
  { viewMore: undefined, arrows: false, canPrev: false, canNext: true, as: 'h2' },
)
defineEmits<{ prev: []; next: [] }>()
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-3 gap-y-3 md:flex-nowrap md:gap-5">
    <SectionTitle :title="title" :as="as" />
    <span class="hidden h-px min-w-4 flex-1 bg-line-strong/70 md:block" aria-hidden="true" />
    <span class="flex-1 md:hidden" aria-hidden="true" />
    <div v-if="arrows" class="hidden items-center gap-2 md:flex">
      <CircleArrow dir="right" label="قبلی" :disabled="!canPrev" @click="$emit('prev')" />
      <CircleArrow dir="left" label="بعدی" :disabled="!canNext" @click="$emit('next')" />
    </div>
    <template v-if="viewMore?.label">
      <span v-if="arrows" class="hidden h-8 w-px bg-line-strong/70 md:block" aria-hidden="true" />
      <TailButton :label="viewMore.label" :href="viewMore.href" size="sm" />
    </template>
  </div>
</template>
