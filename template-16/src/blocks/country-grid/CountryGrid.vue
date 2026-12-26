<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed } from 'vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { findCountry, paths } from '@/content/countries'
import type { CountryGridProps } from '.'

const props = defineProps<CountryGridProps>()
const cards = computed(() => props.items.flatMap((i) => { const c = findCountry(i.country); return c ? [{ ...c, photo: i.image || c.photo }] : [] }))
/** rows of 2, 3, 2, 2, 3, 2… on a six-column grid */
const span = (i: number) => ([2, 3, 4].includes(i % 7) ? 'lg:col-span-2' : 'lg:col-span-3')
</script>

<template>
  <section class="inner">
    <SectionTitle v-if="title" :title="title" />
    <ul class="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
      <li v-for="(c, i) in cards" :key="c.slug" class="card group relative overflow-hidden rounded-card border border-line-soft lg:h-60 lg:border-0" :class="span(i)">
        <PhotoBox :src="c.photo" class="h-44 lg:h-full" />
        <SmartLink :to="`/countries/${c.slug}`" class="absolute inset-x-0 top-0 flex h-44 items-start gap-2.5 bg-[linear-gradient(rgb(0_0_0/.55),transparent_55%)] p-4 text-lg font-extrabold text-white lg:h-full"><CountryFlag :code="c.flag" :size="30" />{{ c.name }}</SmartLink>
        <div class="strip flex items-center justify-around bg-surface text-xs font-medium lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-accent lg:text-sm lg:text-on-accent">
          <SmartLink v-for="p in paths" :key="p.id" :to="`/countries/${c.slug}/${p.id}`" class="flex h-12 flex-1 items-center justify-center text-center transition-colors not-first:border-s not-first:border-line-soft hover:text-gold-ink lg:not-first:border-white/15 lg:hover:text-primary" :aria-label="`${p.label} در ${c.name}`">{{ p.label }}</SmartLink>
        </div>
      </li>
    </ul>
    <div v-if="moreLabel" class="mt-6 text-center"><BtnLink :to="moreHref" :label="moreLabel" tone="line" /></div>
  </section>
</template>

<style scoped>
.card :deep(img) { transition: transform 0.6s; }
@media (width >= 64rem) and (hover: hover) {
  .strip { transform: translateY(101%); transition: transform 0.25s; }
  .card:hover .strip, .card:focus-within .strip { transform: none; }
  .card:hover :deep(img) { transform: scale(1.05); }
}
</style>
