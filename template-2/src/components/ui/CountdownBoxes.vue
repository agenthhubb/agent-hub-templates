<script setup lang="ts">
import { toFaDigits } from '@templates/core'
import { computed } from 'vue'

/**
 * Countdown digits in boxes, seconds first (rightmost in RTL), as in the design.
 * tone `light`: white boxes on a dark panel; `mist`: grey boxes, seconds in red.
 */
const props = withDefaults(
  defineProps<{ parts: { days: number; hours: number; minutes: number; seconds: number }; tone?: 'light' | 'mist'; showDays?: boolean; separators?: boolean }>(),
  { tone: 'mist', showDays: false, separators: false },
)

const units = computed(() => {
  const list = [
    { key: 'seconds', label: 'ثانیه', value: props.parts.seconds },
    { key: 'minutes', label: 'دقیقه', value: props.parts.minutes },
    { key: 'hours', label: 'ساعت', value: props.showDays ? props.parts.hours : props.parts.hours + props.parts.days * 24 },
  ]
  if (props.showDays) list.push({ key: 'days', label: 'روز', value: props.parts.days })
  return list
})
const pad = (n: number) => toFaDigits(String(n).padStart(2, '0'))
</script>

<template>
  <div class="flex items-start gap-2 md:gap-2.5" role="timer" :aria-label="`زمان باقی‌مانده: ${units.map((u) => `${u.value} ${u.label}`).join('، ')}`">
    <template v-for="(u, i) in units" :key="u.key">
      <span v-if="separators && i > 0" class="pt-2.5 text-[16px] font-black md:pt-3" :class="tone === 'light' ? 'text-white' : 'text-ink'" aria-hidden="true">:</span>
      <span class="flex flex-col items-center gap-1.5" aria-hidden="true">
        <span
          class="grid size-10 place-items-center rounded-chip text-[14px] font-black tabular-nums md:size-[46px] md:text-[16px]"
          :class="
            tone === 'light'
              ? 'bg-white text-[#111]'
              : i === 0
                ? 'bg-primary text-on-primary shadow-[0_10px_24px_-8px_var(--color-primary)]'
                : 'bg-mist-strong text-ink'
          "
        >
          {{ pad(u.value) }}
        </span>
        <span class="text-[11px] md:text-[12px]" :class="tone === 'light' ? 'text-white/90' : 'text-ink'">{{ u.label }}</span>
      </span>
    </template>
  </div>
</template>
