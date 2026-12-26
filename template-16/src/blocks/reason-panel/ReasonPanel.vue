<script setup lang="ts">
import { RichText } from '@templates/core'
import { ref } from 'vue'
import PlaneTrail from '@/components/art/PlaneTrail.vue'
import StoryPlayer from '@/components/media/StoryPlayer.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ModalLayer from '@/components/ui/ModalLayer.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import type { ReasonPanelProps } from '.'

defineProps<ReasonPanelProps>()
const open = ref(false)
</script>

<template>
  <section class="inner">
    <div class="relative grid items-center gap-x-14 gap-y-8 rounded-panel bg-mist p-5 md:p-10 lg:grid-cols-[1fr_28rem]">
      <div><h2 class="text-balance text-[1.5rem] leading-[1.6] font-extrabold md:text-[1.75rem]"><RichText :text="title" /></h2><ul class="mt-6 grid gap-6"><li v-for="r in items" :key="r.title" class="flex gap-4"><span class="grid size-12 shrink-0 place-items-center rounded-btn border border-gold-line bg-surface text-gold-ink"><AppIcon :name="r.icon" :size="23" /></span><div><h3 class="font-extrabold">{{ r.title }}</h3><p class="mt-1 text-sm leading-7 text-ink-muted">{{ r.text }}</p></div></li></ul></div>
      <div class="relative">
        <PlaneTrail class="absolute -top-16 start-2 w-36 text-gold-ink max-lg:hidden" />
        <button type="button" class="group relative block w-full overflow-hidden rounded-box text-start" :aria-label="`پخش: ${playLabel}`" @click="open = true"><PhotoBox :src="image" class="aspect-[4/3]" /><span class="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-[linear-gradient(transparent,rgb(0_0_0/.7))] p-5 pt-16 font-bold text-white"><i class="grid size-12 place-items-center rounded-full bg-primary text-on-primary transition-transform group-hover:scale-110"><AppIcon name="play" :size="21" class="translate-x-px fill-current" /></i>{{ playLabel }}</span></button>
      </div>
      <ModalLayer :open="open" :label="playLabel" @close="open = false"><StoryPlayer :video="video" :poster="image" :scenes="scenes" :label="playLabel" @close="open = false" /></ModalLayer>
    </div>
  </section>
</template>
