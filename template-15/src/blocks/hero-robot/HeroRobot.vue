<script setup lang="ts">
import { SmartLink } from '@templates/core'
import RobotScene from '@/components/robot/RobotScene.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { HeroRobotProps } from '.'

defineProps<HeroRobotProps>()
</script>

<template>
  <section class="border-b border-line">
    <div class="relative mx-auto flex max-w-[80rem] flex-col items-center gap-7 overflow-hidden border-x border-line px-4 pt-8 text-center md:pt-22">
      <!-- the two cut-corner shapes -->
      <svg viewBox="0 0 53 43" class="absolute end-3 top-32 z-1 h-[18px] w-[22px] fill-primary md:end-33 md:top-33 md:h-[39px] md:w-12" aria-hidden="true"><path d="M0 0h12l41 25v18H0Z" /></svg>
      <svg viewBox="0 0 53 43" class="absolute start-3 top-72 z-1 h-5 w-6 rotate-180 fill-highlight md:start-34 md:top-73 md:h-[30px] md:w-[37px]" aria-hidden="true"><path d="M0 0h12l41 25v18H0Z" /></svg>

      <h1 class="text-balance relative z-10 text-[2.125rem] leading-[1.35] font-extrabold md:text-[4.375rem] md:leading-[1.12]">
        {{ title }}<br /><span class="text-primary">{{ emphasis }}</span>
      </h1>
      <p class="relative z-10 max-w-2xl text-[17px] leading-8 font-medium text-ink-muted md:text-[19px]">{{ text }}</p>

      <ul class="relative z-10 grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        <li v-for="s in stats" :key="s.label" class="group flex flex-col items-center gap-2 rounded-xs border border-line bg-surface/80 p-4 backdrop-blur-sm transition duration-300 hover:border-primary/30 hover:shadow-lg">
          <AppIcon :name="s.icon" :size="24" class="text-primary transition-transform duration-300 group-hover:scale-110" />
          <span class="text-lg font-extrabold md:text-[22px] md:leading-8">{{ s.value }}</span>
          <span class="text-xs leading-5 text-ink-muted md:text-[13px]">{{ s.label }}</span>
        </li>
      </ul>

      <SmartLink v-if="buttonLabel" :to="buttonHref" class="ring-rainbow group z-10 flex h-14 items-center gap-2.5 px-6 text-[17px] font-bold text-white transition-transform duration-300 hover:scale-103">
        <AppIcon name="sparkles" :size="18" :stroke="1.6" class="transition-transform duration-300 group-hover:scale-130 group-hover:rotate-12" />
        {{ buttonLabel }}
      </SmartLink>

      <!-- stage: arc behind the head, dotted paper, and the hill the robot floats over -->
      <div class="relative z-1 h-[250px] w-full max-w-[600px] md:h-[400px]">
        <RobotScene v-if="showRobot" class="z-2 h-full" />
        <img v-else-if="image" :src="image" alt="" class="relative z-2 mx-auto h-full object-contain" />
      </div>
      <div class="absolute -bottom-24 size-[330px] rounded-full border-40 border-mist-strong/45 [clip-path:polygon(0_0,100%_0,50%_50%)] md:-bottom-[130px] md:size-[550px] md:border-75" aria-hidden="true" />
      <div class="paper-dots absolute bottom-0 h-40 w-full md:h-52" aria-hidden="true" />
      <div class="hill absolute size-[560px] translate-y-[72%] rounded-full md:-bottom-12 md:size-[950px] md:translate-y-[70%]" aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.hill {
  bottom: 0;
  background: radial-gradient(circle, var(--theme-canvas) 64%, color-mix(in srgb, var(--theme-ink) 17%, var(--theme-canvas)) 100%);
}
</style>
