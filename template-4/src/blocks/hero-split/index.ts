import { defineBlock } from '@templates/core'
import HeroSplit from './HeroSplit.vue'

export interface HeroSlide {
  title: string
  text: string
  image: string
  cta: { label: string; href: string }
}

export interface HeroSplitProps {
  slides: HeroSlide[]
  /** seconds between slides; 0 = no autoplay */
  autoplay: number
  side: { title: string; text: string; image: string; href: string }
  countdownTitle: string
  countdownText: string
  /** ISO date the special offer ends; empty or past = a rolling daily clock */
  endsAt: string
  countdownHref: string
}

export default defineBlock<HeroSplitProps>({
  type: 'hero-split',
  label: 'اسلایدر سبز و کارت گیمینگ',
  description: 'بنر سبز با تصویر بیرون‌زده و صفحه‌شمار در برآمدگی پایین، کنار آن کارت کرم «دنیای گیمینگ» و شمارش معکوس «فرصت خرید ویژه».',
  category: 'hero',
  component: HeroSplit,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'slides',
      label: 'اسلایدها',
      type: 'list',
      itemLabel: 'اسلاید',
      maxItems: 6,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'متن', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image', help: 'تصویر بدون پس‌زمینه؛ بالای آن از بنر بیرون می‌زند' },
        { key: 'cta.label', label: 'متن دکمه', type: 'text' },
        { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
      ],
    },
    { key: 'autoplay', label: 'پخش خودکار (ثانیه)', type: 'number', min: 0, max: 20, help: '۰ = خاموش' },
    { key: 'side.title', label: 'عنوان کارت کناری', type: 'text' },
    { key: 'side.text', label: 'زیرعنوان کارت کناری', type: 'text' },
    { key: 'side.image', label: 'تصویر کارت کناری', type: 'image' },
    { key: 'side.href', label: 'لینک کارت کناری', type: 'link' },
    { key: 'countdownTitle', label: 'عنوان شمارش معکوس', type: 'text' },
    { key: 'countdownText', label: 'زیرعنوان شمارش معکوس', type: 'text' },
    { key: 'endsAt', label: 'پایان پیشنهاد', type: 'text', help: 'تاریخ میلادی ISO، مثل 2026-12-31T23:59؛ خالی = ساعت روزانه' },
    { key: 'countdownHref', label: 'لینک شمارش معکوس', type: 'link' },
  ],
  defaults: {
    slides: [
      { title: 'کاج‌تک؛', text: 'مرجع تخصصی خرید تجهیزات دیجیتال و کامپیوتر', image: '/media/hero/pc-build.svg', cta: { label: 'فروشگاه', href: '/shop' } },
      { title: 'لپ‌تاپ گیمینگ؛', text: 'قدرت پردازش بالا برای بازی، طراحی و رندر', image: '/media/hero/laptop-gaming.svg', cta: { label: 'مشاهده', href: '/shop/laptop' } },
      { title: 'شبکهٔ بی‌وقفه؛', text: 'روتر، سوییچ و اکسس پوینت برای خانه و سازمان', image: '/media/hero/network.svg', cta: { label: 'خرید تجهیزات', href: '/shop/network' } },
    ],
    autoplay: 6,
    side: { title: 'دنیای گیمینگ', text: 'در کاج‌تک', image: '/media/promo/gaming-console.svg', href: '/shop/gaming' },
    countdownTitle: 'فرصت خرید ویژه',
    countdownText: 'رو از دست نده!',
    endsAt: '',
    countdownHref: '/shop?off=1&sort=discount',
  },
})
