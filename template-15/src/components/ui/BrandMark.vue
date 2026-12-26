<script setup lang="ts">
/** The placeholder logo: a speech bubble that looks back at you. `src` replaces it with the customer's own. */
defineProps<{ src?: string }>()
</script>

<template>
  <img v-if="src" :src="src" alt="" class="object-contain" />
  <svg v-else viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="10" class="fill-primary" />
    <path d="M13 10h22a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H24l-8.4 6.3c-.7.5-1.6 0-1.6-.8V33h-1a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5Z" class="fill-on-primary" />
    <rect x="17" y="16.5" width="4.4" height="10" rx="2.2" class="fill-primary" />
    <rect x="26.6" y="16.5" width="4.4" height="10" rx="2.2" class="fill-primary" />
  </svg>
</template>
