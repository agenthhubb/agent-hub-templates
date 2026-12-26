<script setup lang="ts">
import { useElementSize } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { LogoMarqueeProps } from '.'

const props = defineProps<LogoMarqueeProps>()
const box = ref<HTMLElement | null>(null)
const strip = ref<HTMLElement | null>(null)
const { width: boxWidth } = useElementSize(box)
const { width: stripWidth } = useElementSize(strip)

/** enough copies to fill the width twice, so the loop never shows its seam */
const copies = computed(() => (stripWidth.value ? Math.max(2, Math.ceil(boxWidth.value / stripWidth.value) + 1) : 2))
const duration = computed(() => (stripWidth.value ? stripWidth.value / Math.max(10, props.speed) : 20))
</script>

<template>
  <section class="border-b border-line">
    <div class="mx-auto max-w-[80rem] border-x border-line">
      <div class="border-b border-line px-6 py-8 text-center md:px-10">
        <h2 class="text-balance text-xl font-extrabold md:text-[22px] md:leading-8">{{ title }}</h2>
        <p class="mt-2 text-sm text-ink-muted md:text-[15px]">{{ text }}</p>
      </div>
      <div ref="box" class="marquee relative overflow-hidden py-4" dir="ltr">
        <div class="track flex w-max" :style="{ animationDuration: `${duration}s`, '--shift': `${stripWidth}px` }">
          <ul v-for="n in copies" :key="n" :ref="(el) => { if (n === 1) strip = el as HTMLElement }" class="flex items-center" :aria-hidden="n > 1 || undefined">
            <li v-for="l in logos" :key="l.name" class="ps-10">
              <component :is="l.href ? 'a' : 'span'" :href="l.href || undefined" :tabindex="n > 1 ? -1 : undefined" class="flex h-14 items-center gap-2.5 opacity-70 transition duration-300 hover:scale-110 hover:opacity-100" :style="{ color: l.color }" dir="rtl">
                <img v-if="l.image" :src="l.image" :alt="l.name" class="h-full object-contain" />
                <template v-else><AppIcon :name="l.icon" :size="32" :stroke="2.2" /><b class="text-[26px] font-black whitespace-nowrap">{{ l.name }}</b></template>
              </component>
            </li>
          </ul>
        </div>
        <span class="fade start-0 bg-linear-to-r" /><span class="fade end-0 bg-linear-to-l" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.track { animation: slide linear infinite; }
.marquee:hover .track { animation-play-state: paused; }
.fade { position: absolute; inset-block: 0; width: clamp(48px, 16%, 240px); pointer-events: none; --tw-gradient-from: var(--theme-canvas); --tw-gradient-from-position: 20%; --tw-gradient-to: transparent; --tw-gradient-stops: var(--theme-canvas) 20%, transparent; }
@keyframes slide { from { transform: translate3d(calc(var(--shift) * -1), 0, 0); } to { transform: none; } }
</style>
