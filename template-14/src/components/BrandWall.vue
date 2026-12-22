<script setup lang="ts">
import { brands } from '@templates/storefront'
</script>

<template>
  <section class="grid grid-cols-2 border-y border-line sm:grid-cols-4 lg:grid-cols-8">
    <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="grid h-24 place-items-center border-line text-center text-lg font-black tracking-wider text-muted transition odd:border-l hover:bg-surface hover:text-accent sm:border-l" dir="ltr">{{ b.en }}</RouterLink>
  </section>
</template>
