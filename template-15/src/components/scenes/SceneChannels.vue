<script setup lang="ts">
import SceneOrb from './SceneOrb.vue'
const rings = [[232, 232, 40], [286, 168, 29], [334, 112, 19], [374, 66, 12]] as const
const ribs = [-1, -0.71, -0.38, 0, 0.38, 0.71, 1]
const orbs = [{ x: 170, y: 150, icon: 'send' }, { x: 325, y: 92, icon: 'phone' }, { x: 480, y: 66, icon: 'chat' }, { x: 635, y: 92, icon: 'mail' }, { x: 790, y: 150, icon: 'mobile' }]
</script>

<template>
  <ellipse cx="480" cy="250" rx="400" ry="240" fill="url(#t15-halo)" class="s-fade" />
  <g stroke="#a9a9b0" stroke-width="2"><ellipse v-for="[y, rx, ry] in rings" :key="y" cx="480" :cy="y" :rx="rx" :ry="ry" /><path v-for="k in ribs" :key="k" :d="`M${480 + k * 232} ${232 + Math.sqrt(1 - k * k) * 40}C${480 + k * 150} 320 ${480 + k * 66} 340 ${480 + k * 66} ${374 + Math.sqrt(1 - k * k) * 12}V420`" /></g>
  <g v-for="(o, i) in orbs" :key="o.icon" class="s-drop" :style="{ '--d': `${i * 0.62}s`, '--x': `${(o.x - 480) * 0.52}px` }"><circle cx="480" cy="196" r="15" fill="url(#t15-orb)" /></g>
  <g class="s-pop" style="--d: .1s">
    <path d="M352 430h64c6 0 8 4 10 10 3 8 6 12 14 12h80c8 0 11-4 14-12 2-6 4-10 10-10h64c10 0 17 7 17 17v42c0 10-7 17-17 17H352c-10 0-17-7-17-17v-42c0-10 7-17 17-17Z" fill="url(#t15-plum)" filter="url(#t15-drop)" />
    <path d="M352 432h64c5 0 7 4 9 9M608 432h-64c-5 0-7 4-9 9" stroke="#fff" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round" />
  </g>
  <SceneOrb v-for="(o, i) in orbs" :key="o.icon" v-bind="o" :r="42" tone="coal" :delay="0.2 + i * 0.14" />
</template>
