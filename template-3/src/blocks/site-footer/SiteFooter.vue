<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { IconName } from '@/components/ui/icons'
import type { SiteFooterProps } from '.'

defineProps<SiteFooterProps>()

const socialIcon = (icon: string) => (icon === 'telegram' ? 'telegram-solid' : icon) as IconName
const tel = (v: string) => `tel:${v.replace(/[^\d۰-۹+]/g, '')}`
function toTop() {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  document.querySelector<HTMLElement>('#main, main, [role="main"]')?.focus?.({ preventScroll: true })
}
</script>

<template>
  <footer class="page-container pt-10 pb-5 md:pt-14 md:pb-6">
    <!-- grey strip: support phones, socials, back-to-top in its notch -->
    <div class="relative flex flex-col items-center gap-4 rounded-t-hero bg-mist px-5 pt-9 pb-5 md:h-[75px] md:flex-row md:justify-between md:gap-6 md:px-6 md:py-0 xl:px-[26px]">
      <button
        type="button"
        class="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-primary text-on-primary shadow-red ring-[10px] ring-canvas transition hover:bg-primary-deep"
        aria-label="بازگشت به بالای صفحه"
        @click="toTop"
      >
        <AppIcon name="arrow-up" :size="24" />
      </button>
      <p class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[12px] text-ink/80 md:justify-start md:text-[13px]">
        <span>{{ supportLabel }}</span>
        <template v-for="(p, i) in phones" :key="i">
          <span class="hidden h-4 w-px bg-line-strong sm:block" :class="i === 0 && '!hidden'" aria-hidden="true" />
          <a :href="tel(p.value)" class="hover:text-primary" dir="ltr">{{ p.value }}</a>
        </template>
        <span class="hidden h-4 w-px bg-line-strong sm:block" aria-hidden="true" />
        <span class="w-full sm:w-auto">{{ hours }}</span>
      </p>
      <ul class="flex items-center gap-5 md:ms-auto md:gap-7 md:pe-8 xl:pe-[50px]">
        <li v-for="s in socials" :key="s.icon">
          <SmartLink :to="s.href" class="grid size-8 place-items-center text-primary transition hover:scale-110" :aria-label="s.label"><AppIcon :name="socialIcon(s.icon)" :size="30" /></SmartLink>
        </li>
      </ul>
    </div>

    <!-- red panel -->
    <div class="rounded-b-hero bg-primary px-5 pt-9 pb-8 text-on-primary md:px-10 md:pt-12 xl:px-[80px] xl:pt-[76px] xl:pb-11">
      <div class="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-[1fr_1.35fr_1fr_auto] xl:gap-x-16">
        <nav v-for="col in columns" :key="col.title" :aria-label="col.title">
          <p class="text-[16px] font-black md:text-[18px]">{{ col.title }}</p>
          <ul class="mt-5 grid gap-x-10 gap-y-3.5 md:mt-6 md:gap-y-[22px]" :class="col.links.length > 5 && 'grid-cols-2'">
            <li v-for="l in col.links" :key="l.label">
              <SmartLink :to="l.href" class="group flex items-center gap-2.5 text-[13px] whitespace-nowrap md:text-[15px]">
                <span class="size-1.5 shrink-0 rounded-[2px] bg-on-primary transition group-hover:scale-150" aria-hidden="true" />
                <span class="group-hover:underline group-hover:underline-offset-4">{{ l.label }}</span>
              </SmartLink>
            </li>
          </ul>
        </nav>
        <ul v-if="trust.length" class="flex gap-4 sm:col-span-2 lg:col-span-1 lg:flex-col lg:gap-5">
          <li v-for="t in trust" :key="t.label">
            <SmartLink :to="t.href" class="grid size-24 place-items-center rounded-[22px] bg-surface p-3 transition hover:scale-[1.03] md:size-28" :aria-label="t.label">
              <img :src="t.image" :alt="t.label" class="size-full object-contain" loading="lazy" />
            </SmartLink>
          </li>
        </ul>
      </div>

      <div class="mt-9 flex flex-col gap-5 border-t border-on-primary/20 pt-8 md:mt-11 md:flex-row md:items-center md:gap-8 xl:pt-[46px]">
        <SmartLink to="/" class="grid h-14 w-36 shrink-0 place-items-center rounded-[22px] bg-on-primary/30 px-4 text-[18px] font-black md:h-[70px] md:w-[162px] md:text-[20px]" :aria-label="brand">
          <img v-if="logo" :src="logo" :alt="brand" class="max-h-10 w-auto" />
          <span v-else>{{ brand }}</span>
        </SmartLink>
        <p class="text-[12.5px] leading-[2.2] text-on-primary/95 md:text-[14px] md:leading-[2.15]">{{ about }}</p>
      </div>
      <p v-if="copyright" class="mt-6 text-center text-[12px] text-on-primary/75">{{ copyright }}</p>
    </div>
  </footer>
</template>
