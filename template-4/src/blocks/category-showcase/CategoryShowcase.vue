<script setup lang="ts">
import { queryProducts, SmartLink, useCatalog, useSite } from '@templates/core'
import { computed, ref } from 'vue'
import NotchedPanel from '@/components/ui/NotchedPanel.vue'
import PagerDots from '@/components/ui/PagerDots.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import TrianglePattern from '@/components/ui/TrianglePattern.vue'
import type { Notch } from '@/composables/notch'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { CategoryShowcaseProps } from '.'

const props = defineProps<CategoryShowcaseProps>()
const catalog = useCatalog()
const products = computed(() => queryProducts(catalog.value, props.collection))
const lines = computed(() => props.feature.title.split('\n'))
const { site } = useSite()
const brand = computed(() => site.meta.name)

/* the badge (73px) sits on the card's top-left corner, in a bite 7px wider */
const BADGE = 73
const notch = computed<Notch | null>(() => (props.showBadge ? { edge: 'corner', at: 22, at2: 24, radius: BADGE / 2 + 7, fillet: 12 } : null))

const track = ref<HTMLElement | null>(null)
const { pages, page, go } = usePagedCarousel(track)
</script>

<template>
  <section class="page-container">
    <SectionHeader :title="title" :view-more="viewMore" />

    <div class="mt-7 grid grid-cols-[minmax(0,1fr)] gap-6 md:mt-10 md:grid-cols-[minmax(0,250fr)_minmax(0,920fr)] md:gap-[5%] xl:mt-[46px] xl:gap-[7%]">
      <SmartLink :to="feature.href" class="group block max-md:mx-auto max-md:w-full max-md:max-w-[420px]" :aria-label="lines.join(' ')">
        <NotchedPanel :notch="notch" :radius="24" :fill="feature.background || 'var(--color-accent-panel)'" class="h-full max-md:aspect-[1.25/1] md:min-h-[400px]">
          <span class="absolute inset-0 overflow-hidden rounded-[24px]" aria-hidden="true">
            <TrianglePattern class="absolute start-[6%] top-[36%] h-[22%] w-[88%] text-white/35" :gap="18" />
          </span>
          <span
            v-if="showBadge"
            class="absolute top-[24px] left-[22px] grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-pale shadow-soft"
            :style="{ width: `${BADGE}px`, height: `${BADGE}px` }"
            aria-hidden="true"
          >
            <SiteLogo :name="brand" size="sm" class="scale-[0.72]" />
          </span>
          <span class="absolute start-[9%] top-[17%] max-md:top-[14%]">
            <span class="relative block ps-3 text-white">
              <span class="absolute inset-y-1 start-0 w-[5px] rounded-full bg-white" aria-hidden="true" />
              <span v-for="(l, i) in lines" :key="i" class="block text-[19px] leading-[1.45] font-black xl:text-[21px]">{{ l }}</span>
            </span>
          </span>
          <img
            :src="feature.image"
            alt=""
            loading="lazy"
            class="feature-art pointer-events-none absolute bottom-[1%] left-[-9%] w-[112%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 max-md:left-[4%] max-md:w-[50%]"
          />
        </NotchedPanel>
      </SmartLink>

      <div class="min-w-0">
        <ul
          ref="track"
          class="scrollbar-none -mx-2 scroll-px-2 grid h-full snap-x snap-mandatory auto-cols-[calc((100%-0.75rem)/1.6)] grid-flow-col gap-3 overflow-x-auto scroll-smooth px-2 py-3 min-[480px]:auto-cols-[calc((100%-1rem)/2)] min-[480px]:gap-4 md:-my-3 md:auto-cols-[calc((100%-1.25rem)/2)] md:gap-5 lg:auto-cols-[calc((100%-4.125rem)/3)] lg:gap-[33px]"
        >
          <li v-for="p in products" :key="p.id" class="snap-start"><ProductCard :product="p" elevated /></li>
        </ul>
        <PagerDots class="mt-4 md:mt-6" :count="pages" :current="page" tone="primary" @go="go" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.feature-art {
  filter: drop-shadow(0 16px 18px rgb(0 0 0 / 0.2));
}
</style>
