<script setup lang="ts">
import { useSite } from '../context'
import BlockRenderer from './BlockRenderer.vue'
import ThemePanel from './ThemePanel.vue'

const { site } = useSite()
const showThemePanel = import.meta.env.DEV || new URLSearchParams(window.location.search).has('theme')
</script>

<template>
  <div class="site-root">
    <BlockRenderer :blocks="site.layout.header" />
    <RouterView />
    <BlockRenderer :blocks="site.layout.footer" />
    <ThemePanel v-if="showThemePanel" />
  </div>
</template>
