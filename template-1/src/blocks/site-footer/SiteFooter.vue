<script setup lang="ts">
import { SmartLink } from '@templates/core'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandLogo from '@/components/ui/BrandLogo.vue'
import type { SiteFooterProps } from '.'

defineProps<SiteFooterProps>()
</script>

<template>
  <footer class="bg-tint pt-10 pb-4 md:pt-16 md:pb-6">
    <div class="page-container">
      <div class="relative">
        <ThemeDonut class="absolute -top-8 right-[12%] z-10 w-16 md:-top-10 md:w-20" />
        <div class="relative isolate overflow-hidden rounded-panel bg-primary px-6 pt-10 pb-6 text-on-primary md:px-12 md:pt-14 xl:px-[84px]">
          <SwirlRings class="absolute -bottom-72 -left-40 -z-10 w-[780px] text-white/[0.09]" />
          <SparkleStar :size="22" twinkle class="absolute top-10 left-[40%] text-white" />
          <span class="absolute top-[30%] left-[6%] size-2 rounded-full bg-white/80" />

          <div class="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1.3fr] xl:gap-12">
            <div>
              <BrandLogo :src="logo" :alt="brand" :tone="logoTone" class="h-12" />
              <p class="mt-5 max-w-sm text-[14px] leading-[2]">{{ about }}</p>
              <ul class="mt-6 flex gap-3">
                <li v-for="s in socials" :key="s.icon">
                  <SmartLink :to="s.href" class="grid size-11 place-items-center rounded-chip bg-surface/90 text-ink transition hover:bg-surface" :aria-label="s.label">
                    <AppIcon :name="s.icon" :size="21" />
                  </SmartLink>
                </li>
              </ul>
            </div>

            <nav v-for="col in columns" :key="col.title" :aria-label="col.title">
              <p class="text-[16px] font-black">{{ col.title }}</p>
              <ul class="mt-5 space-y-3.5 text-[14px]">
                <li v-for="link in col.links" :key="link.label">
                  <SmartLink :to="link.href" class="opacity-80 transition hover:opacity-100">{{ link.label }}</SmartLink>
                </li>
              </ul>
            </nav>

            <div>
              <p class="text-[16px] font-black">ارتباط با ما</p>
              <ul class="mt-5 space-y-3.5 text-[14px]">
                <li class="flex items-center gap-3">
                  <AppIcon name="phone" :size="20" class="shrink-0" />
                  <a :href="`tel:${contact.phone}`" dir="ltr">{{ contact.phone }}</a>
                </li>
                <li class="flex items-center gap-3">
                  <AppIcon name="mail" :size="20" class="shrink-0" />
                  <a :href="`mailto:${contact.email}`" dir="ltr">{{ contact.email }}</a>
                </li>
                <li class="flex items-start gap-3">
                  <AppIcon name="map-pin" :size="20" class="mt-0.5 shrink-0" />
                  <span class="leading-[1.9]">{{ contact.address }}</span>
                </li>
                <li class="flex items-center gap-3">
                  <AppIcon name="clock" :size="20" class="shrink-0" />
                  <span>{{ contact.hours }}</span>
                </li>
              </ul>
            </div>
          </div>

          <p class="mt-10 border-t border-on-primary/15 pt-5 text-center text-[12px] opacity-70 md:mt-14">
            {{ copyright }}
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
