import { defineBlock, type CollectionQuery } from '@templates/core'
import SpecialSale from './SpecialSale.vue'

export interface SpecialSaleProps {
  title: string
  subtitle: string
  image: string
  collection: CollectionQuery
  offerTitle: string
  offerText: string
  /** ISO end date; empty = rolling countdown */
  endsAt: string
  cycleHours: number
  /** specs listed per product */
  specCount: number
  autoplay: number
}

export default defineBlock<SpecialSaleProps>({
  type: 'special-sale',
  label: 'فروش ویژه',
  description: 'کارت آبی «فروش ویژه» کنار اسلایدر محصول شگفت‌انگیز: رنگ‌ها، قیمت قبل و بعد، مشخصات و شمارش معکوس.',
  category: 'commerce',
  component: SpecialSale,
  fields: [
    { key: 'title', label: 'عنوان کارت', type: 'text' },
    { key: 'subtitle', label: 'زیرعنوان کارت', type: 'text' },
    { key: 'image', label: 'تصویر کارت', type: 'image' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'offerTitle', label: 'عنوان پیشنهاد', type: 'text' },
    { key: 'offerText', label: 'متن زیر عنوان پیشنهاد', type: 'text' },
    { key: 'endsAt', label: 'پایان پیشنهاد', type: 'text', help: 'تاریخ ISO؛ خالی = شمارش خودکار' },
    { key: 'cycleHours', label: 'دورهٔ شمارش خودکار (ساعت)', type: 'number', min: 1, max: 720 },
    { key: 'specCount', label: 'تعداد مشخصات', type: 'number', min: 0, max: 6 },
    { key: 'autoplay', label: 'پخش خودکار (ثانیه)', type: 'number', min: 0, max: 20 },
  ],
  defaults: {
    title: 'فروش ویژه',
    subtitle: 'تا دیر نشده بخر',
    image: '/media/offers/phones-pair.svg',
    collection: { source: 'tag', value: 'special', limit: 5 },
    offerTitle: 'پیشنهاد شگفت انگیز',
    offerText: 'فرصت باقی مانده',
    endsAt: '',
    cycleHours: 240,
    specCount: 3,
    autoplay: 8,
  },
})
