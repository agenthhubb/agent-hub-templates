<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
/** A glossy ball with an icon in it; every scene is built around these. */
withDefaults(defineProps<{ x: number; y: number; r?: number; icon: string; tone?: 'plum' | 'coal' | 'white'; delay?: number }>(), { r: 42, tone: 'plum', delay: 0 })
</script>

<template>
  <g class="s-pop" :style="{ '--d': `${delay}s` }">
    <g class="s-float" :style="{ '--d': `${-delay * 3}s` }">
      <circle :cx="x" :cy="y" :r="r" :fill="tone === 'plum' ? 'url(#t15-orb)' : tone === 'coal' ? 'url(#t15-coal)' : 'url(#t15-white)'" filter="url(#t15-drop)" />
      <ellipse :cx="x - r * 0.28" :cy="y - r * 0.55" :rx="r * 0.36" :ry="r * 0.17" fill="#fff" :opacity="tone === 'white' ? 0.9 : 0.28" :transform="`rotate(-24 ${x - r * 0.28} ${y - r * 0.55})`" />
      <AppIcon :name="icon" :size="r * 0.88" :x="x - r * 0.44" :y="y - r * 0.44" :stroke="1.8" :class="tone === 'white' ? 'text-primary' : 'text-white'" />
    </g>
  </g>
</template>
