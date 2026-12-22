<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { HScroll, type Product } from '@templates/storefront'
import ProductCard from '@/components/ProductCard.vue'
import SectionHead from '@/components/SectionHead.vue'

defineProps<{ products: Product[]; title: string; subtitle?: string; to?: string; timer?: boolean }>()
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section>
    <SectionHead :title="title" :subtitle="subtitle" :to="to">
      <template v-if="$slots.icon" #icon><slot name="icon" /></template>
      <template #actions>
        <div class="hidden gap-1.5 md:flex">
          <button class="btn btn-ghost size-9 rounded-xl p-0" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
          <button class="btn btn-ghost size-9 rounded-xl p-0" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
        </div>
      </template>
    </SectionHead>
    <HScroll ref="rail" class="-mx-1">
      <div v-for="p in products" :key="p.id" class="w-[46%] shrink-0 snap-start px-1.5 sm:w-[32%] md:w-[24%] xl:w-[16.66%]">
        <ProductCard :product="p" :show-timer="timer" />
      </div>
    </HScroll>
  </section>
</template>
