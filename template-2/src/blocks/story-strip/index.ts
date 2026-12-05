import { defineBlock } from '@templates/core'
import StoryStrip from './StoryStrip.vue'

export interface StorySlide {
  image: string
  title: string
  text: string
  cta: { label: string; href: string }
}

export interface StoryItem {
  title: string
  /** e.g. "۳۹ دقیقه پیش" */
  time: string
  image: string
  /** circle background */
  tint: string
  slides: StorySlide[]
}

export interface StoryStripProps {
  items: StoryItem[]
  /** seconds per slide in the viewer */
  duration: number
}

export default defineBlock<StoryStripProps>({
  type: 'story-strip',
  label: 'استوری‌ها',
  description: 'دایره‌های استوری با عنوان و زمان؛ با کلیک، نمایشگر تمام‌صفحهٔ استوری با پیشروی خودکار باز می‌شود.',
  category: 'media',
  component: StoryStrip,
  settings: { spacing: 'sm' },
  fields: [
    {
      key: 'items',
      label: 'استوری‌ها',
      type: 'list',
      itemLabel: 'استوری',
      maxItems: 10,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'time', label: 'زمان', type: 'text' },
        { key: 'image', label: 'تصویر دایره', type: 'image' },
        { key: 'tint', label: 'رنگ پس‌زمینهٔ دایره', type: 'color' },
        {
          key: 'slides',
          label: 'اسلایدها',
          type: 'list',
          itemLabel: 'اسلاید',
          maxItems: 6,
          fields: [
            { key: 'image', label: 'تصویر', type: 'image' },
            { key: 'title', label: 'عنوان', type: 'text' },
            { key: 'text', label: 'متن', type: 'textarea' },
            { key: 'cta.label', label: 'متن دکمه', type: 'text' },
            { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
          ],
        },
      ],
    },
    { key: 'duration', label: 'مدت هر اسلاید (ثانیه)', type: 'number', min: 3, max: 15 },
  ],
  defaults: {
    duration: 5,
    items: [
      {
        title: 'کالای دیجیتال',
        time: '۳۹ دقیقه پیش',
        image: '/media/stories/earbuds-black.svg',
        tint: '#ecd9c9',
        slides: [
          { image: '/media/products/earbuds-pro-1.svg', title: 'هندزفری‌های بی‌سیم', text: 'حذف نویز فعال و تا ۳۸ ساعت شارژدهی؛ با گارانتی اصالت.', cta: { label: 'خرید هندزفری', href: '/shop/headphones' } },
          { image: '/media/products/projector-p19-1.svg', title: 'سینمای جیبی', text: 'پروژکتور P19 با ۱۰٪ تخفیف؛ فقط این هفته.', cta: { label: 'مشاهدهٔ پروژکتور', href: '/product/byintek-p19' } },
        ],
      },
      {
        title: 'موبایل',
        time: '۱ ساعت پیش',
        image: '/media/products/iphone-16-3.svg',
        tint: '#f6dcdf',
        slides: [
          { image: '/media/products/iphone-16-1.svg', title: 'آیفون ۱۶ رسید', text: 'رجیستری‌شده، با تخفیف ویژه و ارسال رایگان.', cta: { label: 'مشاهدهٔ آیفون ۱۶', href: '/product/iphone-16' } },
          { image: '/media/products/redmi-note-14-1.svg', title: 'پرفروش هفته', text: 'ردمی نوت ۱۴ فایوجی با رنگ سفید یخی دوباره موجود شد.', cta: { label: 'خرید ردمی نوت ۱۴', href: '/product/redmi-note-14-5g' } },
        ],
      },
      {
        title: 'لوازم جانبی الکتریکی',
        time: '۲ ساعت پیش',
        image: '/media/products/earbuds-pro-1.svg',
        tint: '#f6d3b8',
        slides: [
          { image: '/media/products/power-bank-1.svg', title: 'پاوربانک ۲۰۰۰۰', text: 'گوشی را چهار بار شارژ کنید؛ با شارژ سریع ۲۲٫۵ وات.', cta: { label: 'خرید پاوربانک', href: '/product/anker-power-bank-20000' } },
        ],
      },
      {
        title: 'لپ تاپ',
        time: '۳ ساعت پیش',
        image: '/media/products/macbook-air-1.svg',
        tint: '#efdccb',
        slides: [
          { image: '/media/products/macbook-air-1.svg', title: 'مک‌بوک ایر M3', text: 'سبک، بی‌صدا و تا ۱۸ ساعت شارژدهی.', cta: { label: 'مشاهدهٔ مک‌بوک', href: '/product/macbook-air-m3' } },
          { image: '/media/products/vivobook-15-1.svg', title: 'لپ‌تاپ دانشجویی', text: 'ویوو‌بوک ۱۵ با ۱۶ گیگابایت رم؛ انتخاب اقتصادی برای درس و کار.', cta: { label: 'مشاهدهٔ ویوو‌بوک', href: '/product/vivobook-15' } },
        ],
      },
    ],
  },
})
