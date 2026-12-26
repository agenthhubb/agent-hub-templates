import { defineBlock } from '@templates/core'
import Testimonials from './Testimonials.vue'

export interface TestimonialsProps {
  title: string
  seconds: number
  items: Array<{ quote: string; name: string; role: string; icon: string; color: string; image: string }>
}

export default defineBlock<TestimonialsProps>({
  type: 'testimonials',
  label: 'نظر مشتریان',
  description: 'نقل‌قول‌ها یکی‌یکی و واژه‌به‌واژه از محو به روشن ظاهر می‌شوند؛ با دکمهٔ قبلی و بعدی.',
  category: 'social',
  component: Testimonials,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'seconds', label: 'زمان هر نظر (ثانیه)', type: 'number', min: 0, max: 30, help: 'صفر = فقط با دکمه' },
    {
      key: 'items', label: 'نظرها', type: 'list', itemLabel: 'نظر',
      fields: [
        { key: 'quote', label: 'متن', type: 'textarea' },
        { key: 'name', label: 'نام', type: 'text' },
        { key: 'role', label: 'سمت و شرکت', type: 'text' },
        { key: 'image', label: 'لوگو', type: 'image' },
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'color', label: 'رنگ', type: 'color' },
      ],
    },
  ],
  defaults: {
    title: 'از زبان\n**همراهان نوگپ**',
    seconds: 9,
    items: [
      { quote: 'قبل از نوگپ پیام‌های واتساپ و سایت و اینستاگرام هر کدام دست یک نفر بود و مشتری باید ماجرا را از اول تعریف می‌کرد. حالا همه یک پرونده می‌بینیم و کسی منتظر نمی‌ماند.', name: 'مهسا رستگار', role: 'مدیر پشتیبانی سفرینا', icon: 'travel', color: '#1f7ac0', image: '' },
      { quote: 'ربات را با راهنمای محصولاتمان آموزش دادیم و همان هفتهٔ اول بیشتر پرسش‌های ساده را جواب داد. تیم دو نفرهٔ ما تازه فرصت کرد به مشتری‌های بزرگ‌تر برسد.', name: 'بهنام طاهری', role: 'هم‌بنیان‌گذار آموزا', icon: 'education', color: '#7450c8', image: '' },
      { quote: 'مهم‌ترین چیز برای ما سرعت سایت بود. ابزارک را گذاشتیم و هیچ چیزی کند نشد؛ به‌جایش سفارش صبحانه از داخل گفتگو شروع شد.', name: 'نرگس پناهی', role: 'مدیر دیجیتال نان‌آوا', icon: 'store', color: '#d0662a', image: '' },
    ],
  },
})
