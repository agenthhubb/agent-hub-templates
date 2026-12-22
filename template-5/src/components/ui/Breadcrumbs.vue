<script setup lang="ts">
import { SmartLink } from '@templates/core'
import AppIcon from './AppIcon.vue'
import MixedText from './MixedText.vue'

/** «صفحه اصلی › … › current» with grey chevrons, as on the product page of the design. */
defineProps<{ items: Array<{ label: string; href?: string }> }>()
</script>

<template>
  <nav class="text-[12.5px] text-ink/70 md:text-[13.5px]" aria-label="مسیر">
    <ol class="flex flex-wrap items-center gap-x-2.5 gap-y-1 md:gap-x-3">
      <li><SmartLink to="/" class="transition hover:text-primary">صفحه اصلی</SmartLink></li>
      <template v-for="(item, i) in items" :key="i">
        <li aria-hidden="true"><AppIcon name="chevron-left" :size="13" class="text-ink/55" /></li>
        <li v-if="item.href && i < items.length - 1"><SmartLink :to="item.href" class="transition hover:text-primary">{{ item.label }}</SmartLink></li>
        <li v-else class="line-clamp-1 font-medium text-heading" aria-current="page"><MixedText :text="item.label" /></li>
      </template>
    </ol>
  </nav>
</template>
