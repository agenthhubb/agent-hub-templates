<script setup lang="ts">
import { formatPrice, useCatalog } from '@templates/core'
import { computed } from 'vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { useShop } from '@/composables/useShop'
import type { WishlistGridProps } from '.'

defineProps<WishlistGridProps>()
const catalog = useCatalog()
const { wishlistIds } = useShop()
const products = computed(() =>
  wishlistIds.value.map((id) => catalog.value.products.find((p) => p.id === id)).filter((p) => !!p),
)
</script>

<template>
  <section class="page-container">
    <EmptyState v-if="!products.length" icon="heart-outline" :title="emptyTitle" :text="emptyText" :action="emptyAction" />
    <template v-else>
      <div class="flex items-end justify-between gap-4">
        <SectionHeading :title="title" />
        <p class="text-[13px] text-ink-muted md:text-[14px]">{{ formatPrice(products.length) }} محصول</p>
      </div>
      <TransitionGroup
        tag="ul"
        class="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4 xl:gap-x-[34px]"
        leave-active-class="transition duration-200"
        leave-to-class="opacity-0 scale-95"
      >
        <li v-for="product in products" :key="product!.id">
          <ProductCard :product="product!" />
        </li>
      </TransitionGroup>
    </template>
  </section>
</template>
