<script setup lang="ts">
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import CarouselNav from './CarouselNav.vue'
import SectionHeading from './SectionHeading.vue'

/** The big rounded primary panel used by categories / testimonials / offers. */
withDefaults(
  defineProps<{ title: string; canPrev?: boolean; canNext?: boolean; showNav?: boolean; donut?: boolean }>(),
  { canPrev: false, canNext: false, showNav: true, donut: true },
)
defineEmits<{ prev: []; next: [] }>()
</script>

<template>
  <div class="relative">
    <ThemeDonut v-if="donut" class="absolute -top-7 left-[8%] z-10 w-14 md:-top-10 md:w-[84px]" />
    <div class="relative isolate overflow-hidden rounded-panel bg-primary px-4 pt-7 pb-6 text-on-primary sm:px-8 md:px-10 md:pt-10 md:pb-12 xl:px-[84px] xl:pt-[46px] xl:pb-[78px]">
      <SwirlRings class="absolute -top-40 -left-40 -z-10 w-[720px] text-white/[0.09]" />
      <span class="absolute top-[22%] left-[31%] size-1.5 rounded-full bg-white/90" />
      <span class="absolute top-[34%] left-[3.5%] size-1.5 rounded-full bg-white/60" />
      <span class="absolute bottom-[12%] left-[59%] size-1.5 rounded-full bg-white/80" />

      <div class="flex items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-[14px]">
        <div class="relative w-fit">
          <SectionHeading :title="title" tone="light" />
          <SparkleStar :size="14" class="absolute -top-1 -end-7 text-white" />
        </div>
        <CarouselNav v-if="showNav" variant="ink" :can-prev="canPrev" :can-next="canNext" @prev="$emit('prev')" @next="$emit('next')" />
        <slot name="aside" />
      </div>
      <slot />
    </div>
  </div>
</template>
