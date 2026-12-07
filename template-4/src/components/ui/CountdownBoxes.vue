<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed } from 'vue'

/**
 * Countdown of the design, seconds first (rightmost in RTL).
 * `digits`: every digit in its own orange pill, two per unit (home hero).
 * `light`: one white box per unit on a coloured strip, days included (product buy box).
 */
const props = withDefaults(defineProps<{ parts: { days: number; hours: number; minutes: number; seconds: number }; tone?: 'digits' | 'light'; showDays?: boolean }>(), {
  tone: 'digits',
  showDays: false,
})

const units = computed(() => {
  const list = [
    { key: 'seconds', label: 'ثانیه', value: props.parts.seconds },
    { key: 'minutes', label: 'دقیقه', value: props.parts.minutes },
    { key: 'hours', label: 'ساعت', value: props.showDays ? props.parts.hours : props.parts.hours + props.parts.days * 24 },
  ]
  if (props.showDays) list.push({ key: 'days', label: 'روز', value: props.parts.days })
  return list
})
/* the two digits of one unit; drawn left-to-right (tens first) like the design */
const digits = (n: number) => String(n).padStart(2, '0').split('')
const pad = (n: number) => toFaDigits(String(n).padStart(2, '0'))
const label = computed(() => `زمان باقی‌مانده: ${units.value.map((u) => `${u.value} ${u.label}`).join('، ')}`)
</script>

<template>
  <div v-if="tone === 'digits'" class="flex items-start gap-4 min-[400px]:gap-5 xl:gap-7" role="timer" :aria-label="label">
    <span v-for="u in units" :key="u.key" class="flex flex-col items-center gap-1.5" aria-hidden="true">
      <span class="flex gap-1" dir="ltr">
        <span
          v-for="(d, i) in digits(u.value)"
          :key="i"
          class="grid h-9 w-[23px] place-items-center rounded-full bg-accent text-[16px] font-bold text-on-accent tabular-nums shadow-hot sm:h-10 sm:w-[25px] sm:text-[18px]"
          >{{ toFaDigits(d) }}</span
        >
      </span>
      <span class="text-[12px] text-ink/75 sm:text-[13.5px]">{{ u.label }}</span>
    </span>
  </div>
  <div v-else class="flex items-start gap-1" role="timer" :aria-label="label">
    <span v-for="u in units" :key="u.key" class="flex flex-col items-center gap-1" aria-hidden="true">
      <span class="grid h-7 min-w-7 place-items-center rounded-[7px] bg-white px-1 text-[12px] font-bold text-[#222] tabular-nums">{{ pad(u.value) }}</span>
      <span class="text-[9.5px] text-on-primary/95">{{ u.label }}</span>
    </span>
  </div>
</template>
