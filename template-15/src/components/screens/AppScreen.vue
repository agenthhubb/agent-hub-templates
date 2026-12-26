<script setup lang="ts">
import { useElementSize, useSite } from '@templates/core'
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import AssistantScreen from './AssistantScreen.vue'
import DashboardScreen from './DashboardScreen.vue'
import InboxScreen from './InboxScreen.vue'

/**
 * The product's own interface, drawn in HTML at 1000×638 and scaled to the tablet.
 * It is an illustration (hidden from assistive tech); it follows the theme's primary colour.
 */
const props = defineProps<{ screen: string }>()
const { site } = useSite()
const box = ref<HTMLElement | null>(null)
const { width } = useElementSize(box)
const view = computed(() => ({ inbox: InboxScreen, assistant: AssistantScreen })[props.screen] ?? DashboardScreen)

const nav = [
  { title: '', items: [['chat', 'صندوق گفتگو'], ['dashboard', 'داشبورد']] },
  { title: 'تنظیمات', items: [['palette', 'ظاهر ابزارک'], ['users', 'اعضای تیم'], ['book', 'پایگاه دانش'], ['chart', 'گزارش‌ها'], ['shield', 'دسترسی‌ها']] },
  { title: 'اشتراک', items: [['card', 'صورت‌حساب'], ['rocket', 'ارتقای طرح']] },
  { title: 'اتصال‌ها', items: [['send', 'پیام‌رسان‌ها'], ['store', 'فروشگاه'], ['code', 'وب‌سرویس']] },
] as const
const current = computed(() => (props.screen === 'dashboard' ? 'dashboard' : props.screen === 'assistant' ? 'book' : 'chat'))
</script>

<template>
  <div ref="box" class="absolute inset-0 overflow-hidden" aria-hidden="true">
    <div class="screen absolute start-0 top-0 flex h-[638px] w-[1000px] origin-top-right text-[11px] leading-5 text-[#1c1c22]" :style="{ transform: `scale(${width / 1000})` }">
      <aside class="flex w-[178px] shrink-0 flex-col border-e border-black/6 bg-white px-4 py-4">
        <div class="mb-4 flex items-center justify-between"><BrandMark class="size-7" /><span class="flex items-center gap-1 rounded border border-primary/60 px-2 py-0.5 text-[10px] font-bold">{{ site.meta.name }}<AppIcon name="chevron-down" :size="10" /></span></div>
        <div v-for="g in nav" :key="g.title" class="mb-2">
          <p v-if="g.title" class="pt-1 pb-0.5 text-[9px] text-black/40">{{ g.title }}</p>
          <p v-for="[icon, label] in g.items" :key="label" class="flex h-[27px] items-center gap-2 border-b border-black/4 px-1.5" :class="icon === current && 'rounded-t border-primary! bg-primary/6 font-bold text-primary'"><AppIcon :name="icon" :size="13" />{{ label }}</p>
        </div>
        <p class="mt-auto flex items-center gap-2 px-1.5 text-black/45"><AppIcon name="help" :size="13" />پشتیبانی</p>
      </aside>
      <component :is="view" class="min-w-0 flex-1" />
    </div>
  </div>
</template>
