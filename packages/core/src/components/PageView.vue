<script setup lang="ts">
import { computed } from 'vue'
import { useSite } from '../context'
import BlockRenderer from './BlockRenderer.vue'

const props = defineProps<{ pageId: string }>()
const { site } = useSite()

const page = computed(() => site.pages.find((p) => p.id === props.pageId) ?? site.pages.find((p) => p.id === 'not-found'))
</script>

<template>
  <main class="page-view">
    <BlockRenderer v-if="page" :key="page.id" :blocks="page.blocks" initial-surface="canvas" />
    <div v-else class="page-container py-32 text-center">
      <p class="text-2xl font-bold">صفحه پیدا نشد</p>
      <RouterLink to="/" class="mt-4 inline-block text-accent underline">بازگشت به خانه</RouterLink>
    </div>
  </main>
</template>
