<script setup lang="ts">
import { useCatalog } from '@templates/core'
import { computed } from 'vue'
import type { CategoryCirclesProps } from '.'

const props = defineProps<CategoryCirclesProps>()
const catalog = useCatalog()
const list = computed(() => {
  const ids = props.categories.split(',').map((s) => s.trim()).filter(Boolean)
  const all = catalog.value.categories
  return ids.length ? ids.map((id) => all.find((c) => c.id === id)).filter((c) => !!c) : all.filter((c) => !c.parentId).slice(0, 8)
})
</script>

<template>
  <section class="page-container">
    <h2 class="sr-only">{{ title }}</h2>
    <ul class="grid grid-cols-4 gap-x-2 gap-y-6 sm:gap-x-4 lg:grid-cols-8 lg:gap-x-3">
      <li v-for="c in list" :key="c.id">
        <RouterLink :to="`/shop/${c.slug}`" class="group flex flex-col items-center gap-2.5 text-center md:gap-4">
          <span class="block aspect-square w-full max-w-[6.75rem] overflow-hidden rounded-full border-[3px] border-mint-line bg-mint p-[3px] transition duration-300 group-hover:border-primary md:border-4 xl:max-w-[7rem]">
            <img v-if="c.image" :src="c.image" :alt="c.title" class="size-full rounded-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" loading="lazy" />
          </span>
          <span class="text-[11.5px] leading-[1.6] font-bold text-heading transition group-hover:text-primary sm:text-[13px] md:text-[14.5px]">{{ c.title }}</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
