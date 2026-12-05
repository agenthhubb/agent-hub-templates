import { defineBlock } from '@templates/core'
import PromoBanners from './PromoBanners.vue'

export interface PromoBanner {
  /** `**word**` takes the emphasis colour; Enter breaks the line */
  title: string
  emphasis: string
  background: string
  image: string
  cta: { label: string; href: string }
}

export interface PromoBannersProps {
  items: PromoBanner[]
}

export default defineBlock<PromoBannersProps>({
  type: 'promo-banners',
  label: 'بنرهای تبلیغاتی',
  description: 'سه بنر رنگی با خطوط توپوگرافی، تصویر محصول و دکمهٔ مشاهده.',
  category: 'cta',
  component: PromoBanners,
  fields: [
    {
      key: 'items',
      label: 'بنرها',
      type: 'list',
      itemLabel: 'بنر',
      maxItems: 3,
      fields: [
        { key: 'title', label: 'عنوان', type: 'textarea', help: 'کلمات رنگی: **کلمه**' },
        { key: 'emphasis', label: 'رنگ کلمات برجسته', type: 'color' },
        { key: 'background', label: 'رنگ پس‌زمینه', type: 'color', help: 'خالی = رنگ اصلی قالب' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'cta.label', label: 'متن دکمه', type: 'text' },
        { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
      ],
    },
  ],
  defaults: {
    items: [
      { title: 'جدیدترین گوشی ها و\n**لپ تاپ های ۲۰۲۵**', emphasis: '#9fdcff', background: '#2c6286', image: '/media/offers/phones-pair.svg', cta: { label: 'مشاهده', href: '/shop/mobile' } },
      { title: 'نسل جدید **لپ تاپ های**\n**گیمینگ** را تجربه کنید', emphasis: '#ff8f9c', background: '#2a0b0d', image: '/media/products/macbook-air-1.svg', cta: { label: 'مشاهده', href: '/shop/laptop' } },
      { title: 'کالای اصل\nرا با **گارانتی** بخر!', emphasis: '#5a0012', background: '', image: '/media/products/earbuds-pro-1.svg', cta: { label: 'مشاهده', href: '/shop/headphones' } },
    ],
  },
})
