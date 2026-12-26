<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { groupBy } from '@/composables/groupBy'
import type { SiteHeaderProps } from '..'
import MenuRow from './MenuRow.vue'
import PreviewArt from './PreviewArt.vue'
import ProductDemo from './ProductDemo.vue'

const props = defineProps<{ menu: string; p: SiteHeaderProps }>()
const productGroups = computed(() => groupBy(props.p.productItems))
const resourceGroups = computed(() => groupBy(props.p.resourceItems))
const hoveredProduct = ref<number | null>(null)
const industry = ref(0)
const shown = computed(() => props.p.industries[industry.value] ?? props.p.industries[0])
</script>

<template>
  <!-- product: two columns and a playing demo -->
  <div v-if="menu === 'product'" class="w-[1004px] p-4">
    <div class="grid grid-cols-[1fr_1fr_300px] gap-4">
      <div v-for="g in productGroups" :key="g.title" @mouseleave="hoveredProduct = null">
        <p class="px-2 pb-2 text-xs font-bold text-ink-muted">{{ g.title }}</p>
        <MenuRow v-for="item in g.items" :key="item.title" :icon="item.icon" :title="item.title" :text="item.text" :href="item.href" class="mb-2" @mouseenter="hoveredProduct = p.productItems.indexOf(item)" @focusin="hoveredProduct = p.productItems.indexOf(item)" />
      </div>
      <ProductDemo :items="p.productItems" :hovered="hoveredProduct" class="mt-6" />
    </div>
    <SmartLink :to="p.productAllHref" class="mt-2 flex items-center gap-2 border-t border-line px-2 pt-4 pb-1 text-[13.5px] font-bold text-primary">{{ p.productAllLabel }}<AppIcon name="arrow-left" :size="16" /></SmartLink>
  </div>

  <!-- solutions: industries and a card that follows the pointer -->
  <div v-else-if="menu === 'solutions'" class="grid w-[950px] grid-cols-2 gap-8 p-6">
    <div>
      <p class="px-2 text-xs font-bold text-ink-muted">{{ p.solutionsTitle }}</p>
      <p class="px-2 pt-1 pb-3 text-xs text-ink-muted">{{ p.solutionsNote }}</p>
      <div class="grid grid-cols-2 gap-x-4 gap-y-2.5">
        <MenuRow v-for="(i, k) in p.industries" :key="i.title" :icon="i.icon" :title="i.title" :href="i.href" @mouseenter="industry = k" @focusin="industry = k" />
      </div>
    </div>
    <SmartLink v-if="shown" :to="shown.href" class="group/card flex flex-col overflow-hidden rounded-btn border border-line">
      <div class="h-[190px] overflow-hidden"><Transition name="fade" mode="out-in"><PreviewArt :key="industry" :icon="shown.icon" :image="shown.image" /></Transition></div>
      <div class="p-5">
        <b class="flex items-center justify-between text-base font-extrabold">{{ shown.heading }}<AppIcon name="arrow-left" :size="18" class="text-primary transition-transform group-hover/card:-translate-x-1" /></b>
        <p class="mt-2 text-[13px] leading-6 text-ink-muted">{{ shown.text }}</p>
      </div>
    </SmartLink>
  </div>

  <!-- customers: links, a quote and three stories -->
  <div v-else-if="menu === 'customers'" class="grid w-[1034px] grid-cols-[240px_1fr] gap-6 p-6">
    <div class="flex flex-col border-e border-line pe-5">
      <MenuRow v-for="l in p.customerLinks" :key="l.title" :icon="l.icon" :title="l.title" :text="l.text" :href="l.href" class="mb-2" />
      <figure class="mt-auto border-t border-line pt-4">
        <blockquote class="text-[14px] leading-7 font-medium">{{ p.quote }}</blockquote>
        <figcaption class="mt-2 text-xs leading-5 text-ink-muted">{{ p.quoteAuthor }}</figcaption>
      </figure>
    </div>
    <div class="grid grid-cols-3 gap-3">
      <SmartLink v-for="s in p.stories" :key="s.company" :to="s.href" class="group/card flex flex-col overflow-hidden rounded-btn border border-line transition hover:border-primary/40 hover:shadow-lift">
        <div class="h-[100px] border-b border-line"><PreviewArt :icon="s.icon" :color="s.color" :image="s.image" compact /></div>
        <div class="flex flex-1 flex-col p-4">
          <span class="text-xs text-ink-muted">{{ s.company }}</span>
          <b class="mt-1 text-[14.5px] leading-6 font-extrabold">{{ s.title }}</b>
          <p class="mt-1.5 mb-4 text-xs leading-6 text-ink-muted">{{ s.text }}</p>
          <span class="mt-auto flex items-center gap-2 text-xs font-bold text-primary">خواندن داستان<AppIcon name="arrow-left" :size="15" class="transition-transform group-hover/card:-translate-x-1" /></span>
        </div>
      </SmartLink>
    </div>
  </div>

  <!-- resources: three columns and the picked guides -->
  <div v-else class="w-[970px] p-6">
    <div class="grid grid-cols-3 gap-6">
      <div v-for="g in resourceGroups" :key="g.title">
        <p class="px-2 pb-2 text-xs font-bold text-ink-muted">{{ g.title }}</p>
        <MenuRow v-for="item in g.items" :key="item.title" :icon="item.icon" :title="item.title" :text="item.text" :href="item.href" class="mb-2" />
      </div>
    </div>
    <div v-if="p.guides.length" class="mt-3 grid grid-cols-3 gap-3 rounded-panel border border-line bg-primary-faint p-3">
      <SmartLink v-for="g in p.guides" :key="g.title" :to="g.href" class="group/card flex items-center gap-3 rounded-btn border border-line bg-surface p-2">
        <span class="grid h-16 w-[88px] shrink-0 place-items-center rounded-btn" :style="{ background: `radial-gradient(circle at 50% 20%, ${g.color}, color-mix(in srgb, ${g.color} 30%, #fff))` }"><i class="grid size-7 place-items-center rounded-md bg-white" :style="{ color: g.color }"><AppIcon :name="g.icon" :size="16" /></i></span>
        <b class="text-[13px] leading-6 font-bold">{{ g.title }}</b>
        <AppIcon name="arrow-left" :size="16" class="ms-auto text-primary transition-transform group-hover/card:-translate-x-1" />
      </SmartLink>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.14s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
