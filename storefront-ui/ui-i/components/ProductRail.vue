<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
defineProps<{ products: Product[]; title: string; sub?: string; icon?: string; to?: string }>()
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section>
    <SectionTitle :title="title" :sub="sub" :icon="icon">
      <template #end>
        <div class="flex items-center gap-1.5">
          <NuxtLink v-if="to" :to="to" class="btn btn-line h-9 px-3 text-xs">مشاهده همه</NuxtLink>
          <button class="icon-btn hidden size-9 border border-line md:grid" aria-label="قبلی" @click="rail?.scroll(-1)"><ChevronRight class="size-4" /></button>
          <button class="icon-btn hidden size-9 border border-line md:grid" aria-label="بعدی" @click="rail?.scroll(1)"><ChevronLeft class="size-4" /></button>
        </div>
      </template>
    </SectionTitle>
    <HScroll ref="rail" class="-mx-1.5">
      <div v-for="p in products" :key="p.id" class="w-[48%] shrink-0 snap-start p-1.5 sm:w-[33.3%] md:w-[25%] xl:w-[20%]"><ProductCard :product="p" /></div>
    </HScroll>
  </section>
</template>
