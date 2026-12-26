<script setup lang="ts">
defineProps<{ leaf: string; bloom: string; heart: string }>()
</script>

<!-- Flowering branch for the two ends of the announcement bar. -->
<template>
  <svg viewBox="0 0 190 60" fill="none" aria-hidden="true">
    <path d="M0 40c26-2 38-18 62-16s32 22 58 18 30-20 58-20" :stroke="leaf" stroke-width="1.800" />
    <g :fill="leaf"><path d="M66 24c2-9 9-14 18-14-1 9-8 14-18 14ZM84 33c-1 9 3 16 11 19 3-8-1-15-11-19ZM118 42c1-9 7-15 16-17 1 9-6 16-16 17ZM131 39c3 7 10 10 17 8-2-7-9-10-17-8ZM160 24c2-6 7-9 13-9-1 6-6 9-13 9ZM38 31c-7-3-10-9-9-16 7 2 10 8 9 16Z" /></g>
    <g v-for="(f, i) in [[20, 40, 1], [104, 40, 0.62], [152, 25, 0.5]]" :key="i" :transform="`translate(${f[0]} ${f[1]}) scale(${f[2]})`">
      <path v-for="n in 6" :key="n" d="M0-5C7-9 8-19 0-24-8-19-7-9 0-5Z" :transform="`rotate(${n * 60})`" :fill="bloom" /><circle r="6.500" :fill="heart" /><circle r="2.600" :fill="bloom" />
    </g>
    <g :fill="heart"><circle cx="179" cy="22" r="2.400" /><circle cx="74" cy="42" r="2" /><circle cx="58" cy="11" r="2" /></g>
  </svg>
</template>
