import { defineBlock } from '@templates/core'
import ValueCards from './ValueCards.vue'

export interface ValueCardsProps { title: string; text: string; items: Array<{ icon: string; title: string; text: string }> }

export default defineBlock<ValueCardsProps>({
  type: 'value-cards',
  label: 'اصول کار',
  description: 'عنوان در یک سو و چهار کارت پله‌ای در سوی دیگر.',
  category: 'content',
  component: ValueCards,
  settings: { spacing: 'md' },
  fields: [{ key: 'title', label: 'عنوان', type: 'richtext' }, { key: 'text', label: 'توضیح', type: 'textarea' }, { key: 'items', label: 'اصل‌ها', type: 'list', itemLabel: 'اصل', maxItems: 6, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'متن', type: 'textarea' }] }],
  defaults: {
    title: 'چهار قولی که **در قرارداد هم هست**',
    text: 'این‌ها را روی دیوار ننوشته‌ایم؛ بندهای قرارداد شما هستند.',
    items: [
      { icon: 'file', title: 'هزینهٔ مکتوب', text: 'هیچ مبلغی بیرون از قرارداد گرفته نمی‌شود.' },
      { icon: 'clock', title: 'جواب تا یک روز', text: 'پیام شما بیشتر از یک روز کاری بی‌جواب نمی‌ماند.' },
      { icon: 'shield', title: 'مدارک محرمانه', text: 'پس از پایان پرونده، به خواست شما پاک می‌شود.' },
      { icon: 'handshake', title: 'امکان انصراف', text: 'هزینهٔ مرحله‌های انجام‌نشده برمی‌گردد.' },
    ],
  },
})
