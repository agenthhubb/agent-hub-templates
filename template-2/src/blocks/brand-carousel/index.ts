import { defineBlock } from '@templates/core'
import BrandCarousel from './BrandCarousel.vue'

export interface BrandCarouselProps {
  title: string
  emphasis: string
  /** comma-separated brand ids; empty = every brand in the catalog */
  brandIds: string
}

export default defineBlock<BrandCarouselProps>({
  type: 'brand-carousel',
  label: 'خرید بر اساس برند',
  description: 'لوگوی برندها در یک ردیف لغزنده با فلش؛ هر لوگو فروشگاه را با همان برند فیلتر می‌کند.',
  category: 'commerce',
  component: BrandCarousel,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ رنگی: **کلمه**' },
    { key: 'emphasis', label: 'رنگ کلمهٔ رنگی', type: 'color', help: 'خالی = رنگ اصلی قالب' },
    { key: 'brandIds', label: 'برندها', type: 'text', help: 'شناسه‌ها با ویرگول؛ خالی = همه' },
  ],
  defaults: { title: 'خرید براساس **برند**', emphasis: '', brandIds: '' },
})
