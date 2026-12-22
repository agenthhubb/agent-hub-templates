import { defineBlock } from '@templates/core'
import AboutIntro from './AboutIntro.vue'

export interface AboutIntroProps {
  eyebrow: string
  title: string
  paragraphs: string[]
  stats: Array<{ value: string; label: string }>
  image: string
  cta: { label: string; href: string }
}

export default defineBlock<AboutIntroProps>({
  type: 'about-intro',
  label: 'معرفی فروشگاه',
  description: 'متن معرفی با آمار کلیدی کنار پنل نعنایی تصویری؛ برای صفحهٔ درباره ما.',
  category: 'content',
  component: AboutIntro,
  fields: [
    { key: 'eyebrow', label: 'روتیتر', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات **پررنگ** سبز نمایش داده می‌شوند' },
    { key: 'paragraphs', label: 'پاراگراف‌ها', type: 'list', itemLabel: 'پاراگراف', fields: [{ key: '', label: 'متن', type: 'textarea' }] },
    { key: 'stats', label: 'آمار', type: 'list', itemLabel: 'آمار', maxItems: 4, fields: [{ key: 'value', label: 'عدد', type: 'text' }, { key: 'label', label: 'عنوان', type: 'text' }] },
    { key: 'image', label: 'تصویر', type: 'image' },
    { key: 'cta.label', label: 'متن دکمه', type: 'text' },
    { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    eyebrow: 'از سال ۱۳۸۹ در کنار شما',
    title: 'داروخانه‌ای که **به شما نزدیک‌تر** است',
    paragraphs: [
      'داروخانه نارون کار خود را با یک داروخانهٔ شبانه‌روزی در شیراز آغاز کرد و امروز با فروشگاه آنلاین، دارو، مکمل و محصولات آرایشی و بهداشتی اصل را به سراسر ایران می‌فرستد.',
      'همهٔ محصولات از شرکت‌های پخش رسمی تهیه می‌شوند و تاریخ انقضای هر کالا پیش از ارسال بررسی می‌شود. داروسازان ما هر روز پاسخ‌گوی پرسش‌های شما دربارهٔ مصرف دارو، مکمل و روتین مراقبت از پوست و مو هستند.',
    ],
    stats: [
      { value: '+۱۴۰ هزار', label: 'سفارش موفق' },
      { value: '۴٫۸ از ۵', label: 'رضایت مشتریان' },
      { value: '+۶ هزار', label: 'محصول اصل' },
      { value: '۷ روز هفته', label: 'مشاورهٔ داروساز' },
    ],
    image: '/media/promo/pharmacy.svg',
    cta: { label: 'مشاهدهٔ فروشگاه', href: '/shop' },
  },
})
