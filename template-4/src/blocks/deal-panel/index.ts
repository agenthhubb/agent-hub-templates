import { defineBlock, type CollectionQuery } from '@templates/core'
import DealPanel from './DealPanel.vue'

export interface DealPanelProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  /** label of the timer strip on every card */
  timerLabel: string
}

export default defineBlock<DealPanelProps>({
  type: 'deal-panel',
  label: 'پنل نارنجی تخفیف‌ها',
  description: 'پنل نارنجی با برچسب درصد و عنوان سفید؛ کارت‌های افقی محصول با زمان‌سنج «فروش ویژه» که از پایین پنل بیرون می‌زنند.',
  category: 'commerce',
  component: DealPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'timerLabel', label: 'متن زمان‌سنج', type: 'text' },
  ],
  defaults: {
    title: 'محصولات\nتخـفـیـف‌دار',
    viewMore: { label: 'مشاهده همه', href: '/shop?off=1&sort=discount' },
    collection: { source: 'tag', value: 'offer', limit: 6 },
    timerLabel: 'فروش ویژه',
  },
})
