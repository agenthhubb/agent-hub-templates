import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductCarousel from './ProductCarousel.vue'

export interface ProductCarouselProps {
  title: string
  collection: CollectionQuery
  viewAll: { label: string; href: string }
}

export default defineBlock<ProductCarouselProps>({
  type: 'product-carousel',
  label: 'اسلایدر محصولات',
  description: 'عنوان، دکمه‌های اسلایدر و کارت محصولات از یک مجموعه (پرفروش، جدید، دسته‌بندی، مرتبط…).',
  category: 'commerce',
  component: ProductCarousel,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'برای پررنگ کردن: **کلمه**' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'viewAll.label', label: 'متن «مشاهده همه»', type: 'text' },
    { key: 'viewAll.href', label: 'لینک «مشاهده همه»', type: 'link' },
  ],
  defaults: {
    title: '**پرفروش** ترین ها',
    collection: { source: 'tag', value: 'bestseller', limit: 8 },
    viewAll: { label: 'مشاهده همه', href: '/shop' },
  },
})
