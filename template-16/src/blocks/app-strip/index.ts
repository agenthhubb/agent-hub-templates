import { defineBlock } from '@templates/core'
import AppStrip from './AppStrip.vue'

export interface AppStripProps { title: string; text: string; buttons: Array<{ icon: string; label: string; href: string }> }

export default defineBlock<AppStripProps>({
  type: 'app-strip',
  label: 'نوار برنامه',
  description: 'نوار روشن با دکمه‌های دریافت برنامه یا هر فایل دیگر.',
  category: 'cta',
  component: AppStrip,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'متن', type: 'text' },
    { key: 'buttons', label: 'دکمه‌ها', type: 'list', itemLabel: 'دکمه', maxItems: 3, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'label', label: 'متن', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
  ],
  defaults: {
    title: 'پرونده در جیب شما',
    text: 'در برنامهٔ گذر می‌بینید پرونده کجاست، چه مدرکی مانده و قدم بعدی چه روزی است.',
    buttons: [{ icon: 'download', label: 'دریافت برنامهٔ گذر', href: '#' }],
  },
})
