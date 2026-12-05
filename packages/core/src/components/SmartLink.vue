<script setup lang="ts">
import { computed } from 'vue'

/** One link component for every `link` field: internal → RouterLink, external → new tab, `#x` → anchor. */
const props = defineProps<{ to?: string }>()
const internal = computed(() => !!props.to && props.to.startsWith('/') && !props.to.startsWith('//'))
const external = computed(() => !!props.to && /^(https?:)?\/\//.test(props.to))
</script>

<template>
  <RouterLink v-if="internal" :to="to!"><slot /></RouterLink>
  <a
    v-else
    :href="to || '#'"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
</template>
