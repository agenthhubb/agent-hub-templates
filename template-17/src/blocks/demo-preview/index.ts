import { defineBlock } from '@templates/core'
import DemoPreview from './DemoPreview.vue'

export interface DemoPreviewProps { backLabel: string; backHref: string; ctaLabel: string; ctaHref: string }

export default defineBlock<DemoPreviewProps>({
  type: 'demo-preview',
  label: 'پیش‌نمایش یک سایت',
  description: 'سایت آماده در اندازهٔ واقعی، با کلید رایانه، تبلت و موبایل. برای صفحه‌ای با نشانی ‎/demos/:slug.',
  category: 'media',
  component: DemoPreview,
  settings: { spacing: 'none' },
  fields: [
    { key: 'backLabel', label: 'متن بازگشت', type: 'text' },
    { key: 'backHref', label: 'لینک بازگشت', type: 'link' },
    { key: 'ctaLabel', label: 'متن دکمه', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: { backLabel: 'همهٔ سایت‌ها', backHref: '/#demos', ctaLabel: 'خرید قالب', ctaHref: '/buy' },
})
