import { defineBlock } from '@templates/core'
import StatBand from './StatBand.vue'

export interface StatBandProps { items: Array<{ value: string; label: string }> }

export default defineBlock<StatBandProps>({
  type: 'stat-band',
  label: 'نوار آمار',
  description: 'عددهایی که با رسیدن به صفحه بالا می‌روند.',
  category: 'content',
  component: StatBand,
  settings: { spacing: 'none' },
  fields: [{ key: 'items', label: 'عددها', type: 'list', itemLabel: 'عدد', maxItems: 4, fields: [{ key: 'value', label: 'عدد', type: 'text' }, { key: 'label', label: 'توضیح', type: 'text' }] }],
  defaults: {
    items: [
      { value: '۵۴', label: 'امکان داخلی' },
      { value: '۱۶', label: 'سایت آماده' },
      { value: '۱۰', label: 'ویدئوی آموزشی' },
      { value: '۳', label: 'پوستهٔ رنگی، هرکدام روز و شب' },
    ],
  },
})
