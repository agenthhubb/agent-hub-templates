import { defineBlock } from '@templates/core'
import CompareTable from './CompareTable.vue'

export interface CompareTableProps {
  title: string
  emptyTitle: string
  emptyText: string
  emptyAction: { label: string; href: string }
}

export default defineBlock<CompareTableProps>({
  type: 'compare-table',
  label: 'مقایسهٔ کالاها',
  description: 'جدول مقایسهٔ تا ۴ کالا: قیمت، امتیاز، برند و همهٔ مشخصات، با افزودن و حذف کالا.',
  category: 'commerce',
  component: CompareTable,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'emptyTitle', label: 'عنوان حالت خالی', type: 'text' },
    { key: 'emptyText', label: 'متن حالت خالی', type: 'textarea' },
    { key: 'emptyAction.label', label: 'دکمهٔ حالت خالی', type: 'text' },
    { key: 'emptyAction.href', label: 'لینک دکمهٔ حالت خالی', type: 'link' },
  ],
  defaults: {
    title: 'مقایسهٔ کالاها',
    emptyTitle: 'کالایی برای مقایسه انتخاب نکرده‌اید',
    emptyText: 'در صفحهٔ هر محصول دکمهٔ «مقایسه» را بزنید؛ تا ۴ کالا را کنار هم ببینید.',
    emptyAction: { label: 'رفتن به گوشی‌ها', href: '/shop/mobile' },
  },
})
