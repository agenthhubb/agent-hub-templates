<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import RobotFace from '@/components/robot/RobotFace.vue'
import TypingDots from '@/components/ui/TypingDots.vue'
import { useInView } from '@/composables/useInView'
import type { PersonaChatProps } from '.'
import PersonaFigure from './PersonaFigure.vue'

const props = defineProps<PersonaChatProps>()
const stage = ref<HTMLElement | null>(null)
const inView = useInView(stage, { threshold: 0.25 })
const index = ref(0)
/** 0 nobody, 1 asking, 2 question, 3 robot typing, 4 answer */
const phase = ref(0)
const item = computed(() => props.items[index.value])
const waits = [500, 1100, 1300, 1200, 3400]
let timer: ReturnType<typeof setTimeout> | undefined

function tick() {
  timer = setTimeout(() => {
    if (phase.value === 4) {
      phase.value = 0
      index.value = (index.value + 1) % Math.max(1, props.items.length)
    } else phase.value += 1
    tick()
  }, waits[phase.value])
}
watch(inView, (on) => {
  clearTimeout(timer)
  if (on) tick()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="border-b border-line">
    <div class="rail overflow-hidden">
      <div class="px-4 pt-12 text-center md:pt-20"><h2 class="text-balance text-[1.75rem] leading-[1.45] font-extrabold text-primary md:text-[2.25rem]">{{ title }}</h2><p class="mt-3 text-lg text-ink-muted md:text-[22px]">{{ text }}</p></div>
      <div ref="stage" class="paper-squares relative mt-10 flex h-[430px] items-end justify-around px-4 md:h-[560px] md:px-16" aria-hidden="true">
        <div v-for="(p, i) in items" :key="i" class="figure relative" :class="[`f${i}`, i === index ? 'is-on' : 'max-md:hidden']">
          <Transition name="bubble">
            <div v-if="i === index && phase > 0" class="talk absolute bottom-full start-1/2 mb-5 w-[18rem] translate-x-1/2 md:w-[21rem]">
              <p class="ms-auto w-fit max-w-full rounded-panel rounded-ee-none bg-primary px-4 py-2.5 text-[15px] leading-7 font-medium text-on-primary shadow-lift"><TypingDots v-if="phase === 1" class="py-2" /><template v-else>{{ item?.question }}</template></p>
              <Transition name="bubble">
                <div v-if="phase > 2" class="mt-3 flex items-end gap-2"><RobotFace head-only class="w-11 shrink-0" /><p class="rounded-panel rounded-es-none bg-[#111114] ring-1 ring-ink/25 px-4 py-2.5 text-[15px] leading-7 font-medium text-white shadow-lift"><TypingDots v-if="phase === 3" class="py-2" /><template v-else>{{ item?.answer }}</template></p></div>
              </Transition>
              <span class="absolute -bottom-3 end-0 flex size-2.5"><i class="absolute inset-0 animate-ping-soft rounded-full bg-primary" /><i class="size-2.5 rounded-full bg-primary" /></span>
            </div>
          </Transition>
          <img v-if="p.image" :src="p.image" alt="" class="h-full w-full object-contain object-bottom" />
          <PersonaFigure v-else :variant="i" class="t15-person h-full w-auto" />
        </div>
      </div>
      <ul class="sr-only"><li v-for="p in items" :key="p.question">سؤال: {{ p.question }} پاسخ: {{ p.answer }}</li></ul>
    </div>
  </section>
</template>

<style scoped>
/* on the dark theme an outline keeps black hair and trousers readable */
:global([data-theme="night"] .t15-person) { filter: drop-shadow(0 0 1px var(--theme-ink)) drop-shadow(0 0 0.5px var(--theme-ink)); }
.figure { height: 270px; }
@media (width >= 48rem) {
  .f0 { height: 350px; }
  .f1 { height: 315px; }
  .f2 { height: 365px; }
}
.bubble-enter-active, .bubble-leave-active { transition: opacity 0.3s, scale 0.3s; transform-origin: bottom; }
.bubble-enter-from, .bubble-leave-to { opacity: 0; scale: 0.92; }
</style>
