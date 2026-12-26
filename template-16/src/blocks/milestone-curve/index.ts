import { defineBlock } from '@templates/core'
import MilestoneCurve from './MilestoneCurve.vue'

export interface MilestoneCurveProps { title: string; items: Array<{ icon: string; year: string; title: string; text: string }> }

export default defineBlock<MilestoneCurveProps>({
  type: 'milestone-curve',
  label: 'مسیر ما',
  description: 'چهار ایستگاه روی یک خط موج‌دار که با رسیدن به آن کشیده می‌شود.',
  category: 'content',
  component: MilestoneCurve,
  settings: { spacing: 'md' },
  fields: [{ key: 'title', label: 'عنوان', type: 'richtext' }, { key: 'items', label: 'ایستگاه‌ها', type: 'list', itemLabel: 'ایستگاه', maxItems: 4, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'year', label: 'سال', type: 'text' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'متن', type: 'text' }] }],
  defaults: {
    title: 'ده سال، چهار ایستگاه',
    items: [
      { icon: 'home', year: '۱۳۹۴', title: 'دفتر تهران', text: 'دو مشاور و پرونده‌های آلمان' },
      { icon: 'badge', year: '۱۳۹۷', title: 'مجوز رسمی', text: 'ثبت مؤسسه و قرارداد استاندارد' },
      { icon: 'globe', year: '۱۴۰۰', title: 'دفتر هامبورگ', text: 'همراهی پس از رسیدن به مقصد' },
      { icon: 'trophy', year: '۱۴۰۴', title: 'پروندهٔ هزارم', text: 'یک پرستار در شهر گراتس' },
    ],
  },
})
