<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { AboutIntroProps } from '.'

defineProps<AboutIntroProps>()
</script>

<template>
  <section class="page-container">
    <div class="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
      <div>
        <p class="text-[13px] font-bold text-primary md:text-[14px]">{{ eyebrow }}</p>
        <RichText as="h2" :text="title" class="mt-2 text-[22px] leading-[1.7] font-black md:text-[30px]" style="--emphasis: var(--color-primary)" />
        <p v-for="(p, i) in paragraphs" :key="i" class="mt-4 text-justify text-[14px] leading-[2.15] text-ink/75 md:text-[15px]">{{ p }}</p>
        <dl class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          <div v-for="s in stats" :key="s.label" class="rounded-card bg-mist px-4 py-4 text-center">
            <dt class="sr-only">{{ s.label }}</dt>
            <dd class="text-[17px] font-black text-accent md:text-[19px]">{{ s.value }}</dd>
            <dd class="mt-1 text-[12px] text-ink-muted">{{ s.label }}</dd>
          </div>
        </dl>
        <SmartLink :to="cta.href" class="mt-8 inline-flex h-12 items-center gap-2 rounded-control bg-primary px-7 text-[14px] font-bold text-on-primary transition hover:brightness-95">
          {{ cta.label }} <AppIcon name="arrow-left" :size="18" />
        </SmartLink>
      </div>
      <div class="topo-lines relative grid aspect-[1.1] place-items-center overflow-hidden rounded-hero bg-primary" style="background-position: center">
        <span class="absolute inset-x-[12%] bottom-[10%] h-[30%] rounded-full bg-black/10 blur-2xl" aria-hidden="true" />
        <img :src="image" alt="" loading="lazy" class="animate-float relative w-[86%] drop-shadow-[0_30px_30px_rgba(60,0,10,0.35)]" />
      </div>
    </div>
  </section>
</template>
