<script setup lang="ts">
import { RichText } from '@templates/core'
import PlaneTrail from '@/components/art/PlaneTrail.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import type { CtaPanelProps } from '.'

defineProps<CtaPanelProps>()
</script>

<template>
  <section class="inner">
    <div class="on-dark relative overflow-hidden rounded-panel bg-accent px-6 py-10 text-center text-on-accent md:py-12">
      <template v-if="plane"><PlaneTrail class="absolute start-8 top-1/2 w-40 -translate-y-1/2 text-primary opacity-60 max-lg:hidden" /><PlaneTrail class="absolute end-8 top-1/2 w-40 -translate-y-1/2 -scale-x-100 text-on-accent opacity-25 max-lg:hidden" /></template>
      <div class="relative mx-auto max-w-2xl"><h2 class="text-balance text-2xl leading-[1.6] font-extrabold md:text-[2rem]"><RichText :text="title" /></h2><p v-if="text" class="mt-3 leading-8 text-on-accent/80">{{ text }}</p><BtnLink v-if="buttonLabel" :to="buttonHref" :label="buttonLabel" :icon="icon" class="mt-6" /></div>
    </div>
  </section>
</template>
