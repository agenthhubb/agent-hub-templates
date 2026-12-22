<script setup lang="ts">
import { SmartLink, useElementSize, useSite } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import { notchedPath } from '@/composables/notch'
import type { SiteFooterProps } from '.'

defineProps<SiteFooterProps>()
const { theme } = useSite()
const panel = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(panel)
const outline = computed(() => {
  const w = width.value
  const dip = w < 640 ? { radius: 96, depth: 26 } : { radius: 140, depth: 32 }
  return notchedPath(w, height.value, 32 * (theme.value.radius ?? 1), { edge: 'top-dip', at: w / 2, ...dip })
})
const tel = (v: string) => `tel:${v.replace(/[^\d۰-۹+]/g, '')}`
function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  document.querySelector<HTMLElement>('header a, header button')?.focus({ preventScroll: true })
}
</script>

<template>
  <footer class="page-container pt-6 pb-4 md:pb-6">
    <div ref="panel" class="relative isolate px-5 pt-14 sm:px-8 md:pt-16 xl:px-11">
      <svg v-if="outline" class="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden="true"><path :d="outline" class="fill-mist" /></svg>
      <button
        type="button"
        class="absolute top-0 left-1/2 grid size-11 -translate-x-1/2 -translate-y-[34%] place-items-center rounded-full bg-primary text-on-primary shadow-glow transition hover:-translate-y-[44%] hover:bg-primary-deep md:size-[46px]"
        :aria-label="backToTop"
        @click="toTop"
      >
        <AppIcon name="arrow-up" :size="19" />
      </button>

      <div class="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 pb-9 md:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-x-10 xl:gap-x-14">
        <!-- about and contact -->
        <div>
          <SmartLink to="/" :aria-label="brand" class="inline-block"><SiteLogo :src="logo" :name="brand" :latin="brandLatin" /></SmartLink>
          <p class="mt-5 text-justify text-[13px] leading-[2.1] text-ink/80">{{ about }}</p>
          <ul class="mt-5 space-y-3.5 text-[13px] text-ink/85">
            <li class="flex items-start gap-2.5"><AppIcon name="map-pin" :size="18" class="mt-0.5 text-primary" />{{ address }}</li>
            <li>
              <a :href="tel(phone)" class="flex items-center gap-2.5 transition hover:text-primary"><AppIcon name="phone" :size="18" class="text-primary" /><b class="text-[15px] font-black tracking-wide text-heading">{{ phone }}</b></a>
            </li>
            <li>
              <a :href="`mailto:${email}`" class="flex items-center gap-2.5 transition hover:text-primary"><AppIcon name="mail" :size="18" class="text-primary" /><span dir="ltr" class="latin-digits break-all">{{ email }}</span></a>
            </li>
          </ul>
        </div>

        <!-- link columns -->
        <nav v-for="col in columns" :key="col.title" :aria-label="col.title">
          <h2 class="flex items-center gap-2 text-[15px] font-black text-heading md:text-[16px]"><span class="size-2 rounded-full bg-primary" aria-hidden="true" />{{ col.title }}</h2>
          <ul class="mt-5 space-y-3.5">
            <li v-for="l in col.links" :key="l.label">
              <SmartLink :to="l.href" class="text-[13px] text-ink/80 transition hover:text-primary">{{ l.label }}</SmartLink>
            </li>
          </ul>
        </nav>

        <!-- trust seals and socials -->
        <div class="md:col-span-2 lg:col-span-1">
          <ul class="flex gap-3">
            <li v-for="t in trust" :key="t.label" class="w-[5.5rem] md:w-[6rem]">
              <SmartLink :to="t.href" class="block aspect-square rounded-tile bg-surface p-2.5 transition hover:shadow-soft" :aria-label="t.label"><img :src="t.image" :alt="t.label" class="size-full object-contain" loading="lazy" /></SmartLink>
            </li>
          </ul>
          <h2 class="mt-8 flex items-center gap-2 text-[15px] font-black text-heading md:text-[16px]"><span class="size-2 rounded-full bg-primary" aria-hidden="true" />{{ socialsTitle }}</h2>
          <ul class="mt-4 flex gap-2.5">
            <li v-for="s in socials" :key="s.label">
              <a :href="s.href" target="_blank" rel="noopener" class="grid size-10 place-items-center rounded-full bg-surface text-primary transition hover:bg-primary hover:text-on-primary md:size-11" :aria-label="s.label"><AppIcon :name="s.icon" :size="18" /></a>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col gap-2 border-t border-line-strong/70 py-4 text-[11.5px] text-ink/75 md:flex-row md:items-center md:justify-between md:py-5 md:text-[12px]">
        <p>{{ copyright }}</p>
        <p>{{ credit }}</p>
      </div>
    </div>
  </footer>
</template>
