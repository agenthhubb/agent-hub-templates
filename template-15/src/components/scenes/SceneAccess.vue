<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
const wires = [330, 390, 450, 510, 570, 630]
const roles = [
  { x: 70, y: 178, icon: 'headset', on: [1, 1, 0], d: 0.7 },
  { x: 740, y: 178, icon: 'crown', on: [1, 1, 1], d: 0.9 },
]
</script>

<template>
  <circle cx="480" cy="260" r="300" fill="url(#t15-halo)" class="s-fade" />
  <g stroke="#cfcfd3" stroke-width="2"><path v-for="x in wires" :key="x" :d="`M${x} 0V150`" /></g>
  <path v-for="(x, i) in wires" :key="x" :d="`M${x} 0V150`" class="s-dash stroke-primary" stroke-width="3" stroke-linecap="round" pathLength="64" :style="{ '--d': `${i * -0.37}s` }" />
  <circle cx="480" cy="262" r="196" stroke="#d6d6da" stroke-width="2" stroke-dasharray="3 9" class="s-fade" />

  <g v-for="r in roles" :key="r.icon" class="s-pop" :style="{ '--d': `${r.d}s` }">
    <path :d="r.x < 400 ? 'M220 262h70' : 'M740 262h-70'" stroke="#bcbcc2" stroke-width="2" stroke-dasharray="4 6" />
    <rect :x="r.x" :y="r.y" width="150" height="176" rx="14" fill="url(#t15-white)" filter="url(#t15-drop)" />
    <circle :cx="r.x + 75" :cy="r.y + 44" r="24" class="fill-primary" opacity=".12" /><AppIcon :name="r.icon" :size="26" :x="r.x + 62" :y="r.y + 31" class="text-primary" />
    <g v-for="(on, i) in r.on" :key="i"><rect :x="r.x + 62" :y="r.y + 90 + i * 25" width="70" height="8" rx="4" fill="#cfcfd5" /><rect :x="r.x + 18" :y="r.y + 86 + i * 25" width="30" height="16" rx="8" :class="on ? 'fill-primary' : 'fill-[#c9c9cf]'" /><circle :cx="r.x + (on ? 26 : 40)" :cy="r.y + 94 + i * 25" r="5.5" fill="#fff" /></g>
  </g>

  <g class="s-pop" style="--d: .2s">
    <rect x="296" y="132" width="368" height="244" rx="18" fill="url(#t15-plate)" filter="url(#t15-drop)" />
    <rect x="308" y="144" width="344" height="216" rx="8" fill="url(#t15-plum)" />
    <path d="M308 152a8 8 0 0 1 8-8h210L386 360h-70a8 8 0 0 1-8-8Z" fill="#fff" opacity=".07" />
    <path d="M238 376h484l-22 24a14 14 0 0 1-10 4H270a14 14 0 0 1-10-4Z" fill="url(#t15-white)" filter="url(#t15-drop)" /><path d="M430 376h100l-6 8h-88Z" fill="#b9b9be" />
  </g>
  <g class="s-pop" style="--d: .55s">
    <circle cx="480" cy="250" r="62" fill="#fff" opacity=".14" /><circle cx="480" cy="250" r="46" fill="url(#t15-white)" />
    <AppIcon name="lock" :size="42" x="459" y="228" class="text-primary" />
  </g>
</template>
