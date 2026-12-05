<script setup lang="ts">
import { SmartLink } from '@templates/core'
import type { SiteHeaderProps } from '.'

defineProps<SiteHeaderProps>()
</script>

<template>
  <header class="page-container flex h-20 items-center justify-between">
    <SmartLink to="/" class="flex items-center gap-3 font-black">
      <img :src="logo" alt="" class="size-9" />
      {{ brand }}
    </SmartLink>
    <nav class="flex gap-6 text-sm text-ink-muted">
      <SmartLink v-for="link in links" :key="link.label" :to="link.href" class="hover:text-ink">{{ link.label }}</SmartLink>
    </nav>
  </header>
</template>
