<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import type { HeroBasicProps } from '.'

defineProps<HeroBasicProps>()
</script>

<template>
  <section class="page-container">
    <div class="rounded-panel bg-primary px-8 py-20 text-center text-on-primary">
      <RichText as="h1" :text="title" class="text-4xl md:text-5xl" />
      <p class="mx-auto mt-5 max-w-xl leading-8 opacity-80">{{ text }}</p>
      <SmartLink
        :to="cta.href"
        class="mt-8 inline-flex h-12 items-center rounded-control bg-accent px-6 font-bold text-on-accent"
      >
        {{ cta.label }}
      </SmartLink>
    </div>
  </section>
</template>
