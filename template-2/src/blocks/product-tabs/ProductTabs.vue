<script setup lang="ts">
import { useCatalog } from '@templates/core'
import { computed, nextTick, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PageNav from '@/components/ui/PageNav.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { sortProducts } from '@/composables/sortProducts'
import type { ProductTabsProps } from '.'

const props = defineProps<ProductTabsProps>()
const catalog = useCatalog()
const uid = useId()
const active = ref(0)
const page = ref(1)
const tabEls = ref<HTMLButtonElement[]>([])

const tab = computed(() => props.tabs[active.value] ?? props.tabs[0])
const list = computed(() => sortProducts(catalog.value.products.filter((p) => p.categoryId === tab.value?.categoryId), props.sort))
const pages = computed(() => Math.max(1, Math.ceil(list.value.length / props.pageSize)))
const visible = computed(() => list.value.slice((page.value - 1) * props.pageSize, page.value * props.pageSize))
watch(active, () => (page.value = 1))

/** arrow keys move between tabs (RTL: left = next) */
async function onKey(e: KeyboardEvent) {
  const n = props.tabs.length
  let i = active.value
  if (e.key === 'ArrowLeft') i = (i + 1) % n
  else if (e.key === 'ArrowRight') i = (i - 1 + n) % n
  else if (e.key === 'Home') i = 0
  else if (e.key === 'End') i = n - 1
  else return
  e.preventDefault()
  active.value = i
  await nextTick()
  tabEls.value[i]?.focus()
}
</script>

<template>
  <section class="page-container">
    <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10">
      <SectionTitle :title="title" class="shrink-0" />
      <div class="scrollbar-none bleed-x flex gap-2.5 overflow-x-auto pb-1 lg:mx-0 lg:flex-1 lg:justify-end lg:px-0 xl:gap-4" role="tablist" :aria-label="title.replace(/\n/g, ' ')" @keydown="onKey">
        <button
          v-for="(t, i) in tabs"
          :id="`${uid}-tab${i}`"
          :key="t.label"
          :ref="(el) => { if (el) tabEls[i] = el as HTMLButtonElement }"
          type="button"
          role="tab"
          :aria-selected="i === active"
          :aria-controls="`${uid}-panel`"
          :tabindex="i === active ? 0 : -1"
          class="flex h-11 shrink-0 items-center gap-2.5 rounded-control px-5 text-[13px] whitespace-nowrap transition md:h-[52px] md:px-6 xl:min-w-[150px] xl:justify-center xl:px-7"
          :class="i === active ? 'bg-espresso font-bold text-white' : 'bg-mist text-ink hover:bg-mist-strong'"
          @click="active = i"
        >
          <AppIcon :name="t.icon" :size="20" />
          {{ t.label }}
        </button>
      </div>
    </div>

    <div :id="`${uid}-panel`" role="tabpanel" :aria-labelledby="`${uid}-tab${active}`">
      <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0">
        <ul v-if="visible.length" :key="`${active}-${page}`" class="mt-7 grid grid-cols-2 gap-3 sm:gap-5 md:mt-10 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-[30px] xl:gap-y-10">
          <li v-for="p in visible" :key="p.id"><ProductCard :product="p" /></li>
        </ul>
        <p v-else :key="`empty-${active}`" class="mt-10 rounded-panel bg-mist py-14 text-center text-[14px] text-ink-muted">به‌زودی محصولات این دسته اضافه می‌شوند.</p>
      </Transition>
      <PageNav v-model="page" :pages="pages" class="mt-8 md:mt-12" />
    </div>
  </section>
</template>
