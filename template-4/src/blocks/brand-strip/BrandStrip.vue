<script setup lang="ts">
import { useCatalog } from '@templates/core'
import { computed } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { BrandStripProps } from '.'

const props = defineProps<BrandStripProps>()
const catalog = useCatalog()

const items = computed(() => {
  const all = catalog.value.brands ?? []
  const ids = props.brands
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const list = ids.length ? ids.map((id) => all.find((b) => b.id === id || b.slug === id)).filter((b) => !!b) : all
  return list.slice(0, Math.max(1, props.limit))
})
</script>

<template>
  <section class="page-container">
    <SectionTitle :title="title" />
    <!-- items and dividers are siblings so `justify-between` centres each divider between two brands -->
    <div role="list" class="scrollbar-none -mx-(--page-gutter) mt-7 flex snap-x items-center gap-5 overflow-x-auto px-(--page-gutter) py-3 sm:gap-7 md:mt-10 lg:mx-0 lg:justify-between lg:gap-4 lg:overflow-visible lg:px-0 xl:mt-[46px]">
      <template v-for="(b, i) in items" :key="b.id">
        <span v-if="i > 0" class="h-14 w-px shrink-0 bg-accent/15" aria-hidden="true" />
        <div role="listitem" class="shrink-0 snap-start">
          <RouterLink :to="`/shop?brand=${b.slug}`" class="group flex items-center gap-3 md:gap-4" :aria-label="`محصولات ${b.name}`">
            <span class="grid size-[66px] shrink-0 place-items-center rounded-full bg-shell shadow-soft transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-card md:size-[84px]">
              <img v-if="b.logo" :src="b.logo" alt="" class="size-[78%] object-contain" loading="lazy" />
            </span>
            <span class="leading-tight whitespace-nowrap">
              <span class="block text-[12px] text-ink/65 md:text-[13.5px]">{{ prefix }}</span>
              <span class="mt-0.5 block text-[15px] font-black text-ink transition group-hover:text-heading md:text-[18px]">{{ b.name }}</span>
            </span>
          </RouterLink>
        </div>
      </template>
    </div>
  </section>
</template>
