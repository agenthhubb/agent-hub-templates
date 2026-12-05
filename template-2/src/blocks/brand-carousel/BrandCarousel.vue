<script setup lang="ts">
import { RichText, useCarousel, useCatalog } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { BrandCarouselProps } from '.'

const props = defineProps<BrandCarouselProps>()
const catalog = useCatalog()
const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)

const brands = computed(() => {
  const ids = props.brandIds.split(',').map((s) => s.trim()).filter(Boolean)
  return ids.length ? ids.map((id) => catalog.value.brands.find((b) => b.id === id)).filter((b) => !!b) : catalog.value.brands
})
</script>

<template>
  <section class="page-container">
    <h2 class="flex items-center gap-3 text-[17px] font-black md:text-[19px]" :style="{ '--emphasis': emphasis || 'var(--color-primary-deep)' }">
      <AppIcon name="bag" :size="22" />
      <RichText :text="title" />
    </h2>
    <div class="relative mt-6 flex items-center gap-2 md:mt-8 md:gap-4">
      <button type="button" class="grid size-9 shrink-0 place-items-center rounded-full transition hover:bg-mist disabled:opacity-25" :disabled="!canPrev" aria-label="برندهای قبلی" @click="prev">
        <AppIcon name="chevron-right" :size="20" />
      </button>
      <ul ref="track" class="scrollbar-none flex min-w-0 flex-1 snap-x snap-mandatory items-center gap-4 overflow-x-auto py-2 md:gap-8">
        <li v-for="b in brands" :key="b!.id" class="w-[calc((100%-2rem)/3)] shrink-0 snap-start sm:w-[calc((100%-6rem)/4)] lg:w-[calc((100%-14rem)/8)]">
          <RouterLink :to="{ path: '/shop', query: { brand: b!.slug ?? b!.id } }" class="group grid h-16 place-items-center rounded-card px-2 transition hover:bg-mist md:h-20" :aria-label="`محصولات ${b!.name}`">
            <img v-if="b!.logo" :src="b!.logo" :alt="b!.name" loading="lazy" class="max-h-9 w-full object-contain opacity-90 transition group-hover:scale-105 group-hover:opacity-100 md:max-h-10" />
            <span v-else class="text-[15px] font-black">{{ b!.name }}</span>
          </RouterLink>
        </li>
      </ul>
      <button type="button" class="grid size-9 shrink-0 place-items-center rounded-full transition hover:bg-mist disabled:opacity-25" :disabled="!canNext" aria-label="برندهای بعدی" @click="next">
        <AppIcon name="chevron-left" :size="20" />
      </button>
    </div>
  </section>
</template>
