<script setup lang="ts">
import SceneOrb from './SceneOrb.vue'
const blips = [[300, 170, 0.4], [640, 130, 1.5], [700, 350, 2.4], [350, 400, 3.1], [590, 420, 2.8], [255, 300, 3.9]] as const
</script>

<template>
  <circle cx="480" cy="270" r="320" fill="url(#t15-halo)" class="s-fade" />
  <circle cx="480" cy="270" r="250" fill="#fff" fill-opacity=".5" />
  <g stroke="#c9c9cf" stroke-width="2"><circle v-for="r in [250, 190, 130]" :key="r" cx="480" cy="270" :r="r" /><path d="M480 20v500M230 270h500" stroke-dasharray="3 8" /></g>
  <g class="s-spin"><path d="M480 270 480 20A250 250 0 0 0 263.5 145Z" fill="url(#t15-sweep)" /><path d="M480 270V20" class="stroke-primary" stroke-width="3" /></g>
  <g v-for="[x, y, d] in blips" :key="x">
    <circle :cx="x" :cy="y" r="9" class="fill-primary s-ping" :style="{ '--d': `${d}s` }" /><circle :cx="x" :cy="y" r="8" class="fill-primary" stroke="#fff" stroke-width="3" />
  </g>
  <path d="M230 160 420 240M730 160 540 240" stroke="#a5a5ab" stroke-width="2.5" stroke-dasharray="5 7" class="s-fade" />
  <SceneOrb :x="196" :y="140" :r="48" icon="click" tone="coal" :delay="0.5" />
  <SceneOrb :x="764" :y="140" :r="48" icon="pin" tone="coal" :delay="0.7" />
  <SceneOrb :x="480" :y="270" :r="74" icon="users" :delay="0.1" />
</template>

<style scoped>
.s-ping { transform-box: fill-box; transform-origin: center; animation: ping 2.4s ease-out var(--d) infinite; }
@keyframes ping { from { transform: scale(1); opacity: 0.6; } to { transform: scale(4); opacity: 0; } }
</style>
