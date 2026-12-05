<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import { computed } from 'vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { ImageTextProps } from '.'

const props = defineProps<ImageTextProps>()
const paragraphs = computed(() => props.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean))
</script>

<template>
  <section class="page-container">
    <div class="grid items-center gap-10 lg:grid-cols-2 xl:gap-20">
      <div class="relative" :class="imageSide === 'end' && 'lg:order-2'">
        <ThemeDonut class="absolute -top-6 left-[10%] z-10 w-14 md:-top-9 md:w-20" />
        <div class="relative isolate grid aspect-[1.12] place-items-center overflow-hidden rounded-panel bg-primary p-8 md:p-12">
          <SwirlRings class="absolute -right-48 -bottom-56 -z-10 w-[720px] text-white/[0.12]" />
          <SparkleStar :size="22" twinkle class="absolute top-10 right-10 text-white" />
          <SparkleStar :size="12" class="absolute bottom-14 left-12 text-white/80" />
          <img :src="image" :alt="imageAlt" loading="lazy" class="w-full max-w-[460px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.14)]" />
        </div>
      </div>

      <div>
        <p v-if="eyebrow" class="inline-flex items-center gap-2 rounded-full bg-tint-soft px-4 py-1.5 text-[13px] font-bold text-primary-deep">
          <AppIcon name="sparkle" :size="14" /> {{ eyebrow }}
        </p>
        <RichText as="h2" :text="title" class="mt-4 text-[24px] leading-[1.6] font-medium md:text-[30px] xl:text-[36px]" />
        <p v-for="(p, i) in paragraphs" :key="i" class="mt-4 text-justify text-[14px] leading-[2.1] text-ink-muted md:text-[15px]">{{ p }}</p>
        <ul v-if="bullets.length" class="mt-6 grid gap-3 sm:grid-cols-2">
          <li v-for="b in bullets" :key="b" class="flex items-center gap-3 text-[14px] font-medium">
            <span class="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-on-primary"><AppIcon name="check" :size="15" /></span>
            {{ b }}
          </li>
        </ul>
        <dl v-if="stats.length" class="mt-8 grid grid-cols-3 gap-3 rounded-card bg-tint-soft p-4 md:p-5">
          <div v-for="s in stats" :key="s.label" class="text-center">
            <dt class="sr-only">{{ s.label }}</dt>
            <dd class="text-[18px] font-black md:text-[24px]">{{ s.value }}</dd>
            <dd class="mt-1 text-[12px] text-ink-muted md:text-[13px]">{{ s.label }}</dd>
          </div>
        </dl>
        <SmartLink v-if="cta.label" :to="cta.href" class="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-bold text-on-primary transition hover:shadow-card">
          {{ cta.label }} <AppIcon name="arrow-left" :size="18" />
        </SmartLink>
      </div>
    </div>
  </section>
</template>
