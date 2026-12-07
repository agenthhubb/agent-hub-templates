import { defineBlock } from '@templates/core'
import PromoBanners from './PromoBanners.vue'

export interface PromoBanner {
  title: string
  text: string
  image: string
  href: string
  /** banner colour; empty = the theme's primary */
  background: string
  /** colour of the round arrow; empty = the theme's accent */
  button: string
}

export interface PromoBannersProps {
  /** `trio`: three banners, arrow in a bite on the left edge; `duo`: two wide banners, arrow in a bite on the top edge */
  layout: 'trio' | 'duo'
  items: PromoBanner[]
}

export default defineBlock<PromoBannersProps>({
  type: 'promo-banners',
  label: 'بنرهای تبلیغاتی',
  description: 'بنرهای رنگی با تصویر بیرون‌زده، الگوی مثلثی و دکمهٔ گرد فلش در بریدگی لبه؛ چیدمان سه‌تایی یا دوتایی عریض.',
  category: 'cta',
  component: PromoBanners,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'layout',
      label: 'چیدمان',
      type: 'select',
      options: [
        { label: 'سه‌تایی (فلش در لبهٔ چپ)', value: 'trio' },
        { label: 'دوتایی عریض (فلش در لبهٔ بالا)', value: 'duo' },
      ],
    },
    {
      key: 'items',
      label: 'بنرها',
      type: 'list',
      itemLabel: 'بنر',
      maxItems: 3,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'متن', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image', help: 'تصویر بدون پس‌زمینه؛ بالای آن از بنر بیرون می‌زند' },
        { key: 'href', label: 'لینک', type: 'link' },
        { key: 'background', label: 'رنگ بنر', type: 'color', help: 'خالی = رنگ اصلی قالب' },
        { key: 'button', label: 'رنگ دکمهٔ فلش', type: 'color', help: 'خالی = رنگ تأکیدی قالب' },
      ],
    },
  ],
  defaults: {
    layout: 'trio',
    items: [
      { title: 'تجهیزات جانبی', text: 'موس، کیبورد، هدست و ...', image: '/media/promo/accessories.svg', href: '/shop/accessories', background: '#66d763', button: '' },
      { title: 'نسل جدید لپ‌تاپ‌ها', text: 'لپ‌تاپ‌های قدرتمند برای هر پروژه', image: '/media/promo/laptops.svg', href: '/shop/laptop', background: '#55b79e', button: '#044139' },
      { title: 'حافظه‌های پرسرعت', text: 'هارد و کارت حافظه با بهترین قیمت', image: '/media/promo/storage.svg', href: '/shop/external-drive', background: '#5479b7', button: '#07234a' },
    ],
  },
})
