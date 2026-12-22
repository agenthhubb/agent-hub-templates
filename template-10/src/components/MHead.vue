<script setup lang="ts">
defineProps<{ title: string; n?: string; to?: string; more?: string }>()
</script>

<template>
  <div class="mb-6 flex items-baseline gap-4 border-t border-rule pt-4">
    <span v-if="n" class="num text-xs text-mute">{{ n }}</span>
    <h2 class="text-xl font-black md:text-2xl">{{ title }}</h2>
    <slot />
    <RouterLink v-if="to" :to="to" class="m-link ms-auto text-sm">{{ more ?? 'همه' }} ←</RouterLink>
  </div>
</template>
