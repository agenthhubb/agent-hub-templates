<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed } from 'vue'

/**
 * Countdown of the design, seconds first (rightmost in RTL).
 * `digits`: every digit in its own red pill, two per unit (home hero).
 * `light`: one white box per unit on a red strip, days included (product buy box).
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
  <div v-if="tone === 'digits'" class="flex items-start gap-2.5 min-[400px]:gap-4 sm:gap-6 xl:gap-7" role="timer" :aria-label="label">
    <span v-for="u in units" :key="u.key" class="flex flex-col items-center gap-2" aria-hidden="true">
      <span class="flex gap-1" dir="ltr">
        <span
          v-for="(d, i) in digits(u.value)"
          :key="i"
          class="grid h-10 w-[26px] place-items-center rounded-[10px] bg-primary text-[16px] font-bold text-on-primary tabular-nums shadow-red min-[400px]:h-11 min-[400px]:w-7 sm:h-[52px] sm:w-[34px] sm:rounded-[13px] sm:text-[21px]"
          >{{ toFaDigits(d) }}</span
        >
      </span>
      <span class="text-[12px] text-ink/80 sm:text-[16px]">{{ u.label }}</span>
    </span>
  </div>
  <div v-else class="flex items-start gap-1" role="timer" :aria-label="label">
    <span v-for="u in units" :key="u.key" class="flex flex-col items-center gap-1" aria-hidden="true">
      <span class="grid h-7 min-w-7 place-items-center rounded-[7px] bg-white px-1 text-[12px] font-bold text-[#222] tabular-nums">{{ pad(u.value) }}</span>
      <span class="text-[9.5px] text-on-primary/95">{{ u.label }}</span>
    </span>
  </div>
</template>
