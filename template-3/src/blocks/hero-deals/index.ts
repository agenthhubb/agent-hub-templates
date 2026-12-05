import { defineBlock } from '@templates/core'
import HeroDeals from './HeroDeals.vue'

export interface HeroDealSlide {
  title: string
  text: string
  image: string
  cta: { label: string; href: string }
}

export interface HeroDealsProps {
  slides: HeroDealSlide[]
  /** seconds between slides; 0 = no autoplay */
  autoplay: number
  /** the product of the "amazing offer" card (its URL slug) */
  offerProduct: string
  offerBadge: string
  countdownTitle: string
  countdownText: string
  /** ISO date the special offer ends; empty or past = a rolling daily clock */
  endsAt: string
}

export default defineBlock<HeroDealsProps>({
  type: 'hero-deals',
  label: 'اسلایدر و پیشنهاد شگفت‌انگیز',
  description: 'بنر صورتی با بریدگی صفحه‌شمار و چند اسلاید، کارت محصول «شگفت انگیز» و شمارش معکوس «فرصت خرید ویژه».',
  category: 'hero',
  component: HeroDeals,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'slides',
      label: 'اسلایدها',
      type: 'list',
      itemLabel: 'اسلاید',
      maxItems: 6,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text', help: 'برای کشیدگی حروف از «ـ» استفاده کنید' },
        { key: 'text', label: 'متن', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'cta.label', label: 'متن دکمه', type: 'text' },
        { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
      ],
    },
    { key: 'autoplay', label: 'پخش خودکار (ثانیه)', type: 'number', min: 0, max: 20, help: '۰ = خاموش' },
    { key: 'offerProduct', label: 'محصول شگفت‌انگیز (نامک)', type: 'text', help: 'نامک (slug) محصول، مثل smart-watch-mbn112' },
    { key: 'offerBadge', label: 'برچسب کارت', type: 'textarea' },
    { key: 'countdownTitle', label: 'عنوان شمارش معکوس', type: 'text' },
    { key: 'countdownText', label: 'زیرعنوان شمارش معکوس', type: 'text' },
    { key: 'endsAt', label: 'پایان پیشنهاد', type: 'text', help: 'تاریخ میلادی ISO، مثل 2026-12-31T23:59; خالی = ساعت روزانه' },
  ],
  defaults: {
    slides: [
      {
        title: 'شـگـفـتـانـه دیـجـیـتـال',
        text: 'فقط تا پایان امروز تا ۵۰٪ تخفیف!',
        image: '/media/hero/gifts.svg',
        cta: { label: 'مشاهده شگفتانه', href: '/shop?off=1&sort=discount' },
      },
      {
        title: 'حـراج پـوشـاک پـاییـزه',
        text: 'پلیور، هودی و کیف با ارسال رایگان',
        image: '/media/hero/fashion.svg',
        cta: { label: 'مشاهده پوشاک', href: '/shop/fashion' },
      },
      {
        title: 'آشـپـزخـانـهٔ هـوشـمـنـد',
        text: 'لوازم برقی آشپزخانه با گارانتی ۱۸ ماهه',
        image: '/media/hero/kitchen.svg',
        cta: { label: 'خرید لوازم خانه', href: '/shop/home' },
      },
    ],
    autoplay: 6,
    offerProduct: 'smart-watch-mbn112',
    offerBadge: 'شگفت\nانگیز',
    countdownTitle: 'فرصت خرید ویژه',
    countdownText: 'رو از دست نده!',
    endsAt: '',
  },
})
