import { defineBlock } from '@templates/core'
import PromoStrip from './PromoStrip.vue'

export interface PromoSlide { text: string; tone: string }
export interface PromoStripProps { slides: PromoSlide[]; href: string; seconds: number }

export default defineBlock<PromoStripProps>({
  type: 'promo-strip',
  label: 'نوار پیشنهاد',
  description: 'نوار باریک زیر سربرگ که پیام‌ها را یکی‌یکی نشان می‌دهد؛ با شاخه‌های گل در دو سر.',
  category: 'cta',
  slots: ['header', 'page'],
  component: PromoStrip,
  settings: { spacing: 'none' },
  fields: [
    {
      key: 'slides', label: 'پیام‌ها', type: 'list', itemLabel: 'پیام', maxItems: 6,
      fields: [
        { key: 'text', label: 'متن', type: 'richtext' },
        { key: 'tone', label: 'رنگ', type: 'select', options: [{ label: 'انار', value: 'pomegranate' }, { label: 'سبز', value: 'green' }, { label: 'کرم', value: 'cream' }, { label: 'سرمه‌ای', value: 'navy' }] },
      ],
    },
    { key: 'href', label: 'لینک', type: 'link' },
    { key: 'seconds', label: 'مکث هر پیام (ثانیه)', type: 'number', min: 2, max: 12 },
  ],
  defaults: {
    slides: [
      { text: 'جشنوارهٔ یلدا؛ **۳۰٪ تخفیف** مشاورهٔ اول', tone: 'pomegranate' },
      { text: 'پروندهٔ تحصیلی پاییز، **قسطی و بدون سود**', tone: 'green' },
      { text: 'تا پایان دی، **ارزیابی رایگان** برای همهٔ کشورها', tone: 'cream' },
    ],
    href: '/reservation',
    seconds: 4,
  },
})
