import { defineBlock } from '@templates/core'
import LicenceWall from './LicenceWall.vue'

export interface LicenceWallProps { title: string; text: string; items: Array<{ title: string; text: string; image: string }> }

export default defineBlock<LicenceWallProps>({
  type: 'licence-wall',
  label: 'مجوزها',
  description: 'تصویر مجوزها؛ با کلیک بزرگ می‌شوند.',
  category: 'social',
  component: LicenceWall,
  settings: { spacing: 'md' },
  fields: [{ key: 'title', label: 'عنوان', type: 'richtext' }, { key: 'text', label: 'توضیح', type: 'textarea' }, { key: 'items', label: 'مجوزها', type: 'list', itemLabel: 'مجوز', maxItems: 8, fields: [{ key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'شماره یا مرجع', type: 'text' }, { key: 'image', label: 'تصویر', type: 'image', help: 'خالی = برگهٔ نمونه' }] }],
  defaults: {
    title: 'مجوزها',
    text: 'شمارهٔ هر مجوز را می‌توانید از مرجع صادرکننده بپرسید. اینجا فعلاً برگهٔ نمونه گذاشته‌ایم.',
    items: [{ title: 'مجوز مؤسسهٔ اعزام دانشجو', text: 'شمارهٔ نمونه ۰۰۰۰', image: '' }, { title: 'پروانهٔ کاریابی بین‌المللی', text: 'شمارهٔ نمونه ۰۰۰۰', image: '' }, { title: 'ثبت شرکت', text: 'شمارهٔ نمونه ۰۰۰۰', image: '' }, { title: 'عضویت در اتاق بازرگانی', text: 'شمارهٔ نمونه ۰۰۰۰', image: '' }],
  },
})
