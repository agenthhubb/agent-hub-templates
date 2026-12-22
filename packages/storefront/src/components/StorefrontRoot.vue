<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useRoute } from 'vue-router'
import PageRoute from './PageRoute.vue'

const props = defineProps<{
  layouts: Record<string, Component>
  /** name of the page transition; the template's main.css holds its classes */
  transition?: string
}>()

const route = useRoute()
const layout = computed(() => props.layouts[route.meta.layout ?? 'default'])
</script>

<template>
  <component :is="layout">
    <RouterView v-slot="{ Component: page, route: pageRoute }">
      <Transition v-if="transition" :name="transition" mode="out-in">
        <PageRoute v-if="page" :key="pageRoute.path" :page="page" :route="pageRoute" />
      </Transition>
      <PageRoute v-else-if="page" :key="pageRoute.path" :page="page" :route="pageRoute" />
    </RouterView>
  </component>
</template>
