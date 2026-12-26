<script setup lang="ts">
import { SmartLink, useDocumentTitle } from '@templates/core'
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BreadCrumb from '@/components/ui/BreadCrumb.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import { useCurrentCountry } from '@/composables/useCurrentCountry'
import { paths } from '@/content/countries'
import { buildGuide } from '@/content/guide'
import type { CountryHeroProps } from '.'

const props = defineProps<CountryHeroProps>()
const { country, path } = useCurrentCountry(() => props.country)
const guide = computed(() => country.value && buildGuide(country.value, path.value))
useDocumentTitle(() => guide.value?.title ?? 'کشور پیدا نشد')
</script>

<template>
  <section class="inner">
    <template v-if="country && guide">
      <BreadCrumb :items="[{ label: 'خانه', href: '/' }, { label: 'کشورها', href: '/countries' }, { label: country.name }]" />
      <div class="mt-4 grid items-center gap-x-14 gap-y-9 lg:grid-cols-[1fr_29rem]">
        <div>
          <h1 class="flex items-center gap-4 text-[1.75rem] leading-[1.5] font-black md:text-[2.25rem]"><CountryFlag :code="country.flag" :size="52" />{{ guide.title }}</h1>
          <p class="mt-4 leading-8 text-ink-muted md:text-[1.0625rem] md:leading-9">{{ guide.lead }}</p>
          <dl class="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-line-soft py-5 sm:grid-cols-4"><div v-for="f in guide.facts" :key="f.label" class="flex flex-col-reverse justify-end"><dt class="mt-1 text-xs leading-5 text-ink-muted">{{ f.label }}</dt><dd class="text-[1.375rem] font-black text-gold-ink">{{ f.value }}<small class="ms-1 text-xs font-bold">{{ f.unit }}</small></dd></div></dl>
          <nav class="mt-6 grid grid-cols-3 rounded-btn border border-line p-1" aria-label="مسیرهای مهاجرت"><RouterLink v-for="p in paths" :key="p.id" :to="`/countries/${country.slug}/${p.id}`" replace class="flex h-11 items-center justify-center gap-2 rounded-[calc(var(--radius-btn)-3px)] text-sm transition-colors" :class="path === p.id ? 'bg-accent font-bold text-on-accent' : 'hover:bg-mist'" :aria-current="path === p.id ? 'page' : undefined"><AppIcon :name="p.icon" :size="18" class="max-sm:hidden" />{{ p.label }}</RouterLink></nav>
        </div>
        <div class="relative pb-16">
          <div class="absolute inset-0 bottom-16 rotate-3 rounded-box bg-highlight ring-1 ring-gold-line" aria-hidden="true" />
          <PhotoBox :src="country.photo" :alt="`نمایی از ${country.name}`" eager class="relative aspect-[4/3] -rotate-1 rounded-box shadow-card" />
          <div class="absolute inset-x-5 bottom-0 flex items-center justify-between gap-3 rounded-card bg-surface p-4 shadow-float max-sm:flex-col max-sm:text-center"><div><p class="text-sm font-extrabold">{{ ctaTitle }}</p><p class="mt-1 text-xs text-ink-muted">{{ ctaText }}</p></div><BtnLink :to="ctaHref" :label="ctaLabel" icon="" size="md" class="shrink-0" /></div>
        </div>
      </div>
    </template>
    <div v-else class="py-24 text-center"><h1 class="text-2xl font-black">این صفحه را نداریم</h1><p class="mt-3 text-ink-muted">شاید نشانی را اشتباه نوشته باشید.</p><SmartLink to="/countries" class="mt-6 inline-flex h-12 items-center rounded-btn bg-primary px-6 font-bold text-on-primary">فهرست کشورها</SmartLink></div>
  </section>
</template>
