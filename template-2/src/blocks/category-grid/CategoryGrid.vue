<script setup lang="ts">
import { SmartLink } from '@templates/core'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { CategoryGridProps } from '.'

defineProps<CategoryGridProps>()
</script>

<template>
  <section class="page-container">
    <SectionTitle :title="title" />
    <ul class="mt-6 grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 md:mt-8 lg:grid-cols-6 xl:gap-x-8">
      <li v-for="item in items" :key="item.label">
        <SmartLink :to="item.href" class="group block text-center">
          <span class="relative block aspect-square rounded-tile bg-mist transition-colors duration-300 group-hover:bg-primary-pale">
            <img :src="item.image" :alt="item.label" loading="lazy" class="absolute inset-[12%] size-[76%] object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105" />
          </span>
          <span class="mt-3 block text-[13px] font-medium md:text-[15px] xl:text-[16px]">{{ item.label }}</span>
        </SmartLink>
      </li>
    </ul>
  </section>
</template>
