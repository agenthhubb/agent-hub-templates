import { defineBlock } from '@templates/core'
import ServicesStrip from './ServicesStrip.vue'

export interface ServiceItem {
  icon: 'award' | 'lock' | 'refund' | 'delivery' | 'support' | 'shield'
  title: string
  text: string
}

export interface ServicesStripProps {
  title: string
  items: ServiceItem[]
  /** item shown open before the visitor hovers (0-based) */
  activeIndex: number
}

const iconOptions = [
  { label: 'ضمانت اصالت', value: 'award' },
  { label: 'پرداخت امن', value: 'lock' },
  { label: 'بازگشت وجه', value: 'refund' },
  { label: 'ارسال سریع', value: 'delivery' },
  { label: 'پشتیبانی', value: 'support' },
  { label: 'گارانتی', value: 'shield' },
]

export default defineBlock<ServicesStripProps>({
  type: 'services-strip',
  label: 'نوار خدمات',
  description: 'نوار زرد با دایره‌های خدمات که با نگه‌داشتن نشانگر باز می‌شوند.',
  category: 'content',
  component: ServicesStrip,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'برای پررنگ کردن: **کلمه**' },
    {
      key: 'items',
      label: 'خدمات',
      type: 'list',
      itemLabel: 'خدمت',
      maxItems: 4,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: iconOptions },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
      ],
    },
    { key: 'activeIndex', label: 'مورد باز پیش‌فرض', type: 'number', min: 0, max: 3 },
  ],
  defaults: {
    title: '**خدمات** آی شاپ',
    items: [
      { icon: 'award', title: 'ضمانت اصالت', text: 'تمام محصولات با ضمانت اصالت و سلامت فیزیکی' },
      { icon: 'lock', title: 'پرداخت امن', text: 'پرداخت از طریق درگاه‌های معتبر بانکی' },
      { icon: 'refund', title: 'بازگشت وجه', text: 'بـــازگشت وجه در کمتر از یک روز به حساب بانـــکیتان' },
      { icon: 'delivery', title: 'ارسال سریع', text: 'ارسال به سراسر کشور در کمتر از ۴۸ ساعت' },
    ],
    activeIndex: 2,
  },
})
