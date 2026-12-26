<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import BrandMark from '@/components/ui/BrandMark.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import SocialIcon from '@/components/ui/SocialIcon.vue'
import type { SocialPanelProps } from '.'

defineProps<SocialPanelProps>()
</script>

<template>
  <section class="inner">
    <div class="on-dark relative grid overflow-hidden rounded-panel bg-accent text-on-accent md:min-h-90 md:grid-cols-[1fr_24rem]">
      <div class="relative z-1 flex flex-col items-start justify-center p-6 pt-9 max-md:items-center max-md:text-center md:p-12"><h2 class="text-balance text-2xl leading-[1.6] font-extrabold md:text-[2rem]"><RichText :text="title" /></h2><p class="mt-3 max-w-xl leading-8 text-on-accent/80">{{ text }}</p><SmartLink :to="href" class="mt-6 inline-flex h-12 items-center gap-2.5 rounded-btn bg-primary px-6 font-bold text-on-primary transition-[filter] hover:brightness-95"><SocialIcon :name="network" class="size-6" />{{ buttonLabel }}</SmartLink></div>
      <div class="relative h-80 md:h-auto" aria-hidden="true">
        <i v-for="n in 4" :key="n" class="absolute top-[46%] left-1/2 rounded-full border border-white/10" :style="{ width: `${n * 9 + 6}rem`, height: `${n * 9 + 6}rem`, translate: '-50% -50%' }" />
        <div class="absolute top-8 left-1/2 w-52 -translate-x-1/2 rounded-[1.9rem] border-[5px] border-[#101619] bg-white p-3 pb-10 text-[#263238] shadow-float">
          <i class="mx-auto block h-3.5 w-16 rounded-full bg-[#101619]" />
          <p class="mt-2 text-center text-[0.625rem] font-bold" dir="ltr">{{ handle }}</p>
          <div class="mt-2 flex items-center gap-2"><span class="grid size-12 shrink-0 place-items-center rounded-full bg-[#37474f] text-white ring-2 ring-primary ring-offset-2"><BrandMark class="size-7" /></span><div class="flex flex-1 justify-around text-center"><span v-for="s in stats" :key="s.label" class="text-[0.5rem] leading-4"><b class="block text-[0.625rem]">{{ s.value }}</b>{{ s.label }}</span></div></div>
          <p class="mt-2 text-[0.5625rem] font-bold">{{ bio }}</p><p class="mt-1.5 rounded-md bg-[#dfb048] py-1 text-center text-[0.5625rem] font-bold">دنبال کردن</p>
          <div class="mt-2 grid grid-cols-3 gap-0.5"><PhotoBox v-for="(p, i) in posts" :key="i" :src="p.image" class="aspect-square rounded-[3px]" /></div>
        </div>
      </div>
    </div>
  </section>
</template>
