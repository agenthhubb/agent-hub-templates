import { defineBlock } from '@templates/core'
import HeroSlider from './HeroSlider.vue'

export interface HeroSlide {
  /** `**word**` takes the emphasis colour */
  title: string
  text: string
  image: string
  cta: { label: string; href: string }
}

export interface HeroSliderProps {
  slides: HeroSlide[]
  emphasis: string
  /** seconds between slides; 0 = no autoplay */
  autoplay: number
}

export default defineBlock<HeroSliderProps>({
  type: 'hero-slider',
  label: 'اسلایدر اصلی',
  description: 'پنل قرمز با بریدگی بالا و صفحه‌شمار عمودی، عنوان، متن، دکمه و تصویر بیرون‌زده؛ چند اسلاید با پخش خودکار.',
  category: 'hero',
  component: HeroSlider,
  settings: { spacing: 'sm' },
  fields: [
    {
      key: 'slides',
      label: 'اسلایدها',
      type: 'list',
      itemLabel: 'اسلاید',
      maxItems: 6,
      fields: [
        { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات رنگی: **کلمه**' },
        { key: 'text', label: 'متن', type: 'textarea' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'cta.label', label: 'متن دکمه', type: 'text' },
        { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
      ],
    },
    { key: 'emphasis', label: 'رنگ کلمات برجسته', type: 'color' },
    { key: 'autoplay', label: 'پخش خودکار (ثانیه)', type: 'number', min: 0, max: 20 },
  ],
  defaults: {
    emphasis: '#ffb48f',
    autoplay: 6,
    slides: [
      { title: 'مجموعه‌ای از **برترین برندهای موبایل** با گارانتی معتبر', text: 'به تیم مشاوره ما اعتماد کنید؛ پیش از خرید، رایگان راهنمایی‌تان می‌کنیم.', image: '/media/hero/headphones.svg', cta: { label: 'مشاهده', href: '/shop' } },
      { title: 'آیفون ۱۶ با **تخفیف ویژه** و ارسال رایگان', text: 'نسخهٔ CH دو سیم‌کارت، رجیستری‌شده و با فاکتور رسمی.', image: '/media/hero/iphone-pair.svg', cta: { label: 'خرید آیفون ۱۶', href: '/product/iphone-16' } },
      { title: 'لپ تاپ، ساعت و هندزفری؛ **همه یک‌جا**', text: 'لوازم جانبی اصل با ضمانت بازگشت ۷ روزه.', image: '/media/hero/desk-set.svg', cta: { label: 'مشاهدهٔ لپ تاپ‌ها', href: '/shop/laptop' } },
      { title: 'هر گوشی، **با پاوربانک** همیشه شارژ', text: 'پاوربانک‌های انکر با ۱۲٪ تخفیف؛ فقط تا پایان هفته.', image: '/media/products/power-bank-1.svg', cta: { label: 'خرید پاوربانک', href: '/product/anker-power-bank-20000' } },
    ],
  },
})
