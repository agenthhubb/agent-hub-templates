import type { Component } from 'vue'
import CompareScene from './CompareScene.vue'
import FilterScene from './FilterScene.vue'
import InvoiceScene from './InvoiceScene.vue'
import LoginScene from './LoginScene.vue'
import MenuScene from './MenuScene.vue'
import OptionScene from './OptionScene.vue'
import SearchScene from './SearchScene.vue'
import StoryScene from './StoryScene.vue'
import TicketScene from './TicketScene.vue'
import TrackScene from './TrackScene.vue'

/** Animated stand-ins for the tutorial videos. Every scene runs for SCENE_SECONDS and takes the time as `t`. */
export const SCENE_SECONDS = 9
export const scenes: Record<string, { label: string; component: Component }> = {
  search: { label: 'جست‌وجوی زنده', component: SearchScene },
  login: { label: 'ورود با پیامک', component: LoginScene },
  menu: { label: 'منوی بزرگ', component: MenuScene },
  story: { label: 'استوری', component: StoryScene },
  ticket: { label: 'تیکت', component: TicketScene },
  invoice: { label: 'چاپ فاکتور', component: InvoiceScene },
  track: { label: 'پیگیری سفارش', component: TrackScene },
  option: { label: 'رنگ و اندازه', component: OptionScene },
  compare: { label: 'مقایسه', component: CompareScene },
  filter: { label: 'فیلتر', component: FilterScene },
}
