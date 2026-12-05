import { defineBlock } from '@templates/core'
import CtaBanner from './CtaBanner.vue'

export interface CtaBannerProps {
  title: string
  text: string
  features: string[]
  primary: { label: string; href: string }
  secondary: { label: string; href: string }
}

export default defineBlock<CtaBannerProps>({
  type: 'cta-banner',
  label: 'بنر دعوت به اقدام',
  description: 'پنل زرد با متن، ویژگی‌ها، دو دکمه و کارت تصویری (نوبت‌دهی، مشاوره…).',
  category: 'cta',
  component: CtaBanner,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'features', label: 'ویژگی‌ها', type: 'list', itemLabel: 'ویژگی', maxItems: 4, fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'primary.label', label: 'دکمهٔ اصلی — متن', type: 'text' },
    { key: 'primary.href', label: 'دکمهٔ اصلی — لینک', type: 'link' },
    { key: 'secondary.label', label: 'دکمهٔ دوم — متن', type: 'text' },
    { key: 'secondary.href', label: 'دکمهٔ دوم — لینک', type: 'link' },
  ],
  defaults: {
    title: '**نوبت** بینایی سنجی',
    text: 'معاینهٔ دقیق چشم با دستگاه‌های به‌روز و اپتومتریست‌های مجرب؛ نتیجه را همان روز بگیرید و عینک مناسب خودتان را بسازید.',
    features: ['معاینه رایگان با خرید عینک طبی', 'بدون نوبت در صف؛ رزرو آنلاین', 'تحویل عینک در کمتر از ۴۸ ساعت'],
    primary: { label: 'رزرو نوبت آنلاین', href: '#book' },
    secondary: { label: 'تماس تلفنی', href: 'tel:06133334444' },
  },
})
