<script setup lang="ts">
import { useCatalog } from '@templates/core'
import { computed } from 'vue'
import { useDarkTheme } from '@/composables/useDarkTheme'
import type { BrandStripProps } from '.'

const props = defineProps<BrandStripProps>()
const catalog = useCatalog()
const dark = useDarkTheme()
const list = computed(() => {
  const ids = props.brands.split(',').map((s) => s.trim()).filter(Boolean)
  const all = catalog.value.brands
  const picked = ids.length ? ids.map((id) => all.find((b) => b.id === id)).filter((b) => !!b) : all.filter((b) => b.logo)
  return picked.slice(0, props.limit)
})
</script>

<template>
  <section class="page-container">
    <h2 class="sr-only">{{ title }}</h2>
    <ul class="scrollbar-none -mx-2 flex snap-x gap-2 overflow-x-auto px-2 lg:justify-between lg:overflow-visible">
      <li v-for="b in list" :key="b.id" class="w-[7.25rem] shrink-0 snap-start md:w-[8.5rem] lg:w-auto lg:flex-1">
        <RouterLink :to="{ path: '/shop', query: { brand: b.slug ?? b.id } }" class="group flex flex-col items-center gap-3 text-center md:gap-4">
          <span class="relative grid h-[4.5rem] w-full place-items-center md:h-20">
            <span class="absolute size-[4.25rem] rounded-full bg-mist-strong transition group-hover:bg-mint md:size-[4.75rem]" aria-hidden="true" />
            <img v-if="b.logo" :src="b.logo" :alt="b.name" class="relative h-12 w-[7rem] object-contain md:h-14 md:w-[8rem]" :class="dark && 'logo-on-dark'" loading="lazy" />
          </span>
          <span class="text-[13px] font-bold text-heading transition group-hover:text-primary md:text-[15px]">{{ b.name }}</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* on a dark page the coloured wordmarks turn into one light tone so every logo stays legible */
.logo-on-dark {
  filter: brightness(0) invert(0.9);
  opacity: 0.9;
}
</style>
