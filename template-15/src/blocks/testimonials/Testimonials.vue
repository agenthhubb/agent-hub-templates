<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { useInView } from '@/composables/useInView'
import type { TestimonialsProps } from '.'

const props = defineProps<TestimonialsProps>()
const root = ref<HTMLElement | null>(null)
const inView = useInView(root, { threshold: 0.3 })
const index = ref(0)
const held = ref(false)
const touched = ref(false)
const item = computed(() => props.items[index.value] ?? props.items[0])
const words = computed(() => item.value?.quote.split(/\s+/) ?? [])
let timer: ReturnType<typeof setTimeout> | undefined

const step = (by: number) => (index.value = (index.value + by + props.items.length) % props.items.length)
function press(by: number) {
  touched.value = true
  step(by)
}
watch([index, inView, held, () => props.seconds], () => {
  clearTimeout(timer)
  if (inView.value && !held.value && !touched.value && props.seconds > 0 && props.items.length > 1) timer = setTimeout(() => step(1), props.seconds * 1000)
}, { immediate: true })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="border-b border-line">
    <div ref="root" class="rail relative px-5 py-12 md:px-8 md:py-20" role="group" aria-roledescription="carousel" aria-label="نظر مشتریان" @mouseenter="held = true" @mouseleave="held = false" @focusin="held = true" @focusout="held = false">
      <i class="absolute -start-px top-12 h-20 w-0.5 bg-primary md:top-20 md:h-24" aria-hidden="true" />
      <div v-if="item" class="grid gap-8 md:grid-cols-[18rem_1fr]">
        <h2 class="text-balance text-[1.75rem] leading-[1.45] font-extrabold whitespace-pre-line md:text-[2.25rem]"><RichText :text="title" /></h2>
        <div class="flex min-h-[300px] flex-col justify-between gap-8 md:min-h-[260px]">
          <blockquote :key="index" class="text-[17px] leading-9 font-medium md:text-xl md:leading-10" :aria-live="touched ? 'polite' : 'off'">
            <template v-for="(w, i) in words" :key="i"><span class="inline-block" :class="inView && 'word'" :style="{ animationDelay: `${i * 28}ms` }">{{ w }}</span>{{ ' ' }}</template>
          </blockquote>
          <div class="flex items-center justify-between gap-4">
            <Transition name="author" mode="out-in">
              <div :key="index" class="flex items-center gap-4">
                <span class="grid size-14 shrink-0 place-items-center overflow-hidden rounded-box border border-line bg-white" :style="{ color: item.color }"><img v-if="item.image" :src="item.image" alt="" class="size-full object-contain" /><AppIcon v-else :name="item.icon" :size="28" /></span>
                <p><b class="block font-extrabold text-primary">{{ item.name }}</b><span class="text-sm text-ink-muted">{{ item.role }}</span></p>
              </div>
            </Transition>
            <div v-if="items.length > 1" class="flex gap-2">
              <button v-for="by in [-1, 1]" :key="by" type="button" class="grid size-11 place-items-center rounded-btn border border-line transition-colors hover:border-primary hover:text-primary" :aria-label="by < 0 ? 'نظر قبلی' : 'نظر بعدی'" @click="press(by)"><AppIcon :name="by < 0 ? 'chevron-right' : 'chevron-left'" :size="20" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.word { animation: t15-word 0.45s ease-out both; }
.author-enter-active, .author-leave-active { transition: opacity 0.25s, transform 0.25s; }
.author-enter-from { opacity: 0; transform: translateY(8px); }
.author-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
