<script setup lang="ts">
import { useCarousel, useCatalog } from '@templates/core'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { CategoryStripProps } from '.'

const props = defineProps<CategoryStripProps>()
const catalog = useCatalog()
const route = useRoute()

const items = computed(() => catalog.value.categories.slice(0, Math.max(1, props.limit)))
/* on a category page that category is selected, otherwise the one the editor picked */
const selected = computed(() => (typeof route.params.category === 'string' && route.params.category) || props.highlight)
const icon = (name?: string) => (name ?? 'grid') as IconName

const track = ref<HTMLElement | null>(null)
const { canPrev, canNext, prev, next } = useCarousel(track)
</script>

<template>
  <section class="page-container flex flex-col gap-4 md:gap-5 lg:flex-row lg:items-center lg:gap-9 xl:gap-[46px]">
    <SectionTitle :title="title" eyebrow class="whitespace-nowrap" />

    <nav class="relative flex min-w-0 flex-1 items-center gap-1 rounded-panel bg-sand-pale px-1 py-4 shadow-soft sm:px-2 md:gap-2 md:py-[26px] xl:px-3 xl:py-[34px]" aria-label="دسته‌بندی‌ها">
      <button
        type="button"
        class="grid size-8 shrink-0 place-items-center rounded-full text-ink/55 transition hover:bg-mist hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent md:size-10"
        :disabled="!canPrev"
        aria-label="دسته‌های قبلی"
        @click="prev"
      >
        <AppIcon name="chevron-right" :size="24" />
      </button>
      <ul ref="track" class="scrollbar-none flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-1 sm:gap-4 xl:gap-[30px]">
        <li v-for="c in items" :key="c.id" class="shrink-0 snap-start">
          <RouterLink
            :to="`/shop/${c.slug}`"
            class="group flex size-[92px] flex-col items-center justify-center gap-2 rounded-tile border transition duration-200 md:size-[104px] xl:size-[115px]"
            :class="c.slug === selected ? 'border-primary bg-primary text-on-primary shadow-glow' : 'border-line-strong bg-surface text-ink hover:border-primary hover:bg-primary hover:text-on-primary hover:shadow-glow'"
            :aria-current="c.slug === route.params.category ? 'page' : undefined"
          >
            <AppIcon :name="icon(c.icon)" :size="46" class="transition-transform duration-200 group-hover:scale-105 md:size-[52px]" />
            <span class="max-w-full truncate px-1 text-[12px] md:text-[13.5px]">{{ c.title }}</span>
          </RouterLink>
        </li>
      </ul>
      <button
        type="button"
        class="grid size-8 shrink-0 place-items-center rounded-full text-ink/55 transition hover:bg-mist hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent md:size-10"
        :disabled="!canNext"
        aria-label="دسته‌های بعدی"
        @click="next"
      >
        <AppIcon name="chevron-left" :size="24" />
      </button>
    </nav>
  </section>
</template>
