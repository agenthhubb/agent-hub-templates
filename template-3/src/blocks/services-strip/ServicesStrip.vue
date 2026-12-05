<script setup lang="ts">
import type { ServicesStripProps } from '.'

defineProps<ServicesStripProps>()
</script>

<template>
  <section v-if="items.length" class="page-container">
    <ul class="grid grid-cols-2 gap-x-4 gap-y-8 min-[480px]:grid-cols-3 md:flex md:justify-around md:gap-6">
      <li v-for="s in items" :key="s.title" class="flex flex-col items-center text-center">
        <span class="relative isolate grid size-[68px] place-items-center md:size-[76px]">
          <span class="absolute top-0 -right-5 -z-10 size-[68px] rounded-full bg-mist md:-right-7 md:size-[76px]" aria-hidden="true" />
          <img :src="s.image" alt="" class="size-14 object-contain md:size-[66px]" loading="lazy" />
        </span>
        <span class="mt-3 text-[12px] font-medium md:mt-4 md:text-[14px]">{{ s.title }}</span>
      </li>
    </ul>
  </section>
</template>
