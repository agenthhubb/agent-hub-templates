<script setup lang="ts">
import { roundedPath, SmartLink, useElementSize } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import type { SiteFooterProps } from '.'

defineProps<SiteFooterProps>()

const socialIcon = (icon: string) => icon as IconName
const tel = (v: string) => `tel:${v.replace(/[^\d۰-۹+]/g, '')}`

/* the orange tab: rounded top, sides that slant inwards near the bottom */
const tab = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(tab)
const tabPath = computed(() => {
  const W = width.value
  const H = height.value
  if (!W || !H) return ''
  const slant = Math.min(22, W * 0.06)
  return roundedPath([
    [0, 0, 22],
    [W, 0, 22],
    [W, H * 0.5, 10],
    [W - slant, H, 16],
    [slant, H, 16],
    [0, H * 0.5, 10],
  ])
})
</script>

<template>
  <footer class="page-container pt-14 pb-5 md:pt-[72px] md:pb-8">
    <div class="relative rounded-hero bg-primary px-4 pt-20 pb-4 text-on-primary sm:px-6 md:px-8 md:pt-[86px] md:pb-[42px] xl:px-[55px]">
      <!-- orange tab hanging over the top edge -->
      <div ref="tab" class="absolute inset-x-4 -top-6 isolate flex h-[78px] items-center justify-between gap-4 px-6 text-on-accent sm:inset-x-auto sm:start-8 sm:w-[min(418px,calc(100%-4rem))] md:h-[96px] md:px-11 xl:start-[57px]">
        <svg class="tab-shape absolute inset-0 -z-10 size-full overflow-visible" aria-hidden="true"><path :d="tabPath" class="fill-accent" /></svg>
        <span class="text-[14px] font-black md:text-[16px]">{{ socialsLabel }}</span>
        <ul class="flex items-center gap-3 md:gap-5">
          <li v-for="s in socials" :key="s.icon">
            <a :href="s.href" target="_blank" rel="noopener noreferrer" class="grid size-10 place-items-center rounded-full transition hover:bg-white/15" :aria-label="s.label">
              <AppIcon :name="socialIcon(s.icon)" :size="28" />
            </a>
          </li>
        </ul>
      </div>

      <div class="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:gap-x-8">
        <nav v-for="col in columns" :key="col.title" :aria-label="col.title">
          <h2 class="text-[14.5px] font-black md:text-[16px]">{{ col.title }}</h2>
          <ul class="mt-4 space-y-3 md:mt-6 md:space-y-[18px]">
            <li v-for="l in col.links" :key="l.label">
              <SmartLink :to="l.href" class="group flex items-center gap-2.5 text-[13px] text-white/90 transition hover:text-white md:text-[14.5px]">
                <span class="size-[7px] shrink-0 rounded-full bg-accent transition-transform group-hover:scale-125" aria-hidden="true" />
                {{ l.label }}
              </SmartLink>
            </li>
          </ul>
        </nav>
        <ul v-if="trust.length" class="col-span-full flex w-fit gap-3 justify-self-center rounded-[22px] bg-white/30 p-3 sm:col-span-1 sm:justify-self-start lg:flex-col lg:self-start lg:justify-self-end lg:p-[18px]" aria-label="نمادهای اعتماد">
          <li v-for="t in trust" :key="t.label">
            <SmartLink :to="t.href" class="grid size-[72px] place-items-center rounded-[14px] bg-white p-2 transition hover:scale-105 md:size-[82px]" :aria-label="t.label">
              <img :src="t.image" :alt="t.label" class="size-full object-contain" loading="lazy" />
            </SmartLink>
          </li>
        </ul>
      </div>

      <!-- white card: logo, about, contact -->
      <div class="mt-9 rounded-card bg-surface px-5 pt-6 pb-5 text-ink md:mt-12 md:px-12 md:pt-7 md:pb-6 xl:px-[78px]">
        <div class="flex justify-center"><SiteLogo :src="logo" :name="brand" /></div>
        <p class="mx-auto mt-4 max-w-[760px] text-center text-[12.5px] leading-[2] text-ink/75 md:text-[13.5px]">{{ about }}</p>
        <div class="mt-5 flex flex-col gap-4 border-t border-line pt-5 md:mt-7 md:flex-row md:items-center md:justify-between md:gap-8 md:pt-6">
          <p v-if="address" class="flex max-w-[330px] items-center gap-2.5 text-[12.5px] leading-[1.9] text-ink/80 md:text-[13.5px]">
            <AppIcon name="map-pin" :size="22" class="shrink-0 text-accent" />
            {{ address }}
          </p>
          <p v-if="phones.length" class="flex items-center gap-2.5 text-[13px] text-ink/80 md:text-[14px]">
            <AppIcon name="phone-solid" :size="20" class="shrink-0 text-accent" />
            <span class="flex flex-wrap gap-x-4">
              <a v-for="p in phones" :key="p.value" :href="tel(p.value)" class="tracking-wide hover:text-heading">{{ p.value }}</a>
            </span>
          </p>
          <p v-if="email" class="flex items-center gap-2.5 text-[13px] text-ink/80 md:text-[14px]">
            <AppIcon name="mail-solid" :size="20" class="shrink-0 text-accent" />
            <a :href="`mailto:${email}`" dir="ltr" class="latin-digits hover:text-heading">{{ email }}</a>
          </p>
        </div>
      </div>
      <p v-if="copyright" class="mt-4 text-center text-[12px] text-white/70">{{ copyright }}</p>
    </div>
  </footer>
</template>

<style scoped>
.tab-shape {
  filter: drop-shadow(0 10px 14px color-mix(in srgb, var(--theme-accent) 35%, transparent));
}
</style>
