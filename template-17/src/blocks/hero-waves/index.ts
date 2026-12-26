import { defineBlock } from '@templates/core'
import HeroWaves from './HeroWaves.vue'

export interface HeroWavesProps {
  badge: string
  badgeIcon: string
  title: string
  text: string
  ctaLabel: string
  ctaHref: string
  secondLabel: string
  secondHref: string
  points: Array<{ label: string }>
  waves: boolean
}

export default defineBlock<HeroWavesProps>({
  type: 'hero-waves',
  label: 'سرصفحه با نخ‌های موج‌دار',
  description: 'تیتر بزرگ وسط صفحه؛ نخ‌های پشت آن کنار نشانگر از هم باز می‌شوند.',
  category: 'hero',
  component: HeroWaves,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب بالای تیتر', type: 'text' },
    { key: 'badgeIcon', label: 'آیکون برچسب', type: 'icon' },
    { key: 'title', label: 'تیتر', type: 'richtext', help: 'بخش میان ** رنگی می‌شود' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'ctaLabel', label: 'دکمهٔ اصلی', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمهٔ اصلی', type: 'link' },
    { key: 'secondLabel', label: 'دکمهٔ دوم', type: 'text' },
    { key: 'secondHref', label: 'لینک دکمهٔ دوم', type: 'link' },
    { key: 'points', label: 'ویژگی‌های کوتاه', type: 'list', itemLabel: 'ویژگی', maxItems: 6, fields: [{ key: 'label', label: 'متن', type: 'text' }] },
    { key: 'waves', label: 'نخ‌های متحرک', type: 'boolean' },
  ],
  defaults: {
    badge: 'نسخهٔ ۳ رسید؛ ۵۴ امکان، همه داخل قالب',
    badgeIcon: 'zap',
    title: 'شانزده سایت آماده، **بافته در یک قالب.**',
    text: 'طرحی را که به کارتان می‌خورد انتخاب کنید و متن‌ها را عوض کنید. تیکت، فاکتور، پیگیری سفارش و جست‌وجوی زنده از قبل داخل قالب است و افزونه‌ای لازم ندارد.',
    ctaLabel: 'خرید قالب تاروپود',
    ctaHref: '/buy',
    secondLabel: 'دیدن ۵۴ امکان',
    secondHref: '/#features',
    points: [{ label: 'ویرایش بدون کدنویسی' }, { label: 'چندزبانه' }, { label: 'فروشگاه کامل' }, { label: 'راست‌چین' }, { label: 'به‌روزرسانی دائمی' }],
    waves: true,
  },
})
