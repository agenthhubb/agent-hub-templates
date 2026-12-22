import { defineBlock } from '@templates/core'
import PromoBanners from './PromoBanners.vue'

export interface PromoBanner {
  title: string
  text: string
  /** bold line above the button (duo), e.g. «تا ۱۰٪ تخفیف» */
  note: string
  image: string
  href: string
  /** banner colour */
  background: string
  /** title colour */
  accent: string
}

export interface PromoBannersProps {
  /** `trio`: three banners in a row; `duo`: two wide banners with a discount line */
  layout: 'trio' | 'duo'
  buttonLabel: string
  items: PromoBanner[]
}

export default defineBlock<PromoBannersProps>({
  type: 'promo-banners',
  label: 'بنرهای تبلیغاتی',
  description: 'بنرهای رنگی پاستلی با تصویر محصول که از لبهٔ بالا بیرون می‌زند، عنوان رنگی، توضیح و دکمهٔ تیرهٔ «خرید»؛ چیدمان سه‌تایی یا دوتایی عریض.',
  category: 'cta',
  component: PromoBanners,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'layout',
      label: 'چیدمان',
      type: 'select',
      options: [
        { label: 'سه‌تایی', value: 'trio' },
        { label: 'دوتایی عریض', value: 'duo' },
      ],
    },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    {
      key: 'items',
      label: 'بنرها',
      type: 'list',
      itemLabel: 'بنر',
      maxItems: 3,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
        { key: 'note', label: 'خط پررنگ (دوتایی)', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image', help: 'بدون پس‌زمینه؛ بالای آن از بنر بیرون می‌زند' },
        { key: 'href', label: 'لینک', type: 'link' },
        { key: 'background', label: 'رنگ بنر', type: 'color' },
        { key: 'accent', label: 'رنگ عنوان', type: 'color' },
      ],
    },
  ],
  defaults: {
    layout: 'trio',
    buttonLabel: 'خرید',
    items: [
      { title: 'آبرسانی عمیق پوست', text: 'مراقبت از پوست با بهترین محصولات آبرسان', note: '', image: '/media/promo/cream.svg', href: '/shop/moisturizer', background: '#ceedd6', accent: '#2f8a57' },
      { title: 'انواع کرم پودر', text: 'بهترین کرم‌پودرها برای داشتن پوستی یکدست و صاف', note: '', image: '/media/promo/foundation.svg', href: '/shop/face-makeup', background: '#efe1d7', accent: '#8d6a57' },
      { title: 'ویتامین‌های ضروری', text: 'مکمل‌های ویتامینی برای تقویت بدن، افزایش انرژی و سلامت', note: '', image: '/media/promo/vitamins.svg', href: '/shop/vitamins', background: '#c8ece7', accent: '#2f8c84' },
    ],
  },
})
