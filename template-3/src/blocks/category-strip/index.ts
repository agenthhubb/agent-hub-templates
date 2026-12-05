import { defineBlock } from '@templates/core'
import CategoryStrip from './CategoryStrip.vue'

export interface CategoryStripProps {
  /** how many categories to show, in catalog order */
  limit: number
  viewAll: { label: string; href: string }
}

export default defineBlock<CategoryStripProps>({
  type: 'category-strip',
  label: 'نوار دسته‌بندی‌ها',
  description: 'دسته‌بندی‌ها با آیکون خطی و جداکننده، نشانگر قرمز زیر دستهٔ فعال و دکمهٔ «مشاهده همه».',
  category: 'commerce',
  component: CategoryStrip,
  settings: { spacing: 'md' },
  fields: [
    { key: 'limit', label: 'تعداد دسته‌ها', type: 'number', min: 2, max: 12 },
    { key: 'viewAll.label', label: 'متن دکمه', type: 'text', help: 'خالی = بدون دکمه' },
    { key: 'viewAll.href', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    limit: 7,
    viewAll: { label: 'مشاهده همه', href: '/shop' },
  },
})
