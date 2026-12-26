<script setup lang="ts">
import { ProseText } from '@templates/core'
import type { RichTextProps } from '.'
defineProps<RichTextProps>()
</script>

<template>
  <section class="inner"><ProseText :text="text" class="prose-fa max-w-3xl [&>h2:first-child]:mt-0" /></section>
</template>
