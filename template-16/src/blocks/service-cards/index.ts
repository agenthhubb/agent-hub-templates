import { defineBlock } from '@templates/core'
import ServiceCards from './ServiceCards.vue'

export interface ServiceItem { title: string; text: string; art: string; image: string; href: string }
export interface ServiceCardsProps { title: string; items: ServiceItem[] }

export default defineBlock<ServiceCardsProps>({
  type: 'service-cards',
  label: 'کارت‌های خدمات',
  description: 'چهار کارت با شیء حجیم در گوشه؛ در موبایل افقی می‌شوند.',
  category: 'content',
  component: ServiceCards,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    {
      key: 'items', label: 'خدمات', type: 'list', itemLabel: 'خدمت', maxItems: 8,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
        { key: 'art', label: 'طرح', type: 'select', options: [{ label: 'کلاه فارغ‌التحصیلی', value: 'cap' }, { label: 'کیف', value: 'case' }, { label: 'نمودار', value: 'bars' }, { label: 'گذرنامه', value: 'passport' }] },
        { key: 'image', label: 'تصویر دلخواه', type: 'image', help: 'به‌جای طرح نشان داده می‌شود' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    title: 'برای کدام مسیر آمده‌اید؟',
    items: [
      { title: 'مهاجرت تحصیلی', text: 'انتخاب رشته، گرفتن پذیرش و ویزای دانشجویی', art: 'cap', image: '', href: '/offers?kind=تحصیل' },
      { title: 'مهاجرت کاری', text: 'رزومه، معادل‌سازی مدرک و قرارداد کار', art: 'case', image: '', href: '/offers?kind=کار' },
      { title: 'سرمایه‌گذاری', text: 'ثبت شرکت، خرید ملک و اقامت با تمکن', art: 'bars', image: '', href: '/offers?kind=سرمایه‌گذاری' },
      { title: 'امور ویزا', text: 'پرونده‌های رد شده، ویزای کوتاه‌مدت و همراه', art: 'passport', image: '', href: '/cases' },
    ],
  },
})
