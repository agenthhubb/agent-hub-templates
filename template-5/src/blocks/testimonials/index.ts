import { defineBlock } from '@templates/core'
import Testimonials from './Testimonials.vue'

export interface Testimonial {
  name: string
  avatar: string
  text: string
}

export interface TestimonialsProps {
  title: string
  items: Testimonial[]
}

export default defineBlock<TestimonialsProps>({
  type: 'testimonials',
  label: 'نظر مشتریان',
  description: 'چهار ستون نظر مشتری با تصویر و نام، علامت نقل‌قول نعنایی و خط جداکننده؛ با صفحه‌شمار میله‌ای.',
  category: 'social',
  component: Testimonials,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان (برای صفحه‌خوان‌ها)', type: 'text' },
    {
      key: 'items',
      label: 'نظرها',
      type: 'list',
      itemLabel: 'نظر',
      maxItems: 12,
      fields: [
        { key: 'name', label: 'نام', type: 'text' },
        { key: 'avatar', label: 'تصویر', type: 'image' },
        { key: 'text', label: 'متن نظر', type: 'textarea' },
      ],
    },
  ],
  defaults: {
    title: 'نظر مشتریان داروخانه',
    items: [
      { name: 'الهام راد', avatar: '/media/avatars/elham.svg', text: 'واقعاً از کیفیت محصولات راضی بودم. ارسال سریع و بسته‌بندی مناسب باعث شد تجربهٔ خرید فوق‌العاده‌ای داشته باشم.' },
      { name: 'محمد افشار', avatar: '/media/avatars/mohammad.svg', text: 'تنوع محصولات عالی است. توانستم دقیقاً محصولی را که لازم داشتم پیدا کنم و توضیحات کامل سایت خیلی کمک‌کننده بود.' },
      { name: 'سارا رضوی', avatar: '/media/avatars/sara.svg', text: 'مشاورهٔ تخصصی داروسازها فوق‌العاده بود. ممنون که برای نیازهای پوستی من وقت گذاشتید و بهترین محصولات را پیشنهاد دادید.' },
      { name: 'حامد کریمی', avatar: '/media/avatars/hamed.svg', text: 'محصولات اصل و باکیفیت هستند. مطمئنم که باز هم خرید خواهم کرد. خیلی خوب است که به اصالت کالا توجه می‌کنید.' },
      { name: 'نگار امینی', avatar: '/media/avatars/negar.svg', text: 'نسخه‌ام را آنلاین فرستادم و همان روز داروها رسید. پیگیری سفارش هم خیلی ساده بود.' },
      { name: 'رضا مرادی', avatar: '/media/avatars/reza.svg', text: 'قیمت‌ها منصفانه است و تخفیف‌های هفتگی واقعاً به‌صرفه‌اند. پشتیبانی هم سریع جواب داد.' },
    ],
  },
})
