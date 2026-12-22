<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { HScroll, type Product } from '@templates/storefront'
import VCard from '@/components/VCard.vue'
import VTitle from '@/components/VTitle.vue'

defineProps<{ products: Product[]; title: string; code?: string; to?: string }>()
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section>
    <VTitle :title="title" :code="code">
      <template #end>
        <div class="flex items-center gap-1.5">
          <RouterLink v-if="to" :to="to" class="mono me-2 text-xs font-semibold text-volt hover:underline">VIEW ALL</RouterLink>
          <button class="v-ico size-8" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
          <button class="v-ico size-8" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
        </div>
      </template>
    </VTitle>
    <HScroll ref="rail" class="-mx-1.5">
      <div v-for="p in products" :key="p.id" class="w-[62%] shrink-0 snap-start px-1.5 sm:w-[38%] md:w-[28%] lg:w-[20%]"><VCard :product="p" /></div>
    </HScroll>
  </section>
</template>
