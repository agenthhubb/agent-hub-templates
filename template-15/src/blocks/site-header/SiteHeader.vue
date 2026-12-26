<script setup lang="ts">
import { SmartLink } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import { groupBy } from '@/composables/groupBy'
import MegaPanel from './parts/MegaPanel.vue'
import MenuRow from './parts/MenuRow.vue'
import type { SiteHeaderProps } from '.'

const props = defineProps<SiteHeaderProps>()
const route = useRoute()

const menus = computed(() =>
  [
    { id: 'product', label: props.productLabel },
    { id: 'solutions', label: props.solutionsLabel },
    { id: 'customers', label: props.customersLabel },
    { id: 'resources', label: props.resourcesLabel },
  ].filter((m) => m.label),
)

/* ── desktop: opens on hover after a beat, switches at once, closes with a little grace ── */
const root = ref<HTMLElement | null>(null)
const open = ref('')
const language = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let openedAt = 0

function show(id: string) {
  clearTimeout(timer)
  if (!open.value) openedAt = performance.now()
  open.value = id
  language.value = false
}
function enter(event: PointerEvent, id: string) {
  if (event.pointerType === 'touch') return
  clearTimeout(timer)
  if (open.value) show(id)
  else timer = setTimeout(() => show(id), 130)
}
function leave(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  clearTimeout(timer)
  timer = setTimeout(() => (open.value = ''), 180)
}
function press(id: string) {
  // the hover that came just before this click already opened it
  if (open.value === id && performance.now() - openedAt > 350) open.value = ''
  else show(id)
}

/* ── phones: a sheet with one open section at a time ── */
const sheet = ref(false)
const section = ref('')
const sheetSections = computed(() => {
  const all: Record<string, ReturnType<typeof groupBy<{ group: string; icon: string; title: string; text: string; href: string }>>> = {
    product: groupBy(props.productItems),
    solutions: groupBy(props.industries.map((i) => ({ group: props.solutionsTitle, icon: i.icon, title: i.title, text: '', href: i.href }))),
    customers: [
      { title: '', items: props.customerLinks.map((l) => ({ group: '', ...l })) },
      { title: 'داستان‌ها', items: props.stories.map((s) => ({ group: '', icon: s.icon, title: s.title, text: s.company, href: s.href })) },
    ],
    resources: groupBy(props.resourceItems),
  }
  return menus.value.map((m) => ({ ...m, groups: all[m.id] ?? [] }))
})
const menuButton = ref<HTMLButtonElement | null>(null)

function closeAll() {
  clearTimeout(timer)
  open.value = ''
  language.value = false
  sheet.value = false
}
function onKey(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  // keyboard focus goes back to the button that opened whatever is closing
  const trigger = sheet.value
    ? menuButton.value
    : root.value?.contains(document.activeElement) ? root.value.querySelector<HTMLElement>('button[aria-expanded="true"]') : null
  closeAll()
  if (trigger) nextTick(() => trigger.focus())
}
function onOutside(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) closeAll()
}
const wide = typeof window === 'undefined' ? null : window.matchMedia('(min-width: 80rem)')
const onWide = () => wide?.matches && (sheet.value = false)

watch(() => route.fullPath, closeAll)
watch(sheet, (on) => {
  document.documentElement.style.overflow = on ? 'hidden' : ''
  if (!on) section.value = ''
})
onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('pointerdown', onOutside)
  wide?.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('pointerdown', onOutside)
  wide?.removeEventListener('change', onWide)
})
</script>

<template>
  <header ref="root" class="t15-header relative border-b border-line bg-canvas">
    <Transition name="veil"><div v-if="open || sheet" class="veil fixed inset-x-0 bottom-0" @pointerdown="closeAll" /></Transition>

    <div class="relative mx-auto flex h-(--header-h) max-w-[80rem] items-center justify-between gap-4 border-x border-line bg-canvas px-5">
      <div class="flex h-full items-center gap-7">
        <SmartLink to="/" class="flex items-center gap-2.5" :aria-label="brand">
          <BrandMark :src="logo" class="size-9 xl:size-11" /><span class="text-[22px] font-black xl:text-[26px]">{{ brand }}</span>
        </SmartLink>

        <nav class="hidden h-full items-center xl:flex" aria-label="منوی اصلی" @pointerleave="leave">
          <button
            v-for="m in menus" :key="m.id" type="button" class="flex h-full items-center gap-1 px-3.5 text-[15px] font-medium transition-colors"
            :class="open === m.id ? 'bg-mist' : 'hover:bg-mist'" :aria-expanded="open === m.id" aria-controls="t15-mega" @pointerenter="enter($event, m.id)" @click="press(m.id)"
          >
            {{ m.label }}<AppIcon name="chevron-down" :size="16" class="transition-transform duration-300" :class="open === m.id && 'rotate-180'" />
          </button>
          <SmartLink v-for="l in links" :key="l.label" :to="l.href" class="flex h-full items-center px-3.5 text-[15px] font-medium transition-colors hover:bg-mist" @pointerenter="leave">{{ l.label }}</SmartLink>

          <Transition name="mega">
            <div v-if="open" id="t15-mega" class="absolute top-full z-10 pt-1.5" :class="open === 'product' ? 'start-0' : 'start-1/2 translate-x-1/2'" @pointerenter="show(open)">
              <div class="overflow-hidden rounded-btn border border-line bg-surface shadow-menu"><MegaPanel :key="open" :menu="open" :p="props" class="animate-[t15-rise_.18s_ease-out_both]" /></div>
            </div>
          </Transition>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <div v-if="languages.length > 1" class="relative">
          <button type="button" class="grid h-9 w-10 place-items-center rounded-btn transition-colors hover:bg-mist" :class="language && 'bg-mist'" aria-label="تغییر زبان" :aria-expanded="language" @click="language = !language; open = ''"><AppIcon name="globe" :size="19" /></button>
          <Transition name="mega">
            <ul v-if="language" class="absolute end-0 top-full z-20 mt-1.5 w-44 rounded-btn border border-line bg-surface p-1.5 shadow-menu">
              <li v-for="(l, i) in languages" :key="l.label">
                <SmartLink :to="l.href" class="flex h-10 items-center justify-between rounded-btn px-3 text-sm hover:bg-mist" :class="i === 0 && 'font-bold text-primary'" @click="language = false">{{ l.label }}<AppIcon v-if="i === 0" name="check" :size="16" /></SmartLink>
              </li>
            </ul>
          </Transition>
        </div>
        <SmartLink :to="loginHref" class="hidden h-11 items-center gap-2 rounded-btn px-3.5 text-[15px] font-medium transition-colors hover:bg-mist sm:flex">{{ loginLabel }}<AppIcon name="login" :size="17" class="order-first" /></SmartLink>
        <SmartLink :to="ctaHref" class="btn-bevel hidden h-11 items-center rounded-lg px-5 text-[15px] font-medium transition-opacity hover:opacity-90 sm:flex">{{ ctaLabel }}</SmartLink>
        <SmartLink :to="loginHref" class="btn-bevel flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium sm:hidden"><AppIcon name="login" :size="15" />{{ loginLabel }}</SmartLink>
        <button ref="menuButton" type="button" class="grid size-9 place-items-center xl:hidden" aria-label="منو" :aria-expanded="sheet" aria-controls="t15-sheet" @click="sheet = !sheet"><AppIcon :name="sheet ? 'close' : 'menu'" :size="26" /></button>
      </div>
    </div>

    <Transition name="sheet">
      <div v-if="sheet" id="t15-sheet" class="fixed inset-x-2 top-[calc(var(--header-h)+0.5rem)] bottom-2 z-10 flex flex-col overflow-hidden rounded-2xl bg-surface shadow-2xl xl:hidden">
        <div class="flex-1 overflow-y-auto overscroll-contain px-5 pt-3">
          <div v-for="m in sheetSections" :key="m.id" class="border-b border-line">
            <button type="button" class="flex h-16 w-full items-center justify-between text-lg font-medium" :class="section === m.id && 'text-primary'" :aria-expanded="section === m.id" @click="section = section === m.id ? '' : m.id">
              {{ m.label }}<AppIcon name="chevron-left" :size="18" class="transition-transform duration-300" :class="section === m.id && '-rotate-90'" />
            </button>
            <div class="grid transition-[grid-template-rows] duration-300" :class="section === m.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
              <div class="overflow-hidden" :inert="section !== m.id">
                <div v-for="g in m.groups" :key="g.title" class="pb-4"><p v-if="g.title" class="px-2 pb-2 text-[13px] font-bold text-ink-muted">{{ g.title }}</p><MenuRow v-for="item in g.items" :key="item.title" :icon="item.icon" :title="item.title" :text="item.text" :href="item.href" /></div>
              </div>
            </div>
          </div>
          <SmartLink v-for="l in links" :key="l.label" :to="l.href" class="flex h-16 items-center border-b border-line text-lg font-medium">{{ l.label }}</SmartLink>
          <a v-if="phone" :href="`tel:${phone.replace(/\s/g, '')}`" class="flex items-center justify-center gap-2 py-6 font-bold" dir="ltr"><AppIcon name="phone" :size="18" />{{ phone }}</a>
        </div>
        <SmartLink :to="ctaHref" class="btn-bevel flex h-16 shrink-0 items-center justify-center gap-2 text-[17px] font-medium"><AppIcon name="user-plus" :size="19" />{{ ctaLabel }}</SmartLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.veil { top: var(--header-h); background: linear-gradient(rgb(28 9 32 / 0.05), rgb(28 9 32 / 0.13) 52%, rgb(28 9 32 / 0.24)); backdrop-filter: blur(1.5px); }
.veil-enter-active, .veil-leave-active { transition: opacity 0.16s ease-out; }
.veil-enter-from, .veil-leave-to { opacity: 0; }
.mega-enter-active, .mega-leave-active { transition: opacity 0.16s ease-out; }
.mega-enter-from, .mega-leave-to { opacity: 0; }
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.sheet-enter-from, .sheet-leave-to { opacity: 0; transform: translateY(-10px); }
@media (max-width: 79.99rem) { .veil { background: rgb(0 0 0 / 0.5); backdrop-filter: none; } }
</style>
