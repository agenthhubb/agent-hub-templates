<script setup lang="ts">
import { brands } from '@templates/storefront'
</script>

<template>
  <section class="-mx-4 overflow-hidden border-y border-line py-6 md:-mx-8">
    <div class="marquee flex w-max items-center gap-16">
      <template v-for="n in 2" :key="n">
        <RouterLink v-for="b in brands" :key="b.slug + n" :to="`/shop?brand=${b.slug}`" class="text-4xl font-black tracking-tighter text-muted/40 transition hover:text-ink md:text-6xl" dir="ltr" :aria-hidden="n === 2">{{ b.en }}</RouterLink>
      </template>
    </div>
  </section>
</template>
