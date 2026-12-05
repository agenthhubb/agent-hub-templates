import { defineBlock } from '@templates/core'
import CategoryGrid from './CategoryGrid.vue'

export interface CategoryGridProps {
  title: string
  items: Array<{ label: string; image: string; href: string }>
}

export default defineBlock<CategoryGridProps>({
  type: 'category-grid',
  label: 'دسته‌بندی‌های پرطرفدار',
  description: 'کاشی‌های طوسی با تصویر محصول و نام دسته‌بندی.',
  category: 'commerce',
  component: CategoryGrid,
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'برای شکستن خط، Enter بزنید' },
    {
      key: 'items',
      label: 'دسته‌ها',
      type: 'list',
      itemLabel: 'دسته',
      maxItems: 12,
      fields: [
        { key: 'label', label: 'نام', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    title: 'دسته بندی های\nپرطرفدار',
    items: [
      { label: 'موبایل', image: '/media/offers/phones-pair.svg', href: '/shop/mobile' },
      { label: 'لوازم جانبی', image: '/media/products/wired-earphones-1.svg', href: '/shop/accessories' },
      { label: 'ساعت هوشمند', image: '/media/products/smart-watch-1.svg', href: '/shop/smartwatch' },
      { label: 'لپ تاپ', image: '/media/products/vivobook-15-1.svg', href: '/shop/laptop' },
      { label: 'هدفون', image: '/media/products/gaming-headset-1.svg', href: '/shop/headphones' },
      { label: 'تبلت', image: '/media/products/redmi-pad-pro-1.svg', href: '/shop/tablet' },
    ],
  },
})
