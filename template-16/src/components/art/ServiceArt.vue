<script setup lang="ts">
import { useId } from 'vue'
/** Objects for the service cards, drawn as shaded solids: cap, case, bars, passport. */
defineProps<{ name: string }>()
const id = useId()
</script>

<template>
  <svg viewBox="0 0 130 110" aria-hidden="true">
    <defs>
      <linearGradient :id="`${id}-d`" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5c6063" /><stop offset=".45" stop-color="#35393c" /><stop offset="1" stop-color="#1d2022" /></linearGradient>
      <linearGradient :id="`${id}-s`" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3b3f42" /><stop offset="1" stop-color="#15181a" /></linearGradient>
      <linearGradient :id="`${id}-g`" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6d98a" /><stop offset=".5" stop-color="#dfae45" /><stop offset="1" stop-color="#a87a22" /></linearGradient>
      <linearGradient :id="`${id}-c`" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffdf8" /><stop offset="1" stop-color="#e9dfcc" /></linearGradient>
    </defs>

    <template v-if="name === 'cap'">
      <path d="M22 66v24c0 9 17 17 39 17s39-8 39-17V66Z" :fill="`url(#${id}-s)`" />
      <path d="M61 28 121 55c2 1 2 3 0 4L63 86c-2 1-4 1-6 0L-1 59c-2-1-2-3 0-4l58-27c1-.6 3-.6 4 0Z" :fill="`url(#${id}-d)`" />
      <path d="M121 57 63 84c-2 1-4 1-6 0L-1 57v2.500l58 28c2 1 4 1 6 0l58-28Z" fill="#101315" />
      <path d="M60 55c14 1 30 5 40 12v13" fill="none" :stroke="`url(#${id}-g)`" stroke-width="2.600" />
      <ellipse cx="60" cy="55.500" rx="5" ry="2.800" :fill="`url(#${id}-g)`" />
      <circle cx="100" cy="82" r="4" :fill="`url(#${id}-g)`" /><path d="M96.500 85h7l3 19c-4 2-9 2-13 0Z" :fill="`url(#${id}-g)`" /><path d="m98 88-1.500 15M100 88v16M102 88l1.500 15" stroke="#8f6618" stroke-width=".8" />
    </template>

    <template v-else-if="name === 'case'">
      <path d="M42 34V24c0-6 4-10 10-10h26c6 0 10 4 10 10v10h-8v-9c0-2-1-3-3-3H53c-2 0-3 1-3 3v9Z" :fill="`url(#${id}-d)`" />
      <rect x="8" y="32" width="114" height="76" rx="12" :fill="`url(#${id}-d)`" />
      <path d="M8 60c18 11 38 16 57 16s39-5 57-16V44a12 12 0 0 0-12-12H20A12 12 0 0 0 8 44Z" fill="#4b5053" /><path d="M8 60c18 11 38 16 57 16s39-5 57-16" fill="none" stroke="#17191b" stroke-width="2" />
      <path d="M14 38c2-3 4-4 8-4h86" stroke="#83888b" stroke-width="1.500" fill="none" stroke-linecap="round" />
      <rect x="54" y="64" width="22" height="22" rx="5" :fill="`url(#${id}-g)`" /><rect x="58.500" y="68.500" width="13" height="13" rx="3" fill="none" stroke="#8f6618" /><circle cx="65" cy="74" r="2" fill="#5f430d" /><path d="M65 75v4" stroke="#5f430d" stroke-width="1.600" />
      <path d="M37 32v14M93 32v14" :stroke="`url(#${id}-g)`" stroke-width="5" stroke-linecap="round" />
    </template>

    <template v-else-if="name === 'bars'">
      <g><path d="m2 82 10-5h22l-9 5Z" fill="#fffef9" /><path d="M2 82h23v28H2Z" :fill="`url(#${id}-c)`" /><path d="m25 82 9-5v33h-9Z" fill="#d8cdb7" /></g>
      <g><path d="m40 62 10-5h22l-9 5Z" fill="#faeccb" /><path d="M40 62h23v48H40Z" fill="#ecd29b" /><path d="m63 62 9-5v53h-9Z" fill="#cda75c" /></g>
      <g><path d="m78 38 11-6h24l-10 6Z" fill="#6c7174" /><path d="M78 38h25v72H78Z" :fill="`url(#${id}-d)`" /><path d="m103 38 10-6v78h-10Z" fill="#15181a" /></g>
      <path d="M6 66c26-2 56-16 80-46" fill="none" :stroke="`url(#${id}-g)`" stroke-width="5" stroke-linecap="round" /><path d="m98 5-3 23-19-15Z" :fill="`url(#${id}-g)`" />
    </template>

    <template v-else>
      <path d="M8 14c0-5 3-8 8-8h72c5 0 8 3 8 8v96H8Z" :fill="`url(#${id}-d)`" /><path d="M8 14c0-5 3-8 8-8h5v104H8Z" fill="#202426" /><path d="M96 16h4v94h-4Z" fill="#efe9dc" /><path d="M100 18h2v92h-2Z" fill="#1d2022" />
      <g fill="none" :stroke="`url(#${id}-g)`" stroke-width="1.900"><circle cx="58" cy="66" r="22" /><ellipse cx="58" cy="66" rx="9.500" ry="22" /><path d="M36 66h44M39 55h38M39 77h38" /></g>
      <path d="M37 26h42M44 34h28" :stroke="`url(#${id}-g)`" stroke-width="3.400" stroke-linecap="round" />
    </template>
  </svg>
</template>
