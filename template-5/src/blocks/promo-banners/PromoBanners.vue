<script setup lang="ts">
import { SmartLink } from '@templates/core'
import type { PromoBannersProps } from '.'

defineProps<PromoBannersProps>()
</script>

<template>
  <section class="page-container">
    <ul class="grid gap-x-4 gap-y-12 pt-6 md:gap-x-5 lg:gap-x-6" :class="layout === 'duo' ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'">
      <li v-for="(b, i) in items" :key="i" :class="layout === 'trio' && i === 2 && items.length === 3 && 'md:max-lg:col-span-2'">
        <SmartLink
          :to="b.href"
          class="promo group relative isolate flex h-full items-center rounded-banner"
          :class="layout === 'duo' ? 'min-h-[12.5rem] md:min-h-[13.5rem] xl:min-h-[15rem]' : 'min-h-[10.5rem] md:min-h-[11.5rem] xl:min-h-[12.75rem]'"
          :style="{ backgroundColor: b.background, '--promo-accent': b.accent }"
        >
          <!-- line-art sprig in the corners of the wide banners -->
          <svg v-if="layout === 'duo'" class="pointer-events-none absolute end-[44%] top-4 -z-10 w-14 text-black/15 md:w-16" viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
            <path d="M4 44C18 34 30 22 40 6M22 30c-6-2-10-7-10-13 6 1 10 6 10 13ZM31 18c6-3 9-8 9-14-6 2-9 7-9 14ZM30 22c6 2 12 0 16-5-6-2-12 0-16 5Z" />
          </svg>
          <div class="relative z-10 w-[56%] py-6 ps-5 sm:ps-7 xl:w-[52%] xl:ps-9" :class="layout === 'duo' && 'xl:w-[50%]'">
            <h3 class="text-[15.5px] leading-[1.6] font-black text-(--promo-accent) md:text-[16px] xl:text-[18px]" :class="layout === 'duo' && 'xl:text-[20px]'">{{ b.title }}</h3>
            <p class="mt-2 text-[12px] leading-[2] text-[#3d4843] xl:text-[13px]">{{ b.text }}</p>
            <p v-if="layout === 'duo' && b.note" class="mt-2 text-[14px] font-black text-[#1d2722] xl:text-[16px]">{{ b.note }}</p>
            <span class="mt-4 inline-grid h-7 min-w-[5rem] place-items-center rounded-full bg-[#353836] px-5 text-[12px] text-white transition group-hover:bg-black md:h-8 md:min-w-[5.25rem]">{{ buttonLabel }}</span>
          </div>
          <img
            :src="b.image"
            alt=""
            loading="lazy"
            class="promo-art pointer-events-none absolute end-0 bottom-0 object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
            :class="layout === 'duo' ? 'h-[128%] max-w-[52%]' : 'h-[122%] max-w-[50%]'"
          />
        </SmartLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.promo-art {
  filter: drop-shadow(0 18px 18px rgb(0 0 0 / 0.12));
}
</style>
