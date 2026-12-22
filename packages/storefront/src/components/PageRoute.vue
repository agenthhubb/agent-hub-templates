<script setup lang="ts">
import { provide, shallowReactive, type Component } from 'vue'
import { routeLocationKey, type RouteLocationNormalizedLoaded } from 'vue-router'
import { resetHead } from '../head'

/**
 * One page with its own route. While the page fades out, useRoute() inside it keeps
 * returning its own params and query instead of those of the page coming in.
 */
const props = defineProps<{ page: Component; route: RouteLocationNormalizedLoaded }>()

const own = {} as Record<string, unknown>
for (const key of Object.keys(props.route)) {
  Object.defineProperty(own, key, { enumerable: true, get: () => props.route[key as keyof RouteLocationNormalizedLoaded] })
}
// shallow: links compare route records by identity to know which one is active
provide(routeLocationKey, shallowReactive(own) as unknown as RouteLocationNormalizedLoaded)
resetHead()
</script>

<template>
  <component :is="page" />
</template>
