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
    title: 'هر آنچه می‌خواهید، **یکجا و مطمئن**',
    paragraphs: [
      'همه‌کالا با یک ایدهٔ ساده شروع شد: خرید روزمره نباید میان ده فروشگاه پخش شود. امروز هزاران خریدار در سراسر ایران موبایل، لپ‌تاپ، پوشاک، لوازم آشپزخانه و آرایشی خود را از یک جا و با یک سبد می‌خرند.',
      'همهٔ کالاها اصل و از نمایندگی‌های رسمی تهیه می‌شوند؛ کالاهای دیجیتال با گارانتی شرکتی و همه با ۷ روز ضمانت بازگشت. کارشناسان ما هر روز هفته پیش و پس از خرید کنار شما هستند.',
    ],
    stats: [
      { value: '+۱۲۰ هزار', label: 'سفارش موفق' },
      { value: '۴٫۶ از ۵', label: 'رضایت خریداران' },
      { value: '۲۴ ساعته', label: 'ارسال در تهران' },
      { value: '۷ روز', label: 'ضمانت بازگشت' },
    ],
    image: '/media/banners/everything.svg',
    cta: { label: 'مشاهدهٔ فروشگاه', href: '/shop' },
  },
})
