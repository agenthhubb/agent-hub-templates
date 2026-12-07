<script setup lang="ts">
import { useCatalog, useProducts } from '@templates/core'
import { computed, nextTick, ref, useId, watch } from 'vue'
import PagerDots from '@/components/ui/PagerDots.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import SquiggleDecor from '@/components/ui/SquiggleDecor.vue'
import { usePagedCarousel } from '@/composables/usePagedCarousel'
import type { ProductPanelProps } from '.'

const props = defineProps<ProductPanelProps>()
const catalog = useCatalog()
const uid = useId()
const collectionProducts = useProducts(() => props.collection)

/* filter chips: «همه» shows the block's collection, the others the newest products of their categories */
const tab = ref(0)
watch(
  () => props.tabs?.length ?? 0,
  (n) => tab.value >= n && (tab.value = 0),
)
const products = computed(() => {
  const chosen = props.tabs?.[tab.value]
  const ids = (chosen?.categories ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (!ids.length) return collectionProducts.value
  return catalog.value.products
    .filter((p) => ids.includes(p.categoryId))
    .sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? ''))
    .slice(0, props.collection.limit ?? 12)
})

const track = ref<HTMLElement | null>(null)
const { pages, page, go, update } = usePagedCarousel(track)
function choose(i: number) {
  tab.value = i
  nextTick(() => {
    track.value?.scrollTo({ left: 0 })
    update()
  })
}

const onPanel = computed(() => props.tone !== 'none')
const headerTone = computed(() => (props.tone === 'dark' ? 'onDark' : 'default'))
const pagerTone = computed(() => (props.tone === 'dark' ? 'onDark' : props.tone === 'sand' ? 'accent' : 'primary'))
</script>

<template>
  <section class="page-container">
    <div
      class="relative isolate overflow-hidden rounded-hero"
      :class="[onPanel ? 'px-4 pt-6 pb-5 sm:px-6 md:pt-10 md:pb-8 xl:px-[26px] xl:pt-[54px] xl:pb-[50px]' : 'px-0 xl:px-[26px]', tone === 'sand' && 'bg-sand', tone === 'dark' && 'bg-forest']"
    >
      <SquiggleDecor v-if="tone === 'dark'" class="absolute -top-8 end-[2%] -z-10 w-[220px] text-white/10 md:w-[280px]" />

      <SectionHeader :title="title" :view-more="viewMore" :tone="headerTone" :class="onPanel && 'xl:px-1'">
        <template v-if="tabs?.length">
          <span class="hidden h-11 w-px md:block" :class="tone === 'dark' ? 'bg-white/20' : 'bg-ink/15'" aria-hidden="true" />
          <div class="scrollbar-none -mx-1 flex max-w-full gap-2.5 overflow-x-auto px-1 py-1 max-md:order-last max-md:w-full md:gap-[15px]" role="tablist" :aria-label="`فیلتر ${title.split('\n')[0]}`">
            <button
              v-for="(t, i) in tabs"
              :id="`${uid}-tab${i}`"
              :key="i"
              type="button"
              role="tab"
              :aria-selected="i === tab"
              :aria-controls="`${uid}-list`"
              class="h-10 shrink-0 rounded-full border px-5 text-[13px] whitespace-nowrap transition md:h-12 md:min-w-[121px] md:text-[14px]"
              :class="
                i === tab
                  ? 'border-accent font-bold text-accent'
                  : tone === 'dark'
                    ? 'border-white/60 text-white/85 hover:border-white hover:text-white'
                    : 'border-ink/45 text-ink/75 hover:border-ink hover:text-ink'
              "
              @click="choose(i)"
            >
              {{ t.label }}
            </button>
          </div>
        </template>
      </SectionHeader>

      <ul
        :id="`${uid}-list`"
        ref="track"
        class="scrollbar-none -mx-2 scroll-px-2 mt-6 grid snap-x snap-mandatory auto-cols-[calc((100%-0.75rem)/1.6)] grid-flow-col gap-3 overflow-x-auto scroll-smooth px-2 py-3 min-[480px]:auto-cols-[calc((100%-1rem)/2)] min-[480px]:gap-4 md:mt-9 md:auto-cols-[calc((100%-2.5rem)/3)] md:gap-5 lg:auto-cols-[calc((100%-6.1875rem)/4)] lg:gap-[33px] xl:mt-[42px]"
        :role="tabs?.length ? 'tabpanel' : undefined"
        :aria-labelledby="tabs?.length ? `${uid}-tab${tab}` : undefined"
      >
        <li v-for="p in products" :key="p.id" class="snap-start"><ProductCard :product="p" :elevated="!onPanel" /></li>
      </ul>

      <PagerDots class="mt-4 md:mt-7" :count="pages" :current="page" :tone="pagerTone" @go="go" />
    </div>
  </section>
</template>
