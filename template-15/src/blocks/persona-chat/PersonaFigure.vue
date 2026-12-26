<script setup lang="ts">
import { useId } from 'vue'

/** Three people in black, white and pattern: a courier, a woman in a dotted coat, a man in a checked shirt. */
defineProps<{ variant: number }>()
// own ids: a pattern defined in a hidden sibling (phones show one person at a time) would not paint
const uid = useId()
</script>

<template>
  <svg viewBox="0 0 200 420" fill="none" aria-hidden="true">
    <defs>
      <pattern :id="`${uid}-stripe`" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff" /><rect width="12" height="5.5" fill="#17171a" /></pattern>
      <pattern :id="`${uid}-dot`" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#17171a" /><circle cx="4" cy="4" r="2.3" fill="#fff" /><circle cx="11" cy="11" r="2.3" fill="#fff" /></pattern>
      <pattern :id="`${uid}-check`" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff" /><rect width="8" height="8" fill="#17171a" /><rect x="8" y="8" width="8" height="8" fill="#17171a" /></pattern>
    </defs>

    <g v-if="variant % 3 === 0" stroke="#17171a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M70 236h60l5 158h-27l-8-112-8 112H65Z" fill="#17171a" /><path d="M64 394h30v14H52c0-8 5-13 12-14ZM106 394h30c7 1 12 6 12 14h-42Z" fill="#fff" />
      <path d="M100 112c26 0 42 9 45 26l4 100H51l4-100c3-17 19-26 45-26Z" :fill="`url(#${uid}-stripe)`" />
      <path d="M56 134c-12 7-18 24-20 48l-4 46c0 8 14 9 16 1l10-50Z" :fill="`url(#${uid}-stripe)`" /><path d="M144 134c14 8 20 26 14 48l-13 24-40 6 1-16 28-6 6-20Z" :fill="`url(#${uid}-stripe)`" />
      <circle cx="39" cy="236" r="9" fill="#fff" /><rect x="86" y="172" width="42" height="42" rx="4" fill="#fff" /><path d="M107 172v14M94 204h14" />
      <path d="M90 92h20v22c0 8-20 8-20 0Z" fill="#fff" /><path d="M74 58c0-20 12-30 26-30s26 10 26 30c0 24-12 42-26 42S74 82 74 58Z" fill="#fff" />
      <path d="M70 52c0-22 14-36 31-36 18 0 31 13 31 30l22 6c4 1 3 7-1 7H72Z" fill="#17171a" /><path d="M106 68h.1M122 68h.1" stroke-width="5" /><path d="M106 84c5 4 10 4 14 1" />
    </g>

    <g v-else-if="variant % 3 === 1" stroke="#17171a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M80 330h16l-3 66H81ZM106 330h16l-3 66h-12Z" fill="#fff" /><path d="M74 396h20v13H60c1-8 7-12 14-13ZM106 396h20c7 1 12 5 13 13h-33Z" fill="#17171a" />
      <path d="M66 50c0-24 15-36 35-36s36 14 36 38c0 30 9 42 7 66-1 14-16 20-44 20s-42-6-43-20c-1-22 9-38 9-68Z" fill="#17171a" />
      <path d="M100 116c22 0 36 8 40 24l22 196H40l20-196c3-16 18-24 40-24Z" :fill="`url(#${uid}-dot)`" /><path d="M92 118v218" stroke="#fff" /><path d="M63 138c-13 8-20 28-24 54l-5 40c0 9 14 10 17 1l17-54Z" :fill="`url(#${uid}-dot)`" />
      <path d="M138 138c13 7 23 25 25 46l-20 38c-5 7-16 1-13-7l11-30-13-22Z" :fill="`url(#${uid}-dot)`" /><circle cx="40" cy="241" r="8.5" fill="#fff" /><path d="M130 214c-7-5-9-12-5-15s10 1 14 8" fill="#fff" />
      <rect x="112" y="180" width="17" height="30" rx="3" transform="rotate(-18 120 195)" fill="#fff" />
      <path d="M90 92h20v24c0 9-20 9-20 0Z" fill="#fff" /><path d="M76 60c0-19 11-28 25-28s25 9 25 28c0 23-11 39-25 39S76 83 76 60Z" fill="#fff" /><path d="M74 62c2-20 14-24 26-26 12 6 26 6 28 26 5-24-6-42-27-42S70 38 74 62Z" fill="#17171a" />
      <path d="M90 66h.1M111 66h.1" stroke-width="5" /><path d="M94 82c4 4 9 4 13 0" /><path d="M84 58c3-2 7-2 10 0M107 58c3-2 7-2 10 0" stroke-width="2.5" />
    </g>

    <g v-else stroke="#17171a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M66 232h68l6 164h-29l-11-116-11 116H60Z" fill="#fff" /><path d="M76 246l-6 140M124 246l6 140" stroke-width="1.5" /><path d="M60 396h30v13H46c1-8 7-12 14-13ZM110 396h30c7 1 13 5 14 13h-44Z" fill="#17171a" />
      <path d="M100 110c28 0 46 9 49 27l4 100H47l4-100c3-18 21-27 49-27Z" :fill="`url(#${uid}-check)`" /><path d="M86 112l14 18 14-18" fill="#fff" /><path d="M100 130v106" />
      <path d="M52 134c-16 10-21 32-15 54l12 22 44-8-2-15-30-2-1-22Z" :fill="`url(#${uid}-check)`" /><path d="M148 134c16 10 21 32 15 54l-14 26-46-10 3-15 30-3 3-23Z" :fill="`url(#${uid}-check)`" />
      <path d="M90 90h20v22c0 9-20 9-20 0Z" fill="#fff" /><path d="M73 56c0-21 12-31 27-31s27 10 27 31c0 26-12 45-27 45S73 82 73 56Z" fill="#fff" />
      <path d="M73 62c0 26 12 45 27 45s27-19 27-45c-4 12-10 14-14 13-8-3-18-3-26 0-4 1-10-1-14-13Z" fill="#17171a" /><path d="M71 58c-5-28 9-44 30-44s34 15 28 44c-3-12-7-18-10-22-14 5-28 5-38 0-4 4-8 10-10 22Z" fill="#17171a" />
      <path d="M94 86c4 3 8 3 12 0" stroke="#fff" /><rect x="79" y="54" width="18" height="13" rx="5" /><rect x="103" y="54" width="18" height="13" rx="5" /><path d="M97 59h6" />
    </g>
  </svg>
</template>
