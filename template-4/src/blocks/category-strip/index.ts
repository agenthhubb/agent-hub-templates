import { defineBlock } from '@templates/core'
import CategoryStrip from './CategoryStrip.vue'

export interface CategoryStripProps {
  /** two lines: a small lead-in, then the bold title */
  title: string
  /** how many categories to show, in catalog order */
  limit: number
  /** slug of the category drawn as selected (dark green); empty = none */
  highlight: string
}

export default defineBlock<CategoryStripProps>({
  type: 'category-strip',
  label: 'نوار دسته‌بندی‌ها',
  description: 'عنوان کنار نوار کرم با کاشی‌های مربعی دسته‌ها و فلش‌های جابه‌جایی؛ کاشی انتخاب‌شده سبز تیره است.',
  category: 'commerce',
  component: CategoryStrip,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط اول کوچک، خط دوم (پس از Enter) درشت' },
    { key: 'limit', label: 'تعداد دسته‌ها', type: 'number', min: 2, max: 12 },
    { key: 'highlight', label: 'دستهٔ برجسته (نامک)', type: 'text', help: 'مثل case؛ خالی = هیچ‌کدام' },
  ],
  defaults: {
    title: 'دسترسی فوری به همه\nدسـتـه بندی ها',
    limit: 12,
    highlight: 'case',
  },
})
