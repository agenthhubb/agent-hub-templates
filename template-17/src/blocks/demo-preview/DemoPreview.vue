<script setup lang="ts">
import { SmartLink, useDocumentTitle } from '@templates/core'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DemoSite from '@/components/demo/DemoSite.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import BtnLink from '@/components/ui/BtnLink.vue'
import { demos, findDemo } from '@/content/demos'
import type { DemoPreviewProps } from '.'

const props = defineProps<DemoPreviewProps>()
const route = useRoute()
const router = useRouter()
const slug = computed(() => route.params.slug as string | undefined)
const known = computed(() => !slug.value || !!findDemo(slug.value))
const spec = computed(() => findDemo(slug.value) ?? demos[0]!)
const place = computed(() => demos.indexOf(spec.value))
const beside = (step: number) => demos[(place.value + step + demos.length) % demos.length]!
useDocumentTitle(() => (slug.value ? (known.value ? `پیش‌نمایش ${spec.value.title}` : 'سایت پیدا نشد') : null))

const devices = [{ id: 'desktop', label: 'رایانه', width: '100%' }, { id: 'tablet', label: 'تبلت', width: '820px' }, { id: 'mobile', label: 'موبایل', width: '390px' }]
const device = ref('desktop')
const stage = ref<HTMLElement | null>(null)

/** the buy form opens with this site already chosen */
const buyHref = computed(() => (/^\/[^?#]*$/.test(props.ctaHref) ? `${props.ctaHref}?demo=${spec.value.slug}` : props.ctaHref))

/** On its own route the preview brings its own bar, so the site's header and footer step aside. */
watch(slug, async (value) => {
  document.documentElement.toggleAttribute('data-bare', !!value)
  await nextTick()
  stage.value?.scrollTo({ top: 0 })
}, { immediate: true })
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && slug.value) router.push(props.backHref || '/')
}
window.addEventListener('keydown', onKey)
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.removeAttribute('data-bare')
})
</script>

<template>
  <section class="flex h-dvh flex-col bg-band">
    <div class="flex h-17 shrink-0 items-center justify-between gap-3 border-b border-line bg-canvas px-4 md:px-6">
      <div class="flex min-w-0 items-center gap-3"><SmartLink to="/" aria-label="صفحهٔ اصلی"><BrandMark /></SmartLink><h1 class="truncate text-[0.95rem] font-extrabold md:text-base">{{ known ? spec.title : 'سایت پیدا نشد' }}</h1></div>
      <div v-if="known" class="flex rounded-xl border border-line p-1 max-md:hidden" role="group" aria-label="اندازهٔ نمایش"><button v-for="d in devices" :key="d.id" type="button" class="grid h-9 w-12 place-items-center rounded-lg transition-colors" :class="device === d.id ? 'bg-primary text-on-primary' : 'text-ink-muted hover:text-ink'" :aria-label="d.label" :aria-pressed="device === d.id" @click="device = d.id"><AppIcon :name="d.id" :size="18" /></button></div>
      <div class="flex items-center gap-2">
        <template v-if="known"><SmartLink :to="`/demos/${beside(-1).slug}`" class="grid size-10.5 place-items-center rounded-xl border border-line hover:border-accent max-sm:hidden" :aria-label="`قبلی: ${beside(-1).title}`"><AppIcon name="arrow-left" :size="18" class="rotate-180" /></SmartLink><SmartLink :to="`/demos/${beside(1).slug}`" class="grid size-10.5 place-items-center rounded-xl border border-line hover:border-accent" :aria-label="`بعدی: ${beside(1).title}`"><AppIcon name="arrow-left" :size="18" /></SmartLink></template>
        <BtnLink v-if="ctaLabel" :to="buyHref" :label="ctaLabel" icon="" class="!min-h-10.5 max-sm:!px-3 max-sm:!text-sm" />
        <SmartLink :to="backHref" class="grid size-10.5 place-items-center rounded-xl border border-line hover:border-accent" :aria-label="`بستن؛ ${backLabel}`"><AppIcon name="close" :size="18" /></SmartLink>
      </div>
    </div>
    <div v-if="known" ref="stage" class="min-h-0 flex-1 overflow-y-auto overscroll-contain" :class="device !== 'desktop' && 'md:py-6'" tabindex="0" :aria-label="`صفحهٔ ${spec.title}`">
      <div class="mx-auto max-w-full overflow-clip transition-[width,border-radius] duration-500 ease-out" :class="device !== 'desktop' && 'md:rounded-[1.75rem] md:ring-8 md:ring-ink/12'" :style="{ width: devices.find((d) => d.id === device)!.width }"><DemoSite :key="spec.slug" :spec="spec" live /></div>
    </div>
    <div v-else class="grid flex-1 place-items-center px-6 text-center"><div><p class="text-xl font-extrabold">چنین سایتی در گالری نیست.</p><p class="mt-2 mb-6 text-ink-muted">شاید نشانی عوض شده باشد.</p><BtnLink :to="backHref" :label="backLabel" /></div></div>
  </section>
</template>
