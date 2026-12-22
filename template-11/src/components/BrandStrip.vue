<script setup lang="ts">
import { brands } from '@templates/storefront'
</script>

<template>
  <section class="grid grid-cols-4 gap-3 md:grid-cols-8">
    <RouterLink v-for="b in brands" :key="b.slug" :to="`/shop?brand=${b.slug}`" class="card grid h-20 place-items-center text-center transition hover:border-primary hover:text-primary">
      <div><p class="text-sm font-black" dir="ltr">{{ b.en }}</p><p class="text-[10px] text-muted">{{ b.title }}</p></div>
    </RouterLink>
  </section>
</template>
