<script setup lang="ts">
import SceneOrb from './SceneOrb.vue'
const inputs = [{ x: 210, icon: 'globe' }, { x: 390, icon: 'form' }, { x: 570, icon: 'chat-more' }, { x: 750, icon: 'bag' }]
</script>

<template>
  <ellipse cx="480" cy="350" rx="420" ry="230" fill="url(#t15-halo)" class="s-fade" />
  <g v-for="(o, i) in inputs" :key="o.icon">
    <path :d="`M${o.x} 128V176C${o.x} 214 ${480 + (o.x - 480) * 0.36} 196 ${480 + (o.x - 480) * 0.36} 246`" stroke="#c6c6cc" stroke-width="2.5" />
    <path :d="`M${o.x} 128V176C${o.x} 214 ${480 + (o.x - 480) * 0.36} 196 ${480 + (o.x - 480) * 0.36} 246`" class="s-dash stroke-primary" stroke-width="4" stroke-linecap="round" pathLength="64" :style="{ '--d': `${i * -0.5}s` }" />
  </g>
  <g class="s-pop" style="--d: .1s">
    <rect x="266" y="238" width="428" height="224" rx="20" fill="url(#t15-plate)" filter="url(#t15-drop)" /><rect x="278" y="250" width="404" height="200" rx="11" fill="url(#t15-plum)" />
    <path d="M440 462h80l12 36H428Z" fill="#a9a9af" /><rect x="380" y="494" width="200" height="12" rx="6" fill="url(#t15-white)" filter="url(#t15-drop)" />
  </g>
  <g v-for="i in 3" :key="i" class="s-pop" :style="{ '--d': `${0.6 + i * 0.18}s` }">
    <rect :x="172 + i * 124" y="272" width="112" height="156" rx="10" fill="#fff" :fill-opacity="i === 2 ? 0.96 : 0.2" />
    <g :class="i === 2 ? 'fill-primary' : 'fill-white'"><rect :x="188 + i * 124" y="290" width="34" height="34" rx="9" opacity=".9" /><rect :x="188 + i * 124" y="342" width="80" height="8" rx="4" opacity=".5" /><rect :x="188 + i * 124" y="360" width="62" height="8" rx="4" opacity=".35" /><rect :x="188 + i * 124" y="394" width="80" height="18" rx="6" opacity=".7" /></g>
  </g>
  <template v-for="(o, i) in inputs" :key="o.icon">
    <SceneOrb :x="o.x" :y="86" :r="44" :icon="o.icon" :tone="i % 2 ? 'plum' : 'coal'" :delay="0.3 + i * 0.16" />
    <g class="s-pop" :style="{ '--d': `${1.2 + i * 0.2}s` }"><circle :cx="o.x + 34" cy="120" r="15" fill="#2fae6d" stroke="#efefef" stroke-width="4" /><path :d="`m${o.x + 28} 120 4.5 4.5 8-9`" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></g>
  </template>
</template>
