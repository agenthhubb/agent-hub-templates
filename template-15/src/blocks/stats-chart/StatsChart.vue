<script setup lang="ts">
import { RichText, toFaDigits } from '@templates/core'
import { computed, ref } from 'vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import { useInView } from '@/composables/useInView'
import type { StatsChartProps } from '.'

const props = defineProps<StatsChartProps>()
const chart = ref<HTMLElement | null>(null)
const grown = useInView(chart, { once: true, threshold: 0.35 })
const steps = [80, 60, 40, 20, 0]
const summary = computed(() => props.bars.map((b) => `${b.label}: ${toFaDigits(b.value)} درصد`).join('، '))
</script>

<template>
  <section class="border-b border-line">
    <div class="rail">
      <div class="flex flex-col gap-6 border-b border-line px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8 md:pt-32 md:pb-20">
        <div><SectionBadge :label="badge" solid /><h2 class="text-balance mt-6 max-w-md text-[1.75rem] leading-[1.45] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></h2></div>
        <p class="max-w-sm text-[15px] leading-8 text-ink-muted">{{ text }}</p>
      </div>
      <div class="grid lg:grid-cols-[2fr_3fr]">
        <figure class="flex flex-col justify-between gap-8 border-b border-line p-5 py-10 md:p-8 lg:border-e lg:border-b-0 lg:py-12">
          <blockquote class="text-[17px] leading-9 font-medium whitespace-pre-line md:text-[19px] md:leading-10">{{ quote }}</blockquote>
          <figcaption class="text-sm font-bold text-primary">{{ quoteAuthor }}</figcaption>
        </figure>
        <div class="p-5 py-10 md:p-8 lg:py-12">
          <h3 class="text-lg font-extrabold md:text-xl">{{ chartTitle }}</h3>
          <p class="mt-2 text-sm leading-7 text-ink-muted">{{ chartText }}</p>
          <div ref="chart" class="mt-10" role="img" :aria-label="summary">
            <div class="relative h-[280px] md:h-[370px]" aria-hidden="true">
              <div v-for="s in steps" :key="s" class="absolute inset-x-0 border-t border-dashed border-line-strong" :style="{ bottom: `${s}%` }"><span class="absolute end-0 -translate-y-full pb-0.5 text-xs text-ink-muted">{{ toFaDigits(s) }}٪</span></div>
              <div class="absolute inset-y-0 start-0 end-10 flex items-end justify-around gap-4 px-2 md:gap-10 md:px-6">
                <div v-for="(b, i) in bars" :key="b.label" class="bar relative w-full max-w-[130px] border border-b-0" :class="b.own ? 'paper-dots-light border-primary bg-primary' : 'paper-dots border-line-strong bg-mist-strong'" :style="{ height: grown ? `${b.value}%` : '0%', transitionDelay: `${i * 130}ms` }">
                  <span class="absolute start-1/2 top-3 translate-x-1/2 rounded-box bg-white px-2 py-1 text-sm font-extrabold text-[#0b0b0d] shadow-sm transition-opacity duration-500" :class="grown ? 'opacity-100 delay-700' : 'opacity-0'">{{ toFaDigits(b.value) }}٪</span>
                </div>
              </div>
            </div>
            <div class="flex justify-around gap-4 ps-2 pe-12 pt-4 text-center text-sm font-bold md:gap-10 md:ps-6 md:pe-16" aria-hidden="true"><span v-for="b in bars" :key="b.label" class="w-full max-w-[130px]" :class="b.own && 'text-primary'">{{ b.label }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bar { transition: height 1s cubic-bezier(0.2, 0.8, 0.2, 1); }
</style>
