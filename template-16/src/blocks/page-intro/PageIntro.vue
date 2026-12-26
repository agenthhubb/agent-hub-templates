<script setup lang="ts">
import { RichText } from '@templates/core'
import BreadCrumb from '@/components/ui/BreadCrumb.vue'
import type { PageIntroProps } from '.'

defineProps<PageIntroProps>()
</script>

<template>
  <section class="inner pt-3">
    <BreadCrumb v-if="crumb" :items="[{ label: 'خانه', href: '/' }, { label: crumb }]" />
    <h1 class="mt-3 text-balance text-[1.65rem] leading-[1.6] font-black md:text-[2.1rem]"><RichText :text="title" /></h1>
    <p v-if="text" class="mt-2 max-w-2xl leading-8 text-ink-muted">{{ text }}</p>
  </section>
</template>
