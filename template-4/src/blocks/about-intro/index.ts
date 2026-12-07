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
  description: 'متن معرفی با آمار کلیدی کنار پنل قرمز تصویری؛ برای صفحهٔ درباره ما.',
  category: 'content',
  component: AboutIntro,
  fields: [
    { key: 'eyebrow', label: 'روتیتر', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ رنگی: **کلمه**' },
    { key: 'paragraphs', label: 'پاراگراف‌ها', type: 'list', itemLabel: 'پاراگراف', fields: [{ key: '', label: 'متن', type: 'textarea' }] },
    { key: 'stats', label: 'آمار', type: 'list', itemLabel: 'آمار', maxItems: 4, fields: [{ key: 'value', label: 'عدد', type: 'text' }, { key: 'label', label: 'عنوان', type: 'text' }] },
    { key: 'image', label: 'تصویر', type: 'image' },
    { key: 'cta.label', label: 'متن دکمه', type: 'text' },
    { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    eyebrow: 'از سال ۱۳۹۴',
    title: 'از یک قطعه تا یک **شبکهٔ کامل**',
    paragraphs: [
      'کاج‌تک با یک کارگاه کوچک اسمبل کامپیوتر شروع شد و امروز فروشگاه تخصصی قطعات، لپ‌تاپ، لوازم گیمینگ، صوتی و تجهیزات شبکه است. هزاران گیمر، طراح و کسب‌وکار سیستم و زیرساخت خود را از ما می‌گیرند.',
      'همهٔ کالاها اصل و با گارانتی معتبر عرضه می‌شوند. پیش از خرید سازگاری قطعات را رایگان بررسی می‌کنیم، سیستم شما را اسمبل و تست می‌کنیم و تیم شبکهٔ ما از طراحی تا راه‌اندازی کنار سازمان‌ها است.',
    ],
    stats: [
      { value: '+۸۵ هزار', label: 'سفارش موفق' },
      { value: '۴٫۶ از ۵', label: 'رضایت خریداران' },
      { value: '+۱۲۰۰', label: 'پروژهٔ شبکه' },
      { value: 'رایگان', label: 'اسمبل و تست' },
    ],
    image: '/media/hero/pc-build.svg',
    cta: { label: 'مشاهدهٔ فروشگاه', href: '/shop' },
  },
})
