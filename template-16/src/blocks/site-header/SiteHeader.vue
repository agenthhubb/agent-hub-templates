<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import CountryFlag from '@/components/ui/CountryFlag.vue'
import { groupBy } from '@/composables/groupBy'
import SiteSearch from './SiteSearch.vue'
import type { SiteHeaderProps } from '.'

const props = defineProps<SiteHeaderProps>()
const route = useRoute()
const root = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const sheetButton = ref<HTMLButtonElement | null>(null)
const tabButtons = ref<HTMLButtonElement[]>([])
const mega = ref(false)
const sheet = ref(false)
const search = ref(false)
const tab = ref(0)
const openGroup = ref('')
const groups = computed(() => groupBy(props.items.filter((i) => i.tab === props.tabs[tab.value]?.title)))
const isHere = (href: string) => !!href && (href === '/' ? route.path === '/' : route.path === href || route.path.startsWith(`${href}/`))

/* Desktop: opens on hover after a beat, closes with a little grace. */
let timer: ReturnType<typeof setTimeout> | undefined
let openedAt = 0
function openMega() {
  clearTimeout(timer)
  if (!mega.value) openedAt = performance.now()
  mega.value = true
}
function enter(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  clearTimeout(timer)
  if (!mega.value) timer = setTimeout(openMega, 130)
}
function leave(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  clearTimeout(timer)
  timer = setTimeout(() => (mega.value = false), 220)
}
function press() {
  // the hover that came just before this click already opened it
  if (mega.value && performance.now() - openedAt > 350) mega.value = false
  else openMega()
}
let tabTimer: ReturnType<typeof setTimeout> | undefined
/** a short wait, so a diagonal move towards the links does not switch tabs */
function hoverTab(event: PointerEvent, i: number) {
  if (event.pointerType === 'touch') return
  clearTimeout(tabTimer)
  tabTimer = setTimeout(() => (tab.value = i), 90)
}
function moveTab(step: number) {
  tab.value = (tab.value + step + props.tabs.length) % props.tabs.length
  nextTick(() => tabButtons.value[tab.value]?.focus())
}
function pickSheetTab(i: number) {
  tab.value = i
  openGroup.value = ''
}

function closeAll() {
  clearTimeout(timer)
  mega.value = false
  sheet.value = false
}
function onKey(event: KeyboardEvent) {
  if (event.key !== 'Escape' || search.value) return
  const trigger = sheet.value ? sheetButton.value : mega.value && root.value?.contains(document.activeElement) ? menuButton.value : null
  closeAll()
  if (trigger) nextTick(() => trigger.focus())
}
const onOutside = (event: PointerEvent) => { if (!root.value?.contains(event.target as Node)) closeAll() }
const onFocus = (event: FocusEvent) => { if (mega.value && !root.value?.contains(event.target as Node)) mega.value = false }
const wide = window.matchMedia('(min-width: 64rem)')
const onWide = () => { if (wide.matches) sheet.value = false }

watch(() => route.fullPath, closeAll)
watch(sheet, (on) => {
  document.documentElement.style.overflow = on ? 'hidden' : ''
  if (on) openGroup.value = groups.value[0]?.title ?? ''
})
onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('pointerdown', onOutside)
  window.addEventListener('focusin', onFocus)
  wide.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  clearTimeout(tabTimer)
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('pointerdown', onOutside)
  window.removeEventListener('focusin', onFocus)
  wide.removeEventListener('change', onWide)
})
</script>

<template>
  <header ref="root" class="t16-header t16-full relative border-b border-line-soft bg-surface">
    <div class="mx-auto flex h-(--header-h) max-w-[78rem] items-center gap-3 px-4 max-lg:justify-between lg:gap-6 xl:px-12">
      <button ref="sheetButton" type="button" class="-ms-2 grid size-11 place-items-center rounded-btn lg:hidden" :aria-expanded="sheet" aria-controls="t16-sheet" :aria-label="sheet ? 'بستن منو' : 'باز کردن منو'" @click="sheet = !sheet"><AppIcon :name="sheet ? 'close' : 'menu'" :size="26" /></button>
      <SmartLink to="/" class="flex shrink-0 items-center gap-2.5 max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2" :aria-label="`${brand}، صفحهٔ اصلی`">
        <BrandMark :src="logo" class="h-9 w-auto text-ink lg:h-12" /><span class="leading-none"><b class="block text-xl font-black lg:text-2xl">{{ brand }}</b><small class="mt-1 block text-[0.625rem] text-ink-muted lg:text-xs">{{ tagline }}</small></span>
      </SmartLink>

      <nav class="flex h-full items-center gap-1 max-lg:hidden xl:ms-3" aria-label="منوی اصلی">
        <button ref="menuButton" type="button" class="flex h-full items-center gap-1.5 px-2.5 font-bold transition-colors hover:text-gold-ink" :class="mega && 'text-gold-ink'" :aria-expanded="mega" aria-controls="t16-mega" @click="press" @pointerenter="enter" @pointerleave="leave">{{ menuLabel }}<AppIcon name="chevron-down" :size="17" class="transition-transform" :class="mega && 'rotate-180'" /></button>
        <SmartLink v-for="l in links" :key="l.label" :to="l.href" class="relative flex h-full items-center px-2.5 text-[0.9375rem] font-medium transition-colors hover:text-gold-ink" :class="isHere(l.href) && 'text-gold-ink after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-primary'" :aria-current="isHere(l.href) ? 'page' : undefined">{{ l.label }}</SmartLink>
      </nav>

      <div class="flex items-center gap-2 lg:ms-auto lg:gap-3">
        <SmartLink :to="loginHref" class="flex h-11 items-center gap-2 rounded-btn border border-line px-2.5 text-sm font-medium transition-colors hover:border-primary lg:h-12 lg:bg-mist xl:px-5" :aria-label="loginLabel"><AppIcon name="user" class="xl:hidden" /><span class="max-xl:hidden">{{ loginLabel }}</span></SmartLink>
        <button type="button" class="grid size-11 place-items-center rounded-btn border border-line transition-colors hover:border-primary lg:size-12 lg:bg-mist" aria-label="جست‌وجو" @click="closeAll(); search = true"><AppIcon name="search" /></button>
        <SmartLink :to="ctaHref" class="flex h-12 items-center gap-2.5 rounded-btn bg-primary px-5 font-bold text-on-primary transition-[filter] hover:brightness-95 max-lg:hidden"><AppIcon name="calendar" :size="22" />{{ ctaLabel }}</SmartLink>
      </div>
    </div>

    <Transition name="mega">
      <div v-if="mega" id="t16-mega" class="absolute inset-x-0 top-full mx-auto flex h-[33rem] max-h-[calc(100dvh-var(--header-h)-1.5rem)] max-w-[72rem] overflow-hidden rounded-b-box bg-surface shadow-float max-lg:hidden" @pointerenter="openMega" @pointerleave="leave">
        <div class="flex w-60 shrink-0 flex-col gap-1.5 overflow-y-auto bg-highlight p-4" role="tablist" aria-orientation="vertical" :aria-label="menuLabel">
          <button
            v-for="(t, i) in tabs" :id="`t16-tab-${i}`" :key="t.title" :ref="(el) => { if (el) tabButtons[i] = el as HTMLButtonElement }" type="button" role="tab" :aria-selected="tab === i" aria-controls="t16-panel" :tabindex="tab === i ? 0 : -1"
            class="flex h-13 items-center gap-3 rounded-btn border px-3.5 text-start text-[0.9375rem] transition-colors" :class="tab === i ? 'border-gold-line bg-surface font-bold' : 'border-transparent font-medium'"
            @click="tab = i" @pointerenter="hoverTab($event, i)" @keydown.down.prevent="moveTab(1)" @keydown.up.prevent="moveTab(-1)"
          ><AppIcon :name="t.icon" :size="21" :class="tab === i ? 'text-gold-ink' : 'text-ink-muted'" />{{ t.title }}</button>
        </div>
        <div id="t16-panel" class="grid flex-1 grid-cols-4 gap-x-3 overflow-y-auto p-7" role="tabpanel" :aria-labelledby="`t16-tab-${tab}`">
          <div v-for="g in groups" :key="g.title" class="min-w-0">
            <p class="mb-3 border-s-3 border-primary ps-2.5 font-bold text-gold-ink">{{ g.title }}</p>
            <ul><li v-for="i in g.items" :key="i.title"><SmartLink :to="i.href" class="flex items-center gap-2.5 rounded-btn px-2 py-2 text-sm transition-colors hover:bg-mist" @click="closeAll"><CountryFlag v-if="i.flag" :code="i.flag" :size="22" />{{ i.title }}</SmartLink></li></ul>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="sheet">
      <div v-if="sheet" id="t16-sheet" class="absolute inset-x-0 top-full flex h-[calc(100dvh-var(--header-h))] flex-col bg-surface lg:hidden">
        <div class="flex min-h-0 flex-1">
          <div class="flex w-[5.75rem] shrink-0 flex-col gap-1 overflow-y-auto bg-highlight p-1.5" role="group" :aria-label="menuLabel">
            <button v-for="(t, i) in tabs" :key="t.title" type="button" class="flex flex-col items-center gap-1.5 rounded-btn border px-1 py-3 text-center text-[0.6875rem] leading-5 font-medium" :class="tab === i ? 'border-gold-line bg-surface font-bold' : 'border-transparent'" :aria-pressed="tab === i" @click="pickSheetTab(i)"><AppIcon :name="t.icon" :size="22" :class="tab === i ? 'text-gold-ink' : 'text-ink-muted'" />{{ t.title }}</button>
          </div>
          <div class="min-w-0 flex-1 overflow-y-auto px-4 pb-6">
            <div v-for="g in groups" :key="tab + g.title" class="border-b border-line-soft">
              <button type="button" class="flex min-h-13 w-full items-center justify-between gap-2 text-start font-bold" :aria-expanded="openGroup === g.title" @click="openGroup = openGroup === g.title ? '' : g.title">{{ g.title }}<AppIcon name="chevron-down" :size="18" class="text-gold-ink transition-transform" :class="openGroup === g.title && 'rotate-180'" /></button>
              <div class="fold" :data-open="openGroup === g.title"><ul :inert="openGroup !== g.title"><li v-for="i in g.items" :key="i.title"><SmartLink :to="i.href" class="flex min-h-11 items-center gap-2.5 text-sm" @click="closeAll"><CountryFlag v-if="i.flag" :code="i.flag" :size="22" />{{ i.title }}</SmartLink></li><li class="h-2" aria-hidden="true" /></ul></div>
            </div>
            <ul class="mt-4"><li v-for="l in links" :key="l.label"><SmartLink :to="l.href" class="flex min-h-11 items-center justify-between font-medium" @click="closeAll">{{ l.label }}<AppIcon name="chevron-left" :size="17" class="text-ink-muted" /></SmartLink></li></ul>
          </div>
        </div>
        <div class="border-t border-line-soft p-3"><SmartLink :to="ctaHref" class="flex h-12 items-center justify-center gap-2.5 rounded-btn bg-primary font-bold text-on-primary" @click="closeAll"><AppIcon name="calendar" :size="21" />{{ ctaLabel }}</SmartLink></div>
      </div>
    </Transition>
    <SiteSearch :open="search" :placeholder="searchPlaceholder" @close="search = false" />
  </header>
</template>

<style scoped>
.mega-enter-active, .mega-leave-active { transition: opacity 0.18s, transform 0.18s; }
.mega-enter-from, .mega-leave-to { opacity: 0; transform: translateY(-6px); }
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.2s, transform 0.2s; }
.sheet-enter-from, .sheet-leave-to { opacity: 0; transform: translateX(12px); }
</style>
