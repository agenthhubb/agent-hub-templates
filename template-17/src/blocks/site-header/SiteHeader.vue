<script setup lang="ts">
import { RichText, SmartLink } from '@templates/core'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LoomBackdrop from '@/components/art/LoomBackdrop.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import ToastPill from '@/components/ui/ToastPill.vue'
import { useMode } from '@/composables/useMode'
import type { SiteHeaderProps } from '.'

defineProps<SiteHeaderProps>()
const { isLight, canSwitch, toggle, restore } = useMode()
const route = useRoute()
const lifted = ref(false)
const open = ref(false)
const sheet = ref<HTMLElement | null>(null)
const opener = ref<HTMLButtonElement | null>(null)

const onScroll = () => (lifted.value = window.scrollY > 8)
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
  if (event.key !== 'Tab' || !sheet.value) return
  const stops = [...sheet.value.querySelectorAll<HTMLElement>('a, button')]
  const edge = event.shiftKey ? stops[0] : stops.at(-1)
  if (document.activeElement !== edge) return
  event.preventDefault()
  ;(event.shiftKey ? stops.at(-1) : stops[0])?.focus()
}
watch(open, async (value) => {
  document.documentElement.style.overflow = value ? 'hidden' : ''
  if (value) {
    window.addEventListener('keydown', onKey)
    await nextTick()
    sheet.value?.querySelector<HTMLElement>('button')?.focus()
  } else {
    window.removeEventListener('keydown', onKey)
    opener.value?.focus({ preventScroll: true })
  }
})
watch(() => route.fullPath, () => (open.value = false))
onMounted(() => {
  restore()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="t17-header border-b transition-[background-color,border-color] duration-300" :class="lifted ? 'border-line bg-canvas/82 backdrop-blur-[14px]' : 'border-transparent'">
    <div class="wrap grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center gap-4">
      <SmartLink to="/" class="flex items-center gap-2 justify-self-start text-[1.05rem] font-extrabold"><img v-if="logo" :src="logo" alt="" class="size-9.5 rounded-[0.6875rem] object-contain" /><BrandMark v-else /><RichText :text="brand" /></SmartLink>
      <nav class="flex gap-7 text-[0.95rem] text-ink-muted max-lg:hidden" aria-label="منوی اصلی"><SmartLink v-for="l in links" :key="l.label" :to="l.href" class="transition-colors hover:text-ink">{{ l.label }}</SmartLink></nav>
      <div class="col-start-3 flex items-center gap-2 justify-self-end">
        <button v-if="modeSwitch && canSwitch" type="button" class="grid size-10.5 place-items-center rounded-xl border border-line transition-colors hover:border-accent hover:text-accent" :aria-label="isLight ? 'رفتن به حالت تیره' : 'رفتن به حالت روشن'" @click="toggle">
          <Transition name="spin" mode="out-in"><AppIcon :key="String(isLight)" :name="isLight ? 'moon' : 'sun'" :size="19" /></Transition>
        </button>
        <BtnLink v-if="ctaLabel" :to="ctaHref" :label="ctaLabel" class="max-lg:hidden" />
        <button ref="opener" type="button" class="grid size-10.5 place-items-center rounded-xl border border-line lg:hidden" aria-label="باز کردن منو" :aria-expanded="open" @click="open = true"><AppIcon name="menu" :size="19" /></button>
      </div>
    </div>
    <LoomBackdrop v-if="backdrop" />
    <ToastPill />
    <Teleport to="body">
      <Transition name="sheet">
        <div v-if="open" ref="sheet" class="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-7 overflow-y-auto bg-canvas py-20 text-center" role="dialog" aria-modal="true" aria-label="منو">
          <button type="button" class="absolute end-5 top-4 grid size-10.5 place-items-center rounded-xl border border-line" aria-label="بستن منو" @click="open = false"><AppIcon name="close" :size="19" /></button>
          <SmartLink v-for="(l, i) in links" :key="l.label" :to="l.href" class="sheet-row text-2xl font-extrabold" :style="{ animationDelay: `${i * 50 + 60}ms` }" @click="open = false">{{ l.label }}</SmartLink>
          <BtnLink v-if="ctaLabel" :to="ctaHref" :label="ctaLabel" class="sheet-row" :style="{ animationDelay: `${links.length * 50 + 60}ms` }" @click="open = false" />
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.25s; }
.sheet-leave-active { pointer-events: none; }
.sheet-enter-from, .sheet-leave-to { opacity: 0; }
.sheet-row { animation: rise 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
.spin-enter-active, .spin-leave-active { transition: transform 0.18s, opacity 0.18s; }
.spin-enter-from { transform: rotate(-60deg) scale(0.6); opacity: 0; }
.spin-leave-to { transform: rotate(60deg) scale(0.6); opacity: 0; }
</style>
