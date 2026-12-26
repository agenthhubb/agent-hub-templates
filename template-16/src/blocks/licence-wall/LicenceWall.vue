<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed, ref } from 'vue'
import CertificateArt from '@/components/art/CertificateArt.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ModalLayer from '@/components/ui/ModalLayer.vue'
import type { LicenceWallProps } from '.'

const props = defineProps<LicenceWallProps>()
const open = ref(-1)
const last = ref(0)
const shown = computed(() => props.items[open.value >= 0 ? open.value : last.value])
function show(i: number) {
  open.value = i
  last.value = i
}
</script>

<template>
  <section class="inner">
    <div class="grid items-center gap-x-12 gap-y-8 rounded-panel bg-mist p-6 md:p-10 lg:grid-cols-[17rem_1fr]">
      <div><h2 class="text-[1.5rem] font-extrabold md:text-[1.75rem]"><RichText :text="title" /></h2><p class="mt-2 leading-8 text-ink-muted">{{ text }}</p></div>
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-4"><li v-for="(l, i) in items" :key="l.title"><button type="button" class="group w-full text-center" @click="show(i)"><span class="block overflow-hidden rounded-[4px] shadow-card transition-transform duration-300 group-hover:-translate-y-1.5"><img v-if="l.image" :src="l.image" alt="" class="aspect-[5/7] w-full object-cover" loading="lazy" /><CertificateArt v-else class="block" /></span><span class="mt-3 block text-sm leading-6 font-bold">{{ l.title }}</span></button></li></ul>
    </div>
    <ModalLayer :open="open >= 0" :label="shown?.title ?? title" @close="open = -1"><figure v-if="shown" class="relative w-full max-w-sm rounded-card bg-surface p-4 text-center text-ink"><button type="button" class="absolute end-2 top-2 z-1 grid size-11 place-items-center rounded-full bg-surface shadow-card" aria-label="بستن" @click="open = -1"><AppIcon name="close" /></button><img v-if="shown.image" :src="shown.image" :alt="shown.title" class="w-full" /><CertificateArt v-else class="block" /><figcaption class="mt-3 font-extrabold">{{ shown.title }}<small class="mt-1 block font-normal text-ink-muted">{{ shown.text }}</small></figcaption></figure></ModalLayer>
  </section>
</template>
