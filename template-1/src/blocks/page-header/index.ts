import { defineBlock } from '@templates/core'
import PageHeader from './PageHeader.vue'

export interface PageHeaderProps {
  title: string
  subtitle: string
  /** use the category from the URL (/shop/:category) as title when present */
  categoryTitle: boolean
}

export default defineBlock<PageHeaderProps>({
  type: 'page-header',
  label: 'سرصفحه',
  description: 'عنوان صفحه با مسیر (بردکرامب) برای صفحه‌های داخلی.',
  category: 'layout',
  component: PageHeader,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'subtitle', label: 'زیرعنوان', type: 'textarea' },
    { key: 'categoryTitle', label: 'عنوان از دسته‌بندی آدرس', type: 'boolean' },
  ],
  defaults: { title: '**فروشگاه** آی شاپ', subtitle: 'عینک آفتابی، عینک طبی، لنز و اکسسوری؛ با ضمانت اصالت و ارسال سریع.', categoryTitle: true },
})
