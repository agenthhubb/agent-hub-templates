<script setup lang="ts">
import { SmartLink } from '@templates/core'

/**
 * «مشاهده همه» / «مشاهده محصول» of the design: a green pill laid over a charcoal
 * one that sticks out at the end with a small white arrow. A link with `href`,
 * a button without it.
 */
withDefaults(defineProps<{ label: string; href?: string; size?: 'sm' | 'md' | 'lg'; type?: 'button' | 'submit' }>(), { href: undefined, size: 'md', type: 'button' })
</script>

<template>
  <component
    :is="href ? SmartLink : 'button'"
    :to="href"
    :type="href ? undefined : type"
    class="tail-button group shrink-0 whitespace-nowrap"
    :class="size === 'sm' ? 'h-8 text-[12px] md:h-9 md:text-[13px]' : size === 'md' ? 'h-9 text-[12.5px] md:h-10 md:text-[14px]' : 'h-11 text-[14px] md:h-12 md:text-[15px]'"
  >
    <span class="tail-button__face" :class="size === 'sm' ? 'px-5 md:px-7' : size === 'md' ? 'px-6 md:px-8' : 'px-7 md:px-9'">
      <slot name="icon" />
      {{ label }}
    </span>
    <svg class="tail-button__arrow" width="7" height="10" viewBox="0 0 7 10" aria-hidden="true"><path d="M6 1v8L1.2 5.6a.8.8 0 0 1 0-1.2Z" fill="currentColor" /></svg>
  </component>
</template>
