<script setup lang="ts">
import { RichText, roundedPath, SmartLink, useElementSize } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { AppDownloadProps } from '.'

defineProps<AppDownloadProps>()
const box = ref<HTMLElement | null>(null)
const { width, height } = useElementSize(box)

/** red panel; on desktop its lower-right corner steps up to make room for the button */
const path = computed(() => {
  const W = width.value
  const H = height.value
  if (!W || !H) return ''
  if (W < 1024) return roundedPath([[0, 0, 36], [W, 0, 36], [W, H, 36], [0, H, 36]])
  const step = H * 0.79
  const cut = W - Math.min(300, W * 0.3)
  return roundedPath([
    [0, 0, 0],
    [W, 0, 56],
    [W, step, 56],
    [cut + 70, step, 50],
    [cut, H, 50],
    [0, H, 0],
  ])
})
</script>

<template>
  <section class="page-container">
    <div class="relative lg:pe-[17%]">
      <!-- phone with QR, then the tilted app screen -->
      <img :src="qrImage" alt="" loading="lazy" class="pointer-events-none absolute bottom-[150px] left-0 z-10 hidden w-[25%] max-w-[330px] lg:block" />
      <img :src="screenImage" alt="" loading="lazy" class="pointer-events-none absolute bottom-[40px] left-[17%] z-20 hidden w-[16%] max-w-[200px] drop-shadow-xl lg:block" />

      <div ref="box" class="relative isolate lg:h-[330px]">
        <svg class="absolute inset-0 -z-10 size-full" aria-hidden="true"><path :d="path" fill="var(--color-primary)" /></svg>
        <div class="px-6 py-9 text-on-primary sm:px-10 lg:w-[74%] lg:px-0 lg:ps-[5%] lg:pt-[78px] lg:pb-0" :style="{ '--emphasis': emphasis }">
          <RichText as="h2" :text="title" class="text-[18px] leading-[1.9] font-black md:text-[20px]" />
          <p class="mt-4 max-w-[34em] text-[14px] leading-[2.2] text-on-primary/85 md:text-[15px]">{{ text }}</p>
          <SmartLink :to="cta.href" class="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-surface px-8 text-[14px] font-bold text-primary lg:hidden">{{ cta.label }}</SmartLink>
        </div>
      </div>

      <div class="hidden h-[150px] lg:flex">
        <div class="flex w-[min(300px,30%)] flex-col items-center">
          <AppIcon name="squiggle-arrow" :size="64" class="mt-2 mb-2 text-ink" />
          <SmartLink :to="cta.href" class="flex h-[74px] w-full items-center justify-center rounded-full bg-primary px-6 text-[15px] font-bold text-on-primary shadow-[0_18px_40px_-18px_var(--color-primary)] transition hover:-translate-y-0.5">
            {{ cta.label }}
          </SmartLink>
        </div>
      </div>
    </div>
  </section>
</template>
