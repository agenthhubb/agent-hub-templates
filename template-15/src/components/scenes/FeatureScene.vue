<script setup lang="ts">
import { computed, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import SceneAccess from './SceneAccess.vue'
import SceneChannels from './SceneChannels.vue'
import SceneInputs from './SceneInputs.vue'
import SceneLanguages from './SceneLanguages.vue'
import SceneVisitors from './SceneVisitors.vue'

/** One 16:9 stage; the picture inside plays only while it is on screen. */
const props = defineProps<{ scene: string }>()
const svg = ref<SVGElement | null>(null)
const live = useInView(svg, { threshold: 0.2 })
const view = computed(() => ({ access: SceneAccess, languages: SceneLanguages, inputs: SceneInputs, visitors: SceneVisitors, channels: SceneChannels })[props.scene] ?? SceneAccess)
</script>

<template>
  <svg ref="svg" class="scene" :class="live && 'is-live'" viewBox="0 0 960 540" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="t15-plum" x1="0" y1="0" x2="0" y2="1"><stop class="c-lite" /><stop offset="1" class="c-deep" /></linearGradient>
      <radialGradient id="t15-orb" cx=".36" cy=".28" r=".8"><stop class="c-shine" /><stop offset=".45" class="c-main" /><stop offset="1" class="c-deep" /></radialGradient>
      <radialGradient id="t15-coal" cx=".36" cy=".26" r=".85"><stop stop-color="#7d7d80" /><stop offset=".5" stop-color="#47474a" /><stop offset="1" stop-color="#242426" /></radialGradient>
      <linearGradient id="t15-plate" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3b3b3e" /><stop offset="1" stop-color="#1d1d1f" /></linearGradient>
      <linearGradient id="t15-white" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" /><stop offset="1" stop-color="#d9d9dc" /></linearGradient>
      <radialGradient id="t15-halo"><stop class="c-main" stop-opacity=".34" /><stop offset="1" class="c-main" stop-opacity="0" /></radialGradient>
      <linearGradient id="t15-sweep" x1="1" y1="0" x2="0" y2="0"><stop class="c-main" stop-opacity=".5" /><stop offset="1" class="c-main" stop-opacity="0" /></linearGradient>
      <filter id="t15-drop" x="-60%" y="-60%" width="220%" height="300%"><feDropShadow dx="0" dy="14" stdDeviation="13" flood-color="#1b0c1a" flood-opacity=".26" /></filter>
    </defs>
    <component :is="view" />
  </svg>
</template>

<style scoped>
.c-main { stop-color: var(--theme-primary); }
.c-lite { stop-color: color-mix(in srgb, var(--theme-primary) 80%, #ff9cf0); }
.c-shine { stop-color: color-mix(in srgb, var(--theme-primary) 45%, #fff); }
.c-deep { stop-color: color-mix(in srgb, var(--theme-primary) 72%, #000); }
</style>
