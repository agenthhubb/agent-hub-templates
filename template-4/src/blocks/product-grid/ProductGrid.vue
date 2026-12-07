<script setup lang="ts">
import { useProducts } from '@templates/core'
import { computed, ref, watch } from 'vue'
import PageNav from '@/components/ui/PageNav.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import ViewMoreLink from '@/components/ui/ViewMoreLink.vue'
import { sortProducts } from '@/composables/sortProducts'
import type { ProductGridProps } from '.'

const props = defineProps<ProductGridProps>()
const base = useProducts(() => props.collection)
const list = computed(() => sortProducts(base.value, props.sort))
const page = ref(1)
const pages = computed(() => Math.max(1, Math.ceil(list.value.length / props.pageSize)))
const visible = computed(() => list.value.slice((page.value - 1) * props.pageSize, page.value * props.pageSize))
const root = ref<HTMLElement | null>(null)

watch(pages, (n) => {
  if (page.value > n) page.value = 1
})
watch(page, () => {
  const top = root.value?.getBoundingClientRect().top ?? 0
  if (top < 0) root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
})
</script>

<template>
  <section ref="root" class="page-container scroll-mt-6">
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <SectionTitle :title="title" />
      <ViewMoreLink v-if="viewMore.label" :label="viewMore.label" :href="viewMore.href" />
    </div>
    <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <ul :key="page" class="mt-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-5 md:mt-9 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-[30px] xl:gap-y-10">
        <li v-for="p in visible" :key="p.id"><ProductCard :product="p" elevated show-wish /></li>
      </ul>
    </Transition>
    <PageNav v-model="page" :pages="pages" class="mt-8 md:mt-12" />
  </section>
</template>
