<script setup lang="ts">
import { RichText } from '@templates/core'
import { ref } from 'vue'
import StoryPlayer from '@/components/media/StoryPlayer.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import ModalLayer from '@/components/ui/ModalLayer.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { HeroVideoProps } from '.'

defineProps<HeroVideoProps>()
const open = ref(false)
</script>

<template>
  <section class="inner grid items-center gap-8 lg:grid-cols-[1fr_33.25rem] lg:gap-14">
    <div class="max-lg:text-center">
      <h1 class="text-balance text-[1.6rem] leading-[1.6] font-black md:text-[2.1rem]"><RichText :text="title" /></h1>
      <p class="mt-4 text-[0.9375rem] leading-8 text-ink-muted md:text-base md:leading-[2.1]">{{ text }}</p>
      <BtnLink v-if="buttonLabel" :to="buttonHref" :label="buttonLabel" tone="dark" class="mt-7" />
    </div>
    <div class="relative">
      <PhotoBox :src="image" :alt="imageAlt" eager class="aspect-[531/387] w-full rounded-card shadow-card" />
      <button v-if="video || scenes.length" type="button" class="group absolute inset-0 grid place-items-center rounded-card" :aria-label="`پخش: ${playLabel}`" @click="open = true">
        <span class="relative grid size-16 place-items-center rounded-full bg-primary text-on-primary transition-transform group-hover:scale-110 md:size-18"><i class="ring-pulse absolute inset-0 rounded-full border-2 border-primary" /><AppIcon name="play" :size="28" class="translate-x-0.5 fill-current" /></span>
        <span class="absolute inset-x-0 bottom-0 rounded-b-card bg-[linear-gradient(transparent,rgb(0_0_0/.6))] p-4 pt-12 text-start text-sm font-bold text-white">{{ playLabel }}</span>
      </button>
      <ModalLayer :open="open" :label="playLabel" @close="open = false"><StoryPlayer :video="video" :poster="image" :scenes="scenes" :label="playLabel" @close="open = false" /></ModalLayer>
    </div>
  </section>
</template>

<style scoped>
.ring-pulse { animation: ring 2.6s ease-out infinite; }
@keyframes ring { from { opacity: 0.8; transform: scale(1); } 70%, to { opacity: 0; transform: scale(1.7); } }
</style>
