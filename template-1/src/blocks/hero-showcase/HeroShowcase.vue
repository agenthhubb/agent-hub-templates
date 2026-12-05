<script setup lang="ts">
import { SmartLink } from '@templates/core'
import ArcMark from '@/components/decor/ArcMark.vue'
import ShineMark from '@/components/decor/ShineMark.vue'
import SparkleStar from '@/components/decor/SparkleStar.vue'
import SwirlRings from '@/components/decor/SwirlRings.vue'
import ThemeDonut from '@/components/decor/ThemeDonut.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { HeroShowcaseProps } from '.'

defineProps<HeroShowcaseProps>()
</script>

<template>
  <section class="page-container pt-0 md:pt-2 xl:pt-[15px]">
    <div class="hero-grid">
      <!-- A · headline + person -->
      <div class="hero-a relative isolate overflow-hidden bg-primary text-on-primary">
        <SwirlRings class="absolute top-[38%] left-1/2 -z-10 w-[150%] -translate-x-1/2 text-white/[0.1] lg:w-[125%]" />
        <SparkleStar :size="28" twinkle class="absolute top-[54%] left-[19%] text-white" />
        <SparkleStar :size="17" twinkle class="absolute top-[40%] left-[83%] text-white [animation-delay:1.2s]" />
        <span class="absolute top-[25%] left-[11%] size-[7px] rounded-full bg-white" />
        <span class="absolute top-[63%] left-[77%] size-[6px] rounded-full bg-white/90" />
        <span class="absolute top-[83%] left-[87%] size-[10px] rounded-full bg-white" />
        <ArcMark class="absolute top-[10%] left-[20%] -rotate-[60deg] text-white" />

        <h1 class="relative mx-auto w-fit pt-9 text-center text-[34px] leading-[1.5] sm:text-[42px] md:pt-12 lg:text-[46px] xl:pt-[58px] xl:text-[52px]">
          <span class="block text-[0.89em] font-extrabold">{{ titleTop }}</span>
          <span class="relative block font-black">
            {{ titleBottom }}
            <svg
              viewBox="0 0 160 24"
              preserveAspectRatio="none"
              class="absolute -bottom-[0.2em] start-[-2%] h-[0.42em] w-[64%]"
              aria-hidden="true"
            >
              <path d="M3 9C42 4 104 3 157 21" fill="none" stroke="white" stroke-width="3.6" stroke-linecap="round" vector-effect="non-scaling-stroke" />
            </svg>
          </span>
        </h1>

        <img
          :src="image"
          :alt="imageAlt"
          class="absolute bottom-[-9%] left-1/2 w-[min(78%,330px)] -translate-x-1/2 sm:w-[min(60%,330px)] lg:bottom-[-10%] lg:w-[min(60%,352px)]"
          fetchpriority="high"
        />
      </div>

      <!-- B · promo card set into the yellow -->
      <div class="hero-b relative bg-primary">
        <SmartLink
          :to="promo.href"
          class="group relative flex h-full min-h-[150px] items-center gap-3 overflow-hidden rounded-promo bg-surface ps-6 pe-3 sm:min-h-[190px] sm:ps-9 lg:min-h-[236px] xl:ps-[50px] xl:pe-6"
        >
          <div class="relative z-10 min-w-0 flex-1">
            <p class="relative inline-block text-[18px] font-extrabold sm:text-[22px] xl:text-[24px]">
              {{ promo.title }}
              <ShineMark class="absolute -top-2.5 -end-3.5 text-ink" />
            </p>
            <p class="mt-1.5 text-[15px] text-ink/85 sm:text-[18px] xl:mt-2.5 xl:text-[21px]">{{ promo.subtitle }}</p>
            <span
              class="mt-4 grid size-10 place-items-center rounded-[14px] bg-accent text-on-accent transition-transform duration-200 group-hover:-translate-x-1 sm:mt-6 xl:mt-[26px] xl:size-[45px]"
              aria-hidden="true"
            >
              <AppIcon name="arrow-left" :size="20" />
            </span>
          </div>
          <img :src="promo.image" alt="" class="w-[46%] max-w-[210px] shrink-0 transition-transform duration-300 group-hover:-rotate-3 lg:w-[44%]" />
        </SmartLink>
        <ThemeDonut class="hero-donut absolute w-16 sm:w-20 xl:w-[86px]" />
      </div>

      <!-- C · stats + intro -->
      <div class="hero-c">
        <div class="relative flex items-center gap-3 rounded-[26px] bg-tint-soft px-4 py-3.5 sm:gap-5 sm:px-6 xl:h-[93px] xl:px-7">
          <span class="absolute -top-4 -right-3 text-[26px] xl:-top-[18px] xl:-right-4 xl:text-[30px]" aria-hidden="true">🎉</span>
          <div class="flex shrink-0 ps-1">
            <img
              v-for="(src, i) in avatars"
              :key="src + i"
              :src="src"
              alt=""
              class="-ms-3 size-9 rounded-full ring-[3px] ring-tint-soft first:ms-0 sm:size-11 xl:size-[46px]"
            />
          </div>
          <template v-for="(stat, i) in stats" :key="stat.label">
            <span v-if="i > 0" class="h-9 w-px shrink-0 bg-primary/70 sm:h-11" aria-hidden="true" />
            <div class="min-w-0">
              <p class="text-[18px] leading-none font-black sm:text-[22px] xl:text-[24px]" dir="ltr">{{ stat.value }}</p>
              <p class="mt-1.5 text-[11px] text-ink/80 sm:text-[13px] xl:text-[14px]">{{ stat.label }}</p>
            </div>
          </template>
        </div>
        <p class="mt-6 text-justify text-[13px] leading-[2.05] text-ink-muted sm:text-[14px] xl:mt-9 xl:text-[15px] xl:leading-[1.9]">
          {{ text }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-grid {
  --r: var(--radius-panel);
  --concave: calc(var(--radius-panel) * 0.85);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'a' 'b' 'c';
}

.hero-a {
  grid-area: a;
  min-height: clamp(360px, 105vw, 470px);
  border-start-start-radius: var(--r);
  border-start-end-radius: var(--r);
}

.hero-b {
  grid-area: b;
  padding: 0 14px 14px;
  border-end-start-radius: var(--r);
  border-end-end-radius: var(--r);
}

.hero-donut {
  top: -2.25rem;
  inset-inline-end: 1.25rem;
}

.hero-c {
  grid-area: c;
  padding-top: 2rem;
}

@media (width >= 40rem) {
  .hero-b {
    padding: 0 18px 18px;
  }
}

@media (width >= 64rem) {
  .hero-grid {
    grid-template-columns: minmax(0, 46fr) minmax(0, 54fr);
    grid-template-areas: 'b a' 'c a';
  }

  /* A: left column, square top corner where B joins it */
  .hero-a {
    min-height: 500px;
    border-start-start-radius: 0;
    border-start-end-radius: var(--r);
    border-end-start-radius: var(--r);
    border-end-end-radius: var(--r);
  }

  /* B: yellow frame around the promo card, open toward A */
  .hero-b {
    padding-block: 22px;
    padding-inline: 22px 0;
    border-start-start-radius: var(--r);
    border-start-end-radius: 0;
    border-end-start-radius: var(--r);
    border-end-end-radius: 0;
  }

  /* concave corner where the panel turns (below B, beside A) */
  .hero-b::after {
    content: '';
    position: absolute;
    top: 100%;
    inset-inline-end: 0;
    width: var(--concave);
    height: var(--concave);
    background: radial-gradient(circle at 100% 100%, transparent calc(var(--concave) - 0.5px), var(--color-primary) var(--concave));
    pointer-events: none;
  }

  .hero-donut {
    top: 56%;
    inset-inline-end: -3.25rem;
    z-index: 2;
  }

  .hero-c {
    padding-top: 2.5rem;
    padding-inline-end: 2.875rem;
  }
}

@media (width >= 80rem) {
  .hero-a {
    min-height: 573px;
  }
  .hero-b {
    padding-block: 25px;
    padding-inline: 23px 0;
  }
}

.hero-b:dir(ltr)::after {
  background: radial-gradient(circle at 0 100%, transparent calc(var(--concave) - 0.5px), var(--color-primary) var(--concave));
}
</style>
