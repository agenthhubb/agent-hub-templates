import { defineBlock } from '@templates/core'
import Testimonials from './Testimonials.vue'

export interface TestimonialsProps {
  title: string
  /** how many of the newest reviews to show */
  limit: number
}

export default defineBlock<TestimonialsProps>({
  type: 'testimonials',
  label: 'نظرات کاربران',
  description: 'نوار قرمز با کارت‌های نظر خریداران روی آن؛ تصویر و نام محصول، نام خریدار، امتیاز و متن نظر.',
  category: 'social',
  component: Testimonials,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'limit', label: 'تعداد نظرها', type: 'number', min: 2, max: 12 },
  ],
  defaults: {
    title: 'نـظـرات\nکـاربـران',
    limit: 6,
  },
})
