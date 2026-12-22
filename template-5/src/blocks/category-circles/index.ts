import { defineBlock } from '@templates/core'
import CategoryCircles from './CategoryCircles.vue'

export interface CategoryCirclesProps {
  title: string
  /** category ids in order; empty = the first eight top-level categories */
  categories: string
}

export default defineBlock<CategoryCirclesProps>({
  type: 'category-circles',
  label: 'دایره‌های دسته‌بندی',
  description: 'هشت دسته‌بندی در دایره‌های تصویری با حلقهٔ نعنایی و نام زیر هر دایره.',
  category: 'commerce',
  component: CategoryCircles,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان (برای صفحه‌خوان‌ها)', type: 'text' },
    { key: 'categories', label: 'شناسهٔ دسته‌ها', type: 'text', help: 'با ویرگول جدا کنید؛ خالی = هشت دستهٔ اصلی' },
  ],
  defaults: { title: 'دسته‌بندی محصولات', categories: '' },
})
