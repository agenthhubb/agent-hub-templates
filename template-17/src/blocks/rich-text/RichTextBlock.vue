<script setup lang="ts">
import { ProseText } from '@templates/core'
import type { RichTextProps } from '.'
defineProps<RichTextProps>()
</script>

<template>
  <section class="wrap"><h1 v-if="title" class="mb-8 text-[1.8rem] font-black md:text-[2.4rem]">{{ title }}</h1><ProseText :text="text" class="prose-fa max-w-190 [&>h2:first-child]:mt-0" /></section>
</template>
