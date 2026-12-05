import { defineBlock, type CollectionQuery } from '@templates/core'
import DiscountCarousel from './DiscountCarousel.vue'

export interface DiscountCarouselProps {
  title: string
  subtitle: string
  image: string
  collection: CollectionQuery
  /** ISO date the offers end; empty = rolling daily countdown */
  endsAt: string
  cycleHours: number
}

export default defineBlock<DiscountCarouselProps>({
  type: 'discount-carousel',
  label: 'تخفیفات ما',
  description: 'پنل سرمه‌ای با شمارش معکوس و تصویر بیرون‌زده، همراه کارت‌های محصولات تخفیف‌دار در یک اسلایدر.',
  category: 'commerce',
  component: DiscountCarousel,
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'subtitle', label: 'زیرعنوان', type: 'text' },
    { key: 'image', label: 'تصویر بالای پنل', type: 'image' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'endsAt', label: 'پایان تخفیف‌ها', type: 'text', help: 'تاریخ ISO مثل 2026-12-31T23:59:00+03:30؛ خالی = شمارش روزانه' },
    { key: 'cycleHours', label: 'دورهٔ شمارش خودکار (ساعت)', type: 'number', min: 1, max: 168 },
  ],
  defaults: {
    title: 'تخفیفات ما',
    subtitle: 'را از دست نده!',
    image: '/media/products/earbuds-pro-1.svg',
    collection: { source: 'tag', value: 'offer', limit: 10 },
    endsAt: '',
    cycleHours: 24,
  },
})
