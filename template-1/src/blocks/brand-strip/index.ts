import { defineBlock } from '@templates/core'
import BrandStrip from './BrandStrip.vue'

export interface BrandStripProps {
  title: string
  viewAll: { label: string; href: string }
}

export default defineBlock<BrandStripProps>({
  type: 'brand-strip',
  label: 'برندها',
  description: 'ردیف لوگوی برندها (خاکستری، با هاور پررنگ می‌شود).',
  category: 'social',
  component: BrandStrip,
  settings: { surface: 'tint', spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'viewAll.label', label: 'متن «مشاهده همه»', type: 'text' },
    { key: 'viewAll.href', label: 'لینک «مشاهده همه»', type: 'link' },
  ],
  defaults: { title: 'براساس **برند عینک**', viewAll: { label: 'مشاهده همه', href: '/shop' } },
})
