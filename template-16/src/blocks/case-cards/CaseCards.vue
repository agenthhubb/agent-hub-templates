<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import VisaCard from '@/components/art/VisaCard.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { findCountry } from '@/content/countries'
import type { CaseCardsProps } from '.'

const props = defineProps<CaseCardsProps>()
const shown = ref(props.limit)
watch(() => props.limit, (n) => (shown.value = n))
const open = ref(-1)
const list = ref<HTMLElement | null>(null)
const pairs = (text: string) => (text ?? '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const at = l.indexOf(':'); return at < 0 ? { k: '', v: l } : { k: l.slice(0, at).trim(), v: l.slice(at + 1).trim() } })
const cards = computed(() => props.items.slice(0, shown.value).map((c) => ({ ...c, flag: findCountry(c.country)?.flag ?? '', sides: [{ title: 'شروع پرونده', rows: pairs(c.before) }, { title: 'نتیجه', rows: pairs(c.after) }] })))

function close(focus = false) {
  const i = open.value
  open.value = -1
  if (focus) nextTick(() => list.value?.querySelectorAll<HTMLElement>('.toggle')[i]?.focus())
}
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open.value >= 0) close(true) }
const onOutside = (e: PointerEvent) => { if (open.value >= 0 && !(e.target as Element).closest?.('.case.is-open')) close() }
onMounted(() => { window.addEventListener('keydown', onKey); window.addEventListener('pointerdown', onOutside) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onOutside) })
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" :text="text" />
    <!-- each slot keeps its closed height, so an open card covers what is below it instead of pushing the page -->
    <ul ref="list" class="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="(c, i) in cards" :key="i" class="relative h-[17.5rem]" :class="open === i && 'z-10'">
        <article class="case absolute inset-x-0 top-0 rounded-card border bg-surface p-3 transition-[border-color,box-shadow]" :class="open === i ? 'is-open border-primary shadow-float' : 'border-transparent shadow-card'">
          <div class="grid h-44 grid-cols-1 overflow-hidden rounded-btn bg-mist"><img v-if="c.image" :src="c.image" :alt="c.title" class="size-full object-cover" loading="lazy" /><VisaCard v-else :tone="c.tone" class="mx-auto" /></div>
          <h3 class="mt-3 flex items-center gap-2 px-1 font-bold"><CountryFlag :code="c.flag" :size="24" /><span class="truncate">{{ c.title }}</span></h3>
          <div class="fold" :data-open="open === i">
            <div :id="`case-${i}`" :inert="open !== i">
              <p class="mt-2 px-1 text-sm text-ink-muted">{{ c.name }}</p>
              <div v-for="s in c.sides" :key="s.title" class="mt-3"><p class="px-1 text-xs font-bold text-gold-ink">{{ s.title }}</p><dl class="mt-1.5 divide-y divide-line-soft rounded-btn bg-mist px-3 text-sm"><div v-for="r in s.rows" :key="r.k + r.v" class="flex justify-between gap-3 py-2"><dt class="text-ink-muted">{{ r.k }}</dt><dd class="font-bold">{{ r.v }}</dd></div></dl></div>
              <SmartLink v-if="ctaLabel" :to="ctaHref" class="mt-3 flex h-11 items-center justify-center rounded-btn bg-primary text-sm font-bold text-on-primary hover:brightness-95">{{ ctaLabel }}</SmartLink>
            </div>
          </div>
          <button type="button" class="toggle mt-1 flex h-10 w-full items-center justify-center gap-1.5 text-sm font-bold text-gold-ink" :aria-expanded="open === i" :aria-controls="`case-${i}`" @click="open = open === i ? -1 : i">{{ open === i ? 'بستن' : 'جزئیات پرونده' }}<AppIcon name="chevron-down" :size="17" class="transition-transform" :class="open === i && 'rotate-180'" /></button>
        </article>
      </li>
    </ul>
    <div v-if="(stepLabel && shown < items.length) || moreLabel" class="mt-7 text-center">
      <BtnLink v-if="stepLabel && shown < items.length" :label="stepLabel" tone="line" icon="plus" @click="shown += 6" /><BtnLink v-else-if="moreLabel" :to="moreHref" :label="moreLabel" tone="line" />
    </div>
  </section>
</template>
