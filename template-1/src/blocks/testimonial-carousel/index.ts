import { defineBlock } from '@templates/core'
import TestimonialCarousel from './TestimonialCarousel.vue'

export interface TestimonialCarouselProps {
  title: string
  /** how many reviews from the store data */
  limit: number
}

export default defineBlock<TestimonialCarouselProps>({
  type: 'testimonial-carousel',
  label: 'نظرات مشتریان',
  description: 'پنل زرد با کارت نظر تمام‌عرض و اسلایدر.',
  category: 'social',
  component: TestimonialCarousel,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'limit', label: 'تعداد نظرات', type: 'number', min: 1, max: 12 },
  ],
  defaults: { title: '**نظرات** مشتریان', limit: 6 },
})
