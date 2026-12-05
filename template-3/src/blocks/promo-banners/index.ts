import { defineBlock } from '@templates/core'
import PromoBanners from './PromoBanners.vue'

export interface PromoBanner {
  title: string
  text: string
  image: string
  href: string
  /** `smoke`: grey; `pale`: soft pink; `primary`: red */
  tone: 'smoke' | 'pale' | 'primary'
}

export interface PromoBannersProps {
  items: PromoBanner[]
}

export default defineBlock<PromoBannersProps>({
  type: 'promo-banners',
  label: 'بنرهای تبلیغاتی',
  description: 'یک یا دو بنر طوسی/صورتی با قاب‌خط گوشه‌ها و تصویر؛ با یک بنر، بنر عریض «هر آنچه می‌خواهید» ساخته می‌شود.',
  category: 'cta',
  component: PromoBanners,
  settings: { spacing: 'md' },
  fields: [
    {
      key: 'items',
      label: 'بنرها',
      type: 'list',
      itemLabel: 'بنر',
      maxItems: 4,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'متن', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'href', label: 'لینک', type: 'link' },
        {
          key: 'tone',
          label: 'رنگ',
          type: 'select',
          options: [
            { label: 'طوسی', value: 'smoke' },
            { label: 'صورتی', value: 'pale' },
            { label: 'قرمز', value: 'primary' },
          ],
        },
      ],
    },
  ],
  defaults: {
    items: [
      { title: 'جدیدترین موبایل‌ها', text: 'خرید با گارانتی و بهترین قیمت', image: '/media/banners/phones.svg', href: '/shop/mobile?sort=newest', tone: 'smoke' },
      { title: 'مـد و پـوشـاک', text: 'تازه‌ترین استایل‌ها با تخفیف ویژه', image: '/media/banners/fashion.svg', href: '/shop/fashion', tone: 'pale' },
    ],
  },
})
