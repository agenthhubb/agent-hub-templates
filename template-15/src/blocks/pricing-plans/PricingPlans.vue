<script setup lang="ts">
import { formatPrice, RichText, toFaDigits } from '@templates/core'
import { ref } from 'vue'
import ActionButton from '@/components/ui/ActionButton.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import type { PricingPlansProps } from '.'

const props = defineProps<PricingPlansProps>()
const yearly = ref(false)
const priceOf = (price: number) => (yearly.value && props.showYearly ? Math.round((price * (1 - props.yearlyDiscount / 100)) / 1000) * 1000 : price)
const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean)
</script>

<template>
  <section class="border-b border-line">
    <div class="rail">
      <div class="flex flex-col items-center gap-6 border-b border-line px-4 py-10 text-center md:py-16">
        <SectionBadge :label="badge" icon="card" />
        <component :is="pageTitle ? 'h1' : 'h2'" class="text-balance max-w-3xl text-[1.75rem] leading-[1.45] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></component>
        <p class="text-[15px] leading-7 text-ink-muted md:text-[17px]">{{ text }}</p>
        <div v-if="showYearly" class="flex rounded-btn border border-line bg-mist p-1 text-sm font-medium" role="group" aria-label="دورهٔ پرداخت">
          <button v-for="on in [false, true]" :key="String(on)" type="button" class="h-9 rounded-btn px-5 transition" :class="yearly === on ? 'bg-surface text-primary shadow-sm' : 'text-ink-muted'" :aria-pressed="yearly === on" @click="yearly = on">{{ on ? `سالانه، ${toFaDigits(yearlyDiscount)}٪ کمتر` : 'ماهانه' }}</button>
        </div>
      </div>

      <ul class="grid gap-6 px-4 py-10 sm:grid-cols-2 md:p-8 md:pt-12 xl:grid-cols-4">
        <li v-for="p in plans" :key="p.name" class="relative flex flex-col gap-5 rounded-box border bg-surface p-6 transition duration-300" :class="p.featured ? 'border-primary ring-1 ring-primary shadow-lift' : 'border-line hover:border-primary/40 hover:shadow-lift'">
          <span v-if="p.featured" class="absolute -top-3.5 start-1/2 translate-x-1/2 rounded-box bg-primary px-3 py-1 text-xs font-bold whitespace-nowrap text-on-primary">{{ popularLabel }}</span>
          <div class="flex items-center gap-3"><span class="grid size-10 place-items-center rounded-box bg-primary-pale text-primary"><AppIcon :name="p.icon" :size="21" /></span><h3 class="text-lg font-extrabold">{{ p.name }}</h3></div>
          <p class="min-h-14 text-sm leading-7 text-ink-muted">{{ p.text }}</p>
          <p class="border-t border-line pt-5">
            <template v-if="p.price > 0"><b class="text-2xl font-extrabold text-primary">{{ formatPrice(priceOf(p.price)) }}</b><span class="ms-1.5 text-sm font-medium">تومان</span><span class="mt-1 block text-xs text-ink-muted">ماهانه{{ yearly && showYearly ? '، با پرداخت سالانه' : '' }}</span></template>
            <template v-else><b class="text-2xl font-extrabold text-primary">{{ p.price === 0 ? 'رایگان' : 'توافقی' }}</b><span class="mt-1 block text-xs text-ink-muted">{{ p.price === 0 ? 'برای همیشه' : 'بر اساس نیاز شما' }}</span></template>
          </p>
          <ul class="flex flex-1 flex-col gap-3 text-sm leading-6"><li v-for="f in lines(p.features)" :key="f" class="flex gap-2"><AppIcon name="check" :size="17" :stroke="2.6" class="mt-1 text-primary" />{{ f }}</li></ul>
          <ActionButton :to="p.buttonHref" :variant="p.featured ? 'primary' : 'outline'" class="mt-2 w-full">{{ p.buttonLabel }}</ActionButton>
        </li>
      </ul>

      <div v-if="footLabel" class="flex flex-col items-center justify-center gap-4 border-t border-line px-4 py-8 text-center sm:flex-row sm:gap-6">
        <p class="text-[15px] font-medium">{{ footNote }}</p><ActionButton :to="footHref">{{ footLabel }}<AppIcon name="arrow-left" :size="17" /></ActionButton>
      </div>
    </div>
  </section>
</template>
