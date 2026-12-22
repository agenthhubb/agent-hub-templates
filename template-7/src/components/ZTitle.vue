<script setup lang="ts">
import { ArrowUpLeft } from 'lucide-vue-next'

defineProps<{ title: string; eyebrow?: string; index?: string; to?: string; link?: string }>()
</script>

<template>
  <div class="mb-7 flex items-end justify-between gap-6">
    <div>
      <p v-if="eyebrow || index" class="eyebrow mb-2 flex items-center gap-2"><span v-if="index" class="text-ink">{{ index }}</span><span v-if="index" class="h-px w-6 bg-line" />{{ eyebrow }}</p>
      <h2 class="text-2xl font-black tracking-tight md:text-4xl">{{ title }}</h2>
    </div>
    <slot name="end">
      <RouterLink v-if="to" :to="to" class="group hidden items-center gap-1 text-sm font-bold md:flex">
        <span class="border-b-2 border-ink pb-0.5">{{ link ?? 'مشاهده همه' }}</span>
        <ArrowUpLeft class="size-4 transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
      </RouterLink>
    </slot>
  </div>
</template>
