import { defineBlock, type CollectionQuery } from '@templates/core'
import SpecialOffer from './SpecialOffer.vue'

export interface SpecialOfferProps {
  title: string
  text: string
  /** ISO date-time; empty = counts down to the end of today */
  endsAt: string
  collection: CollectionQuery
  viewAll: { label: string; href: string }
}

export default defineBlock<SpecialOfferProps>({
  type: 'special-offer',
  label: 'پیشنهاد ویژه (شمارش معکوس)',
  description: 'پنل زرد با شمارنده زمان و اسلایدر محصولات تخفیف‌دار.',
  category: 'commerce',
  component: SpecialOffer,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'endsAt', label: 'زمان پایان', type: 'text', help: 'مثل 2026-12-31T23:59 — خالی: پایان امروز' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'viewAll.label', label: 'متن «مشاهده همه»', type: 'text' },
    { key: 'viewAll.href', label: 'لینک «مشاهده همه»', type: 'link' },
  ],
  defaults: {
    title: '**پیشنهاد** ویژه',
    text: 'تخفیف‌های امروز آی شاپ؛ تا پایان زمان، قیمت‌ها ثابت می‌مانند.',
    endsAt: '',
    collection: { source: 'tag', value: 'sale', limit: 8 },
    viewAll: { label: 'همه تخفیف‌ها', href: '/shop' },
  },
})
