<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed, ref } from 'vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ServicesStripProps } from '.'

const props = defineProps<ServicesStripProps>()
const hovered = ref<number | null>(null)
const active = computed(() => hovered.value ?? props.activeIndex)
</script>

<template>
  <section class="page-container">
    <!-- ≥ lg: the bar with overlapping circles (design) -->
    <div class="relative hidden lg:block lg:pb-[74px]">
      <div class="relative isolate h-[150px] overflow-hidden rounded-panel bg-primary xl:h-[163px]">
        <SwirlRings class="absolute top-1/2 left-[30%] -z-10 w-[900px] -translate-y-1/2 text-white/[0.09]" />
        <span class="absolute top-[34%] left-[39%] size-1.5 rounded-full bg-white/90" />
        <span class="absolute top-[58%] left-[98%] size-1.5 rounded-full bg-white/80" />
      </div>
      <div class="absolute inset-y-0 start-0 flex h-[150px] items-center ps-12 xl:h-[163px] xl:ps-[98px]">
        <div class="relative pt-3">
          <span class="absolute start-0 top-0 h-[6px] w-[22px] rounded-full bg-white" aria-hidden="true" />
          <SparkleStar :size="15" class="absolute -top-3 -end-6 text-white" />
          <RichText as="h2" :text="title" class="text-[22px] font-medium text-on-primary xl:text-[26px]" />
        </div>
      </div>
      <ul
        class="absolute top-[38px] end-8 flex gap-5 xl:top-[46px] xl:end-[68px] xl:gap-[27px]"
        @mouseleave="hovered = null"
      >
        <li v-for="(item, i) in items" :key="item.title" class="relative size-[168px] xl:size-[191px]">
          <button
            type="button"
            class="service-card absolute inset-x-0 top-0 flex flex-col items-center overflow-hidden rounded-full bg-surface text-center shadow-soft"
            :class="{ 'is-active': active === i }"
            :aria-expanded="active === i"
            @mouseenter="hovered = i"
            @focus="hovered = i"
          >
            <span class="service-icon grid place-items-center text-accent [--icon-fill:var(--color-primary-muted)]">
              <AppIcon :name="item.icon" :size="46" />
            </span>
            <span class="service-text px-6">
              <span class="block text-[15px] font-bold text-ink xl:text-[16px]">{{ item.title }}</span>
              <span class="mt-2.5 block text-[13px] leading-[1.95] text-ink-muted xl:text-[14px]">{{ item.text }}</span>
            </span>
          </button>
        </li>
      </ul>
    </div>

    <!-- < lg: panel with a grid of open cards -->
    <div class="relative isolate overflow-hidden rounded-panel bg-primary p-5 sm:p-7 lg:hidden">
      <SwirlRings class="absolute -top-24 -left-24 -z-10 w-[560px] text-white/[0.09]" />
      <div class="relative inline-block pt-3">
        <span class="absolute start-0 top-0 h-[6px] w-[22px] rounded-full bg-white" aria-hidden="true" />
        <RichText as="h2" :text="title" class="text-[20px] font-medium text-on-primary sm:text-[22px]" />
      </div>
      <ul class="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        <li v-for="item in items" :key="item.title" class="flex flex-col items-center rounded-[28px] bg-surface px-3 py-5 text-center">
          <span class="text-accent [--icon-fill:var(--color-primary-muted)]"><AppIcon :name="item.icon" :size="40" /></span>
          <span class="mt-3 text-[14px] font-bold">{{ item.title }}</span>
          <span class="mt-1.5 text-[12px] leading-[1.9] text-ink-muted">{{ item.text }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* circle → tall pill; only this absolutely positioned card resizes, so nothing else reflows */
.service-card {
  height: 100%;
  padding-top: 0;
  transition:
    height 0.32s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.32s ease;
}
.service-icon {
  height: 100%;
  transition: height 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.service-text {
  opacity: 0;
  transform: translateY(6px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.service-card.is-active {
  height: 140%;
  box-shadow:
    0 0 0 10px var(--color-primary-soft),
    0 16px 30px -18px rgb(0 0 0 / 0.25);
  z-index: 1;
}
.service-card.is-active .service-icon {
  height: 44%;
  padding-top: 18px;
}
.service-card.is-active .service-text {
  opacity: 1;
  transform: none;
  transition-delay: 0.12s;
}
@media (prefers-reduced-motion: reduce) {
  .service-card,
  .service-icon,
  .service-text {
    transition: none;
  }
}
</style>
