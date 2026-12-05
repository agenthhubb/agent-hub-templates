<script setup lang="ts">
import { RichText, SmartLink, useCatalog } from '@templates/core'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { PageHeaderProps } from '.'

const props = defineProps<PageHeaderProps>()
const route = useRoute()
const catalog = useCatalog()

const category = computed(() =>
  props.categoryTitle ? catalog.value.categories.find((c) => c.slug === route.params.category) : undefined,
)
const heading = computed(() => (category.value ? `**${category.value.title}**` : props.title))
const crumb = computed(() => (category.value ? category.value.title : props.title.replace(/\*\*/g, '')))
</script>

<template>
  <section class="page-container">
    <div class="relative isolate overflow-hidden rounded-panel bg-tint-soft px-6 py-10 text-center md:py-14">
      <SwirlRings class="absolute -top-64 -left-48 -z-10 w-[700px] text-primary/15" />
      <ThemeDonut class="absolute top-6 right-[8%] w-12 md:w-16" />
      <SparkleStar :size="18" twinkle class="absolute bottom-8 left-[12%] text-primary" />
      <nav class="flex justify-center text-[12px] text-ink-muted md:text-[13px]" aria-label="مسیر">
        <ol class="flex items-center gap-1.5">
          <li><SmartLink to="/" class="hover:text-ink">خانه</SmartLink></li>
          <li aria-hidden="true"><AppIcon name="chevron-left" :size="12" /></li>
          <li aria-current="page" class="text-ink/70">{{ crumb }}</li>
        </ol>
      </nav>
      <RichText as="h1" :text="heading" class="mt-4 text-[26px] font-medium md:text-[34px]" />
      <p v-if="subtitle" class="mx-auto mt-3 max-w-xl text-[13px] leading-[2] text-ink-muted md:text-[15px]">{{ subtitle }}</p>
    </div>
  </section>
</template>
