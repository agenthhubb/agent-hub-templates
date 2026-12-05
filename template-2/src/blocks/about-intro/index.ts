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
    title: 'خرید موبایل، **ساده و مطمئن**',
    paragraphs: [
      'موبایل‌مارکت با یک هدف ساده شروع شد: خرید آنلاین گوشی باید همان‌قدر مطمئن باشد که خرید حضوری. امروز هزاران خریدار در سراسر ایران گوشی، لپ‌تاپ و لوازم جانبی خود را از ما می‌خرند.',
      'همهٔ کالاها اصل، رجیستری‌شده و با گارانتی معتبر عرضه می‌شوند. کارشناسان ما پیش از خرید رایگان مشاوره می‌دهند و پس از خرید، در تعمیرات و پشتیبانی کنار شما هستند.',
    ],
    stats: [
      { value: '+۱۲۰ هزار', label: 'سفارش موفق' },
      { value: '۴٫۶ از ۵', label: 'رضایت خریداران' },
      { value: '۲۴ ساعته', label: 'ارسال در تهران' },
      { value: '۷ روز', label: 'ضمانت بازگشت' },
    ],
    image: '/media/hero/desk-set.svg',
    cta: { label: 'مشاهدهٔ فروشگاه', href: '/shop' },
  },
})
