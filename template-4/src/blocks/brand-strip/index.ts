import { defineBlock } from '@templates/core'
import BrandStrip from './BrandStrip.vue'

export interface BrandStripProps {
  title: string
  /** brand ids in display order, comma-separated; empty = the first `limit` brands */
  brands: string
  limit: number
  /** small line above each brand name */
  prefix: string
}

export default defineBlock<BrandStripProps>({
  type: 'brand-strip',
  label: 'برندهای منتخب',
  description: 'لوگوی برندها در دایره‌های کرم با نام برند و جداکنندهٔ باریک؛ هر برند به فهرست محصولات همان برند می‌رود.',
  category: 'commerce',
  component: BrandStrip,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'brands', label: 'برندها (شناسه)', type: 'text', help: 'مثل asus,lenovo,hp؛ خالی = به ترتیب فهرست برندها' },
    { key: 'limit', label: 'تعداد', type: 'number', min: 2, max: 10 },
    { key: 'prefix', label: 'متن بالای نام برند', type: 'text' },
  ],
  defaults: {
    title: 'برندهای منتخب\nکـاج‌تـک',
    brands: '',
    limit: 5,
    prefix: 'محصولات',
  },
})
