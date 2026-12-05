import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductCarousel from './ProductCarousel.vue'

export interface ProductCarouselProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
}

export default defineBlock<ProductCarouselProps>({
  type: 'product-carousel',
  label: 'اسلایدر محصولات',
  description: 'ردیف لغزندهٔ کارت‌های محصول با فلش؛ پیش‌فرض: محصولات مشابه محصول صفحه.',
  category: 'commerce',
  component: ProductCarousel,
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'برای شکستن خط، Enter بزنید' },
    { key: 'viewMore.label', label: 'متن «مشاهده بیشتر»', type: 'text', help: 'خالی = بدون دکمه' },
    { key: 'viewMore.href', label: 'لینک «مشاهده بیشتر»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
  ],
  defaults: {
    title: 'محصولات\nمشابه',
    viewMore: { label: 'مشاهده محصولات بیشتر', href: '/shop' },
    collection: { source: 'related', limit: 10 },
  },
})
