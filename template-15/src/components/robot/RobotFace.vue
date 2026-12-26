<script setup lang="ts">
import { useId } from 'vue'

/** Flat drawing of the robot: chat avatars, and the hero while (or if) 3D is not available. */
defineProps<{ headOnly?: boolean }>()
const shell = useId()
</script>

<template>
  <svg :viewBox="headOnly ? '30 22 140 112' : '0 0 200 190'" aria-hidden="true">
    <defs>
      <linearGradient :id="shell" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#fff" /><stop offset="1" stop-color="#cfcae0" /></linearGradient>
    </defs>
    <g v-if="!headOnly" :fill="`url(#${shell})`"><ellipse cx="100" cy="136" rx="26" ry="20" /><circle cx="46" cy="158" r="11" /><circle cx="154" cy="158" r="11" /></g>
    <rect x="96.5" y="26" width="7" height="16" rx="3.5" fill="#e5e1f0" /><circle cx="100" cy="27" r="5" class="fill-primary" />
    <rect x="33" y="68" width="22" height="40" rx="8" class="fill-primary" /><rect x="145" y="68" width="22" height="40" rx="8" class="fill-primary" />
    <rect x="42" y="38" width="116" height="92" rx="27" :fill="`url(#${shell})`" stroke="#c9c4db" stroke-width="1.6" />
    <rect x="58" y="54" width="84" height="57" rx="18" fill="#0d1017" />
    <path d="M66 92V74q1-9 8-12" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3.5" stroke-linecap="round" />
    <g class="stroke-primary-bright" fill="none" stroke-width="5" stroke-linecap="square" stroke-linejoin="miter"><path d="m77 88 8.5-9 8.5 9" /><path d="m106 88 8.5-9 8.5 9" /></g>
  </svg>
</template>
