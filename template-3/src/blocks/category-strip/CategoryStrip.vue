<script setup lang="ts">
import { SmartLink, useCatalog } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import type { CategoryStripProps } from '.'

const props = defineProps<CategoryStripProps>()
const catalog = useCatalog()
const route = useRoute()

const items = computed(() => catalog.value.categories.slice(0, Math.max(1, props.limit)))
/* the red bar sits under the hovered category, else the page's category, else the first (as designed) */
const hovered = ref(-1)
const routeIndex = computed(() => items.value.findIndex((c) => c.slug === route.params.category))
const activeIndex = computed(() => (hovered.value >= 0 ? hovered.value : Math.max(0, routeIndex.value)))

const list = ref<HTMLElement | null>(null)
const bar = ref({ left: 0, width: 0, ready: false })
function measure() {
  const el = list.value?.children[activeIndex.value] as HTMLElement | undefined
  if (!el) return
  bar.value = { left: el.offsetLeft + el.offsetWidth / 2, width: el.offsetWidth, ready: true }
}
onMounted(() => {
  nextTick(measure)
  window.addEventListener('resize', measure, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('resize', measure))
watch([activeIndex, items], () => nextTick(measure))
</script>

<template>
  <section class="page-container">
    <nav class="relative flex items-center rounded-[22px] border-[1.5px] border-line-strong bg-surface md:rounded-[30px]" aria-label="نوار دسته‌بندی‌ها">
      <ul ref="list" class="scrollbar-none relative flex min-w-0 flex-1 items-stretch overflow-x-auto py-4 md:py-7 lg:overflow-visible" @mouseleave="hovered = -1">
        <li
          v-for="(c, i) in items"
          :key="c.id"
          class="relative w-[30%] shrink-0 sm:w-[22%] lg:w-auto lg:flex-1"
          :class="i > 0 && 'before:absolute before:inset-y-3 before:start-0 before:w-px before:bg-line-strong'"
          @mouseenter="hovered = i"
        >
          <RouterLink
            :to="`/shop/${c.slug}`"
            class="group flex h-full flex-col items-center justify-center gap-2.5 px-2 text-center md:gap-3"
            @focus="hovered = i"
            @blur="hovered = -1"
          >
            <AppIcon :name="(c.icon ?? 'grid') as IconName" :size="56" class="size-11 text-ink transition-colors group-hover:text-primary md:size-14" />
            <span class="text-[12px] leading-[1.5] whitespace-nowrap md:text-[14px]" :class="i === activeIndex ? 'text-ink' : 'text-ink/85'">{{ c.title }}</span>
          </RouterLink>
        </li>
        <span
          v-if="bar.ready"
          class="pointer-events-none absolute -bottom-[3px] hidden h-1.5 w-[60px] -translate-x-1/2 rounded-full bg-primary transition-[left] duration-300 ease-out lg:block"
          :style="{ left: `${bar.left}px` }"
          aria-hidden="true"
        />
      </ul>
      <div v-if="viewAll.label" class="hidden shrink-0 ps-4 pe-6 sm:block xl:ps-12 xl:pe-[42px]">
        <SmartLink :to="viewAll.href" class="flex h-12 items-center gap-2.5 rounded-full bg-smoke px-6 text-[13px] font-medium whitespace-nowrap text-ink transition hover:bg-primary hover:text-on-primary">
          {{ viewAll.label }} <AppIcon name="arrow-left" :size="20" />
        </SmartLink>
      </div>
    </nav>
    <SmartLink v-if="viewAll.label" :to="viewAll.href" class="mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-smoke text-[13px] font-medium sm:hidden">
      {{ viewAll.label }} <AppIcon name="arrow-left" :size="18" />
    </SmartLink>
  </section>
</template>
