<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, ArrowLeft } from 'lucide-vue-next'
import { HScroll, type Product } from '@templates/storefront'
import ZCard from '@/components/ZCard.vue'
import ZTitle from '@/components/ZTitle.vue'

defineProps<{ products: Product[]; title: string; eyebrow?: string; index?: string; to?: string }>()
const rail = ref<{ scroll: (d: 1 | -1) => void } | null>(null)
</script>

<template>
  <section>
    <ZTitle :title="title" :eyebrow="eyebrow" :index="index" :to="to">
      <template #end>
        <div class="flex gap-2">
          <button class="z-icon border-[1.5px] border-line" aria-label="قبلی" @click="rail?.scroll(-1)"><ArrowRight class="size-4" /></button>
          <button class="z-icon border-[1.5px] border-line" aria-label="بعدی" @click="rail?.scroll(1)"><ArrowLeft class="size-4" /></button>
        </div>
      </template>
    </ZTitle>
    <HScroll ref="rail" class="-mx-1.5">
      <div v-for="p in products" :key="p.id" class="w-[62%] shrink-0 snap-start px-1.5 sm:w-[38%] md:w-[28%] lg:w-[20%]">
        <ZCard :product="p" />
      </div>
    </HScroll>
  </section>
</template>
