<script setup lang="ts">
import SectionTitle from '@/components/ui/SectionTitle.vue'
import TailButton from '@/components/ui/TailButton.vue'
import type { AboutIntroProps } from '.'

defineProps<AboutIntroProps>()
</script>

<template>
  <section class="page-container">
    <div class="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
      <div>
        <p v-if="eyebrow" class="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1.5 text-[12px] font-bold text-badge md:text-[13px]">
          <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />{{ eyebrow }}
        </p>
        <SectionTitle :title="title" class="mt-3" />
        <p v-for="(p, i) in paragraphs" :key="i" class="mt-4 text-justify text-[13.5px] leading-[2.15] text-ink/75 md:text-[15px]">{{ p }}</p>
        <dl v-if="stats.length" class="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse rounded-card bg-mist px-3 py-4 text-center ring-1 ring-line">
            <dt class="mt-1 text-[11.5px] text-ink-muted md:text-[12px]">{{ s.label }}</dt>
            <dd class="text-[16px] font-black text-primary md:text-[19px]">{{ s.value }}</dd>
          </div>
        </dl>
        <TailButton v-if="cta.label && cta.href" class="mt-8" :label="cta.label" :href="cta.href" size="lg" />
      </div>
      <div class="overflow-hidden rounded-hero bg-mint ring-1 ring-mint-line">
        <img :src="image" alt="" loading="lazy" class="aspect-[4/3] w-full object-cover" />
      </div>
    </div>
  </section>
</template>
