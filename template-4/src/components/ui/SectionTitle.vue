<script setup lang="ts">
import { RichText } from '@templates/core'
import { computed } from 'vue'

/**
 * Section title of the design: an orange bar at the start spanning both lines,
 * the first line heavy and deep green, the second (after a line break) lighter
 * and muted — "محصولات / شبکه و تجهیزات شبکه". `**word**` renders bold.
 * `eyebrow`: the first line is the small muted one and the second the heavy one
 * ("دسترسی فوری به همه / دسته بندی ها").
 * `onAccent`: white bar and text on the orange panel; `onDark`: orange bar, white text.
 */
const props = withDefaults(defineProps<{ title: string; as?: string; tone?: 'default' | 'onAccent' | 'onDark'; size?: 'md' | 'lg'; eyebrow?: boolean }>(), {
  as: 'h2',
  tone: 'default',
  size: 'lg',
  eyebrow: false,
})
const lines = computed(() => props.title.split('\n'))
const head = computed(() => (props.eyebrow ? lines.value.slice(1).join(' ') : lines.value[0]) ?? '')
const sub = computed(() => (props.eyebrow ? lines.value[0] : lines.value.slice(1).join(' ')) ?? '')
const headClass = computed(() => [
  props.tone === 'default' ? 'text-heading' : 'text-white',
  props.size === 'lg' ? 'text-[19px] md:text-[23px] xl:text-[26px]' : 'text-[17px] md:text-[20px] xl:text-[22px]',
])
const subClass = computed(() => [
  props.tone === 'default' ? 'text-ink/65' : 'text-white/85',
  props.eyebrow ? 'text-[12.5px] md:text-[14px]' : props.size === 'lg' ? 'text-[14px] md:text-[16px] xl:text-[18px]' : 'text-[13px] md:text-[15px] xl:text-[16px]',
])
</script>

<template>
  <component :is="as" class="relative flex shrink-0 flex-col justify-center ps-3.5 md:ps-4" :class="sub ? 'min-h-12 md:min-h-[3.6rem]' : 'min-h-8 md:min-h-10'">
    <span class="absolute inset-y-0.5 start-0 w-[5px] rounded-full md:w-[7px]" :class="tone === 'onAccent' ? 'bg-on-accent' : 'bg-accent'" aria-hidden="true" />
    <span v-if="eyebrow && sub" class="leading-[1.5]" :class="subClass">{{ sub }}</span>
    <RichText as="span" :text="head" class="leading-[1.4] font-black" :class="headClass" />
    <span v-if="!eyebrow && sub" class="leading-[1.5] font-normal" :class="subClass">{{ sub }}</span>
  </component>
</template>
