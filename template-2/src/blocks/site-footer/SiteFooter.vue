<script setup lang="ts">
import { formatNumber, SmartLink, toLatinDigits } from '@templates/core'
import SiteLogo from '@/components/ui/SiteLogo.vue'
import StarRating from '@/components/ui/StarRating.vue'
import type { SiteFooterProps } from '.'

defineProps<SiteFooterProps>()
const tel = (v: string) => `tel:${toLatinDigits(v).replace(/[^\d+]/g, '')}`
</script>

<template>
  <footer class="bg-mist">
    <div class="page-container grid gap-10 pt-10 pb-10 md:grid-cols-2 md:pt-14 lg:grid-cols-[1.35fr_1fr_1.2fr] lg:gap-14 xl:pb-14">
      <div>
        <SiteLogo :src="logo" :name="brand" />
        <p class="mt-5 max-w-sm text-[13px] leading-[2.2] md:mt-8 md:text-[14px]">{{ about }}</p>
        <div class="mt-6 flex items-center gap-5">
          <SmartLink :to="trustHref" class="grid size-20 place-items-center rounded-card bg-surface p-2 shadow-soft" aria-label="نماد اعتماد">
            <img :src="trustImage" alt="نماد اعتماد" class="size-full object-contain" />
          </SmartLink>
          <div>
            <StarRating :value="rating" :size="18" />
            <p class="mt-1.5 text-[12px] text-ink-muted">{{ ratingLabel }}: <span class="font-bold text-ink">{{ formatNumber(rating) }}</span> از ۵</p>
          </div>
        </div>
      </div>

      <nav :aria-label="linksTitle">
        <p class="text-[16px] font-black text-highlight md:text-[17px]">{{ linksTitle }}</p>
        <ul class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 text-[14px] md:mt-7 lg:grid-cols-1">
          <li v-for="link in links" :key="link.label">
            <SmartLink :to="link.href" class="group inline-flex items-center gap-3 transition hover:text-highlight">
              <span class="grid size-[22px] place-items-center rounded-full ring-1 ring-highlight/60 ring-offset-0" aria-hidden="true"><span class="size-[15px] rounded-full bg-highlight transition-transform group-hover:scale-110" /></span>
              {{ link.label }}
            </SmartLink>
          </li>
        </ul>
      </nav>

      <div class="md:col-span-2 lg:col-span-1">
        <p class="text-[16px] font-black text-highlight md:text-[17px]">{{ contactTitle }}</p>
        <dl class="mt-5 space-y-4 text-[14px] leading-[2] md:mt-7">
          <div class="flex gap-2"><dt class="shrink-0 font-black">آدرس :</dt><dd>{{ address }}</dd></div>
          <div class="flex gap-2"><dt class="shrink-0 font-black">تلفن :</dt><dd><a :href="tel(phone)" dir="ltr" class="font-bold hover:text-highlight">{{ phone }}</a></dd></div>
          <div class="flex gap-2"><dt class="shrink-0 font-black">ایمیل :</dt><dd><a :href="`mailto:${email}`" dir="ltr" class="hover:text-highlight">{{ email }}</a></dd></div>
        </dl>
        <SmartLink :to="mapLink" class="group mt-5 block max-w-[380px] overflow-hidden rounded-[20px] shadow-card" aria-label="نقشه و مسیریابی">
          <img :src="mapImage" alt="نقشهٔ موقعیت فروشگاه" loading="lazy" class="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </SmartLink>
      </div>
    </div>
    <div class="bg-highlight">
      <p class="page-container py-5 text-center text-[12px] text-white/85 md:py-6 md:text-[13px]">{{ copyright }}</p>
    </div>
  </footer>
</template>
