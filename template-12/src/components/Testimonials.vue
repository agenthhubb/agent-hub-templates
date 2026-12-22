<script setup lang="ts">
import { Quote } from 'lucide-vue-next'
import { reviews } from '@templates/storefront'
import Stars from '@/components/Stars.vue'
</script>

<template>
  <section class="rounded-[2.5rem] bg-ink px-6 py-12 text-page md:px-12">
    <div class="text-center"><p class="text-xs font-bold text-primary">صدای مشتری‌ها</p><h2 class="mt-1 text-2xl font-black">از آرکا چی شنیدیم</h2></div>
    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <figure v-for="r in reviews.slice(0, 3)" :key="r.id" class="rounded-[1.5rem] bg-white/5 p-6 ring-1 ring-white/10">
        <Quote class="size-7 text-primary" />
        <blockquote class="mt-3 text-sm leading-8 opacity-80">{{ r.body }}</blockquote>
        <figcaption class="mt-4 flex items-center gap-3"><span class="grid size-10 place-items-center rounded-full bg-primary font-black text-white">{{ r.author.slice(0, 1) }}</span><span><b class="block text-sm">{{ r.author }}</b><Stars :value="r.rating" size="size-3" /></span></figcaption>
      </figure>
    </div>
  </section>
</template>
