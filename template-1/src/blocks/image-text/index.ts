import { defineBlock } from '@templates/core'
import ImageText from './ImageText.vue'

export interface ImageTextProps {
  eyebrow: string
  title: string
  /** paragraphs separated by a blank line */
  text: string
  bullets: string[]
  stats: Array<{ value: string; label: string }>
  image: string
  imageAlt: string
  imageSide: 'start' | 'end'
  cta: { label: string; href: string }
}

export default defineBlock<ImageTextProps>({
  type: 'image-text',
  label: 'تصویر و متن',
  description: 'معرفی (درباره ما، داستان برند) با تصویر روی پنل رنگی، فهرست مزایا و آمار.',
  category: 'content',
  component: ImageText,
  fields: [
    { key: 'eyebrow', label: 'روتیتر', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea', help: 'برای پاراگراف جدید یک خط خالی بگذارید' },
    { key: 'bullets', label: 'فهرست', type: 'list', itemLabel: 'مورد', maxItems: 6, fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'stats', label: 'آمار', type: 'list', itemLabel: 'آمار', maxItems: 3, fields: [{ key: 'value', label: 'عدد', type: 'text' }, { key: 'label', label: 'عنوان', type: 'text' }] },
    { key: 'image', label: 'تصویر', type: 'image' },
    { key: 'imageAlt', label: 'متن جایگزین تصویر', type: 'text' },
    { key: 'imageSide', label: 'جای تصویر', type: 'select', options: [{ label: 'اول (راست)', value: 'start' }, { label: 'آخر (چپ)', value: 'end' }] },
    { key: 'cta.label', label: 'متن دکمه', type: 'text' },
    { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    eyebrow: 'داستان ما',
    title: 'از یک مغازهٔ کوچک تا **آی شاپ**',
    text: 'آی شاپ سال ۱۳۹۴ با یک ویترین کوچک در کیانپارس اهواز شروع شد؛ با این باور که هر کسی حق دارد عینکی اصل، باکیفیت و متناسب با چهره‌اش داشته باشد.\n\nامروز تیمی از اپتومتریست‌ها، مشاوران فریم و کارشناسان پشتیبانی کنار هم کار می‌کنند تا خرید عینک، چه حضوری و چه آنلاین، تجربه‌ای ساده و مطمئن باشد.',
    bullets: ['ضمانت اصالت همهٔ کالاها', 'بینایی سنجی تخصصی در فروشگاه', 'ساخت عینک طبی در کمتر از ۴۸ ساعت', 'ارسال به سراسر کشور'],
    stats: [
      { value: '+۱۰', label: 'سال تجربه' },
      { value: '+۱۲.۳ هزار', label: 'سفارش موفق' },
      { value: '+۴۰', label: 'برند معتبر' },
    ],
    image: '/media/about/store.svg',
    imageAlt: 'نمای فروشگاه آی شاپ',
    imageSide: 'start',
    cta: { label: 'گشت در فروشگاه', href: '/shop' },
  },
})
