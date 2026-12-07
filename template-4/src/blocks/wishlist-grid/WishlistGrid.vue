<script setup lang="ts">
import { formatPrice, useCatalog } from '@templates/core'
import { computed } from 'vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useShop } from '@/composables/useShop'
import type { WishlistGridProps } from '.'

defineProps<WishlistGridProps>()
const catalog = useCatalog()
const { wishlistIds } = useShop()
const products = computed(() => wishlistIds.value.map((id) => catalog.value.products.find((p) => p.id === id)).filter((p) => !!p))
</script>

<template>
  <section class="page-container">
    <EmptyState v-if="!products.length" icon="heart-outline" :title="emptyTitle" :text="emptyText" :action="emptyAction" />
    <template v-else>
      <div class="flex items-center justify-between gap-4">
        <SectionTitle :title="title" size="md" />
        <p class="rounded-full bg-mist px-3 py-1 text-[12px] font-bold md:text-[13px]">{{ formatPrice(products.length) }} محصول</p>
      </div>
      <TransitionGroup tag="ul" class="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-5 md:mt-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-[30px]" leave-active-class="transition duration-200" leave-to-class="opacity-0 scale-95">
        <li v-for="product in products" :key="product!.id"><ProductCard :product="product!" elevated show-wish /></li>
      </TransitionGroup>
    </template>
  </section>
</template>
