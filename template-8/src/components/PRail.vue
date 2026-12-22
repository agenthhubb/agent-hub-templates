<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { HScroll, type Product } from '@templates/storefront'
import PCard from '@/components/PCard.vue'
import PTitle from '@/components/PTitle.vue'

defineProps<{ products: Product[]; title: string; sub?: string; to?: string; emoji?: string }>()
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section>
    <PTitle :title="title" :sub="sub" :emoji="emoji">
      <template #end>
        <div class="flex items-center gap-1.5">
          <RouterLink v-if="to" :to="to" class="p-btn p-btn-soft h-9 px-4 text-xs">همه</RouterLink>
          <button class="glass hidden size-9 place-items-center rounded-full md:grid" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
          <button class="glass hidden size-9 place-items-center rounded-full md:grid" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
        </div>
      </template>
    </PTitle>
    <HScroll ref="rail" class="-mx-1.5">
      <div v-for="p in products" :key="p.id" class="w-[48%] shrink-0 snap-start px-1.5 py-2 sm:w-[33%] md:w-[25%] xl:w-[20%]"><PCard :product="p" /></div>
    </HScroll>
  </section>
</template>
