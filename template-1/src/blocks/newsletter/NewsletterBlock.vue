<script setup lang="ts">
import { ref } from 'vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import type { NewsletterProps } from '.'

defineProps<NewsletterProps>()
const value = ref('')
const done = ref(false)

function submit() {
  if (!value.value.trim()) return
  // The builder wires this to the store's newsletter endpoint.
  done.value = true
  value.value = ''
}
</script>

<template>
  <section class="page-container">
    <div class="relative grid gap-6 overflow-hidden rounded-panel bg-tint-soft px-6 py-9 md:px-12 md:py-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-center xl:px-16">
      <ThemeDonut class="absolute -top-3 left-[46%] w-14 md:w-16" />
      <SparkleStar :size="18" twinkle class="absolute bottom-8 left-[8%] text-primary" />
      <div>
        <SectionHeading :title="title" />
        <p class="mt-4 max-w-lg text-[14px] leading-[2] text-ink-muted md:text-[15px]">{{ text }}</p>
      </div>
      <form class="relative" @submit.prevent="submit">
        <label class="sr-only" for="newsletter-input">{{ placeholder }}</label>
        <div class="flex h-14 items-center gap-2 rounded-full bg-surface p-1.5 ps-5 shadow-soft md:h-16">
          <AppIcon name="mail" :size="20" class="shrink-0 text-ink-muted" />
          <input
            id="newsletter-input"
            v-model="value"
            type="text"
            inputmode="email"
            :placeholder="placeholder"
            class="h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-ink-muted md:text-[15px]"
          />
          <button type="submit" class="h-full shrink-0 rounded-full bg-primary px-6 text-[14px] font-bold text-on-primary transition hover:brightness-[1.03] md:px-8 md:text-[15px]">
            {{ buttonLabel }}
          </button>
        </div>
        <p v-if="done" class="mt-3 flex items-center gap-2 text-[13px] font-medium text-accent" role="status">
          <AppIcon name="check" :size="18" /> {{ successMessage }}
        </p>
      </form>
    </div>
  </section>
</template>
