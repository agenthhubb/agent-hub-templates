<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed } from 'vue'
import GlobeRoute from '@/components/art/GlobeRoute.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import { groupBy } from '@/composables/groupBy'
import type { SiteFooterProps } from '.'

const props = defineProps<SiteFooterProps>()
const columns = computed(() => groupBy(props.links))
const names: Record<string, string> = { instagram: 'اینستاگرام', telegram: 'تلگرام', linkedin: 'لینکدین', x: 'ایکس', youtube: 'یوتیوب' }
</script>

<template>
  <footer class="px-3 pt-6 pb-3 md:px-6 md:pb-6">
    <div class="overflow-hidden rounded-panel bg-mist px-5 py-8 md:px-10 md:py-10">
      <div class="grid gap-x-10 gap-y-9 lg:grid-cols-[19rem_1fr]">
        <div>
          <div class="flex items-center gap-3"><BrandMark :src="logo" class="h-11 w-auto text-ink" /><p class="text-lg leading-7 font-extrabold">{{ title }}</p></div>
          <p class="mt-4 text-sm leading-7 text-ink-muted">{{ about }}</p>
          <SmartLink :to="sealHref" class="mt-5 inline-flex items-center gap-3 rounded-card border border-line bg-surface py-2.5 ps-3 pe-4 text-sm font-bold transition-colors hover:border-primary"><AppIcon name="badge" :size="28" class="text-gold-ink" />{{ sealLabel }}<AppIcon name="arrow-left" :size="17" /></SmartLink>
        </div>
        <div class="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          <nav v-for="(c, i) in columns" :key="c.title" :class="i === 0 && 'col-span-2'" :aria-label="c.title">
            <p class="mb-3 font-extrabold">{{ c.title }}</p>
            <ul :class="i === 0 && 'grid grid-cols-2 gap-x-4'"><li v-for="l in c.items" :key="l.title"><SmartLink :to="l.href" class="group flex min-h-10 items-center gap-2 text-sm transition-colors hover:text-gold-ink"><CountryFlag v-if="l.flag" :code="l.flag" :size="22" /><AppIcon v-else name="chevron-left" :size="14" class="text-gold-ink transition-transform group-hover:-translate-x-0.5" />{{ l.title }}</SmartLink></li></ul>
          </nav>
        </div>
      </div>
      <div class="mt-8 flex items-end justify-between gap-6 border-t border-line pt-6">
        <div>
          <p class="mb-3 text-sm font-bold">{{ brand }} را دنبال کنید</p>
          <ul class="flex gap-2"><li v-for="s in socials" :key="s.network"><SmartLink :to="s.href" class="grid size-11 place-items-center rounded-btn border border-line bg-surface transition-colors hover:border-primary hover:text-gold-ink" :aria-label="names[s.network] ?? s.network"><SocialIcon :name="s.network" class="size-6" /></SmartLink></li></ul>
        </div>
        <GlobeRoute class="-mb-16 w-[23rem] text-ink opacity-25 max-md:hidden" />
      </div>
    </div>
    <div class="flex flex-col-reverse items-center justify-between gap-3 px-4 pt-4 text-sm text-ink-muted md:flex-row"><p>{{ copyright }}</p><ul class="flex gap-5"><li v-for="l in legal" :key="l.label"><SmartLink :to="l.href" class="inline-flex min-h-10 items-center hover:text-gold-ink">{{ l.label }}</SmartLink></li></ul></div>
  </footer>
</template>
