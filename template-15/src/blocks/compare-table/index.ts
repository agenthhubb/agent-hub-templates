import { defineBlock } from '@templates/core'
import CompareTable from './CompareTable.vue'

export interface CompareTableProps {
  badge: string
  title: string
  firstColumn: string
  own: string
  ownBadge: string
  columns: string[]
  /** cells: one value per column, own first, separated by | — بله and خیر become icons */
  rows: Array<{ label: string; cells: string }>
}

export default defineBlock<CompareTableProps>({
  type: 'compare-table',
  label: 'جدول مقایسه',
  description: 'مقایسه با ستون برجستهٔ خودتان؛ در موبایل افقی پیمایش می‌شود.',
  category: 'content',
  component: CompareTable,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'firstColumn', label: 'عنوان ستون اول', type: 'text' },
    { key: 'own', label: 'ستون برجسته', type: 'text' },
    { key: 'ownBadge', label: 'برچسب ستون برجسته', type: 'text' },
    { key: 'columns', label: 'ستون‌های دیگر', type: 'list', itemLabel: 'ستون', maxItems: 4, fields: [{ key: '', label: 'نام', type: 'text' }] },
    {
      key: 'rows', label: 'ردیف‌ها', type: 'list', itemLabel: 'ردیف',
      fields: [
        { key: 'label', label: 'ویژگی', type: 'text' },
        { key: 'cells', label: 'مقدارها', type: 'text', help: 'با | جدا کنید؛ اول ستون خودتان. «بله» و «خیر» آیکون می‌شوند' },
      ],
    },
  ],
  defaults: {
    badge: 'مقایسه',
    title: 'نوگپ در کنار **راه‌های دیگر**',
    firstColumn: 'ویژگی',
    own: 'نوگپ',
    ownBadge: 'پیشنهاد ما',
    columns: ['ابزارک خارجی', 'پیام‌رسان معمولی', 'تماس تلفنی'],
    rows: [
      { label: 'ربات پاسخ‌گوی فارسی', cells: 'بله|محدود|خیر|خیر' },
      { label: 'همیار اپراتور', cells: 'بله|بله|خیر|خیر' },
      { label: 'سرور داخل ایران', cells: 'بله|خیر|بستگی دارد|بله' },
      { label: 'پیام‌رسان‌ها در یک صندوق', cells: 'بله|محدود|خیر|خیر' },
      { label: 'پیشنهاد کالا در گفتگو', cells: 'بله|خیر|دستی|دستی' },
      { label: 'پرداخت ریالی و فاکتور رسمی', cells: 'بله|خیر|بله|بله' },
      { label: 'گزارش رضایت مشتری', cells: 'بله|بله|خیر|خیر' },
      { label: 'پشتیبانی فارسی', cells: 'هر روز هفته|خیر|خیر|ساعت اداری' },
    ],
  },
})
