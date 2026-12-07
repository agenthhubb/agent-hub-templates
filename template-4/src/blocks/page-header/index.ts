import { defineBlock } from '@templates/core'
import PageHeader from './PageHeader.vue'

export interface PageHeaderProps {
  title: string
  subtitle: string
  /** on /shop/:category, show the category's name as the title */
  categoryTitle: boolean
}

export default defineBlock<PageHeaderProps>({
  type: 'page-header',
  label: 'سرصفحه',
  description: 'مسیر (بردکرامب)، عنوان و توضیح کوتاه برای صفحه‌های داخلی.',
  category: 'layout',
  component: PageHeader,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ رنگی: **کلمه**' },
    { key: 'subtitle', label: 'زیرعنوان', type: 'textarea' },
    { key: 'categoryTitle', label: 'عنوان از دسته‌بندی آدرس', type: 'boolean' },
  ],
  defaults: { title: 'فروشگاه کاج‌تک', subtitle: 'قطعات کامپیوتر، لپ‌تاپ، گیمینگ، صوتی و تجهیزات شبکه اصل؛ با گارانتی معتبر و ارسال سریع.', categoryTitle: true },
})
