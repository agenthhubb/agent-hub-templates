import { defineBlock } from '@templates/core'
import ReviewCards from './ReviewCards.vue'

export interface ReviewItem { stars: number; text: string; name: string; service: string; avatar: string }
export interface ReviewCardsProps { title: string; items: ReviewItem[] }

export default defineBlock<ReviewCardsProps>({
  type: 'review-cards',
  label: 'نظر مراجعان',
  description: 'سه کارت نظر با ستاره؛ بیشتر از سه تا باشد ورق می‌خورد.',
  category: 'social',
  component: ReviewCards,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'items', label: 'نظرها', type: 'list', itemLabel: 'نظر', fields: [{ key: 'stars', label: 'ستاره', type: 'number', min: 1, max: 5 }, { key: 'text', label: 'متن', type: 'textarea' }, { key: 'name', label: 'نام', type: 'text' }, { key: 'service', label: 'خدمت', type: 'text' }, { key: 'avatar', label: 'عکس', type: 'image', help: 'خالی = حرف اول نام' }] },
  ],
  defaults: {
    title: 'از زبان مراجعان',
    items: [
      { stars: 5, text: 'دو بار خودم اقدام کرده بودم و رد شده بود. این بار اول از همه نامهٔ رد را با من خواندند و پرونده را از همان‌جا ساختند.', name: 'آرش م.', service: 'ویزای تحصیلی آلمان', avatar: '' },
      { stars: 5, text: 'چیزی که دوست داشتم این بود که گفتند کانادا به شرایط من نمی‌خورد. وقت و پولم تلف نشد و الان در گراتس کار می‌کنم.', name: 'لیلا ر.', service: 'ویزای کار اتریش', avatar: '' },
      { stars: 4, text: 'وقت سفارت دیرتر از برنامه جور شد، ولی هر هفته خبرش را به من می‌دادند. بقیهٔ کارها سر موقع بود.', name: 'پارسا ک.', service: 'ویزای تحصیلی ایتالیا', avatar: '' },
      { stars: 5, text: 'برای ثبت شرکت سه جای دیگر هم رفته بودم. اینجا تنها جایی بود که هزینهٔ سال دوم را هم در برگه نوشت.', name: 'کاوه ن.', service: 'ثبت شرکت امارات', avatar: '' },
    ],
  },
})
