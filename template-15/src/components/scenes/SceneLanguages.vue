<script setup lang="ts">
const keys = [
  { x: 408, y: 198, t: 'فا', d: 0.4 },
  { x: 552, y: 198, t: 'En', d: 0.55 },
  { x: 408, y: 342, t: 'Tr', d: 0.7 },
  { x: 552, y: 342, t: 'ع', d: 0.85 },
]
const traces = ['M0 120h170l60 60h90', 'M0 270h320', 'M0 420h170l60-60h90', 'M960 120H790l-60 60h-90', 'M960 270H640', 'M960 420H790l-60-60h-90', 'M400 0v110', 'M560 0v110', 'M400 540V430', 'M560 540V430']
const words = [{ x: 128, y: 92, t: 'سلام!' }, { x: 832, y: 92, t: 'Hello!', ltr: true }, { x: 128, y: 448, t: 'Merhaba!', ltr: true }, { x: 832, y: 448, t: 'مرحبا!' }]
</script>

<template>
  <circle cx="480" cy="270" r="330" fill="url(#t15-halo)" class="s-fade" />
  <g stroke="#c9c9ce" stroke-width="2"><path v-for="d in traces" :key="d" :d="d" /></g>
  <path v-for="(d, i) in traces" :key="d" :d="d" class="s-dash stroke-primary" stroke-width="3" stroke-linecap="round" pathLength="64" :style="{ '--d': `${i * -0.41}s` }" />
  <g class="fill-primary"><circle v-for="[x, y] in [[230, 180], [230, 360], [730, 180], [730, 360], [250, 270], [710, 270]]" :key="`${x}${y}`" :cx="x" :cy="y" r="6" /></g>
  <g v-for="(w, i) in words" :key="w.t" class="s-pop" :style="{ '--d': `${1.1 + i * 0.25}s` }">
    <rect :x="w.x - 64" :y="w.y - 26" width="128" height="52" rx="14" fill="#fff" filter="url(#t15-drop)" />
    <text :x="w.x" :y="w.y + 8" :direction="w.ltr ? 'ltr' : 'rtl'" text-anchor="middle" font-size="22" font-weight="700" fill="#29292d">{{ w.t }}</text>
  </g>
  <g class="s-pop" style="--d: .1s">
    <rect x="316" y="106" width="328" height="336" rx="46" fill="#111113" /><rect x="316" y="98" width="328" height="336" rx="46" fill="url(#t15-plate)" filter="url(#t15-drop)" />
    <rect x="328" y="110" width="304" height="312" rx="36" stroke="#fff" stroke-opacity=".09" stroke-width="2" />
  </g>
  <g v-for="(k, i) in keys" :key="k.t" class="s-pop" :style="{ '--d': `${k.d}s` }">
    <circle :cx="k.x" :cy="k.y + 2" r="60" fill="#0d0d0f" /><circle :cx="k.x" :cy="k.y - 5" r="54" :fill="i === 0 ? 'url(#t15-orb)' : 'url(#t15-white)'" />
    <text :x="k.x" :y="k.y + 8" text-anchor="middle" font-size="36" font-weight="900" :class="i === 0 ? 'fill-white' : 'fill-primary'">{{ k.t }}</text>
  </g>
</template>
