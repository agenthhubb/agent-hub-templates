import { defineBlock } from '@templates/core'
import BrandStrip from './BrandStrip.vue'

export interface BrandStripProps {
  title: string
  /** brand ids in display order, comma-separated; empty = the first `limit` brands with a logo */
  brands: string
  limit: number
}

export default defineBlock<BrandStripProps>({
  type: 'brand-strip',
  label: 'برندها',
  description: 'لوگوی برندها روی دایرهٔ خاکستری با نام برند زیر آن؛ هر برند به فهرست محصولات همان برند می‌رود.',
  category: 'commerce',
  component: BrandStrip,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان (برای صفحه‌خوان‌ها)', type: 'text' },
    { key: 'brands', label: 'برندها (شناسه)', type: 'text', help: 'مثل avanderm,capilar؛ خالی = به ترتیب فهرست برندها' },
    { key: 'limit', label: 'تعداد', type: 'number', min: 2, max: 10 },
  ],
  defaults: { title: 'برندهای داروخانه', brands: '', limit: 8 },
})
