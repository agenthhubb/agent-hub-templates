import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductGrid from './ProductGrid.vue'

export type ProductSort = 'default' | 'sold' | 'newest' | 'cheap' | 'expensive' | 'discount'

export interface ProductGridProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  sort: ProductSort
  pageSize: number
}

export const sortOptions = [
  { label: 'ترتیب فهرست', value: 'default' },
  { label: 'پرفروش‌ترین', value: 'sold' },
  { label: 'جدیدترین', value: 'newest' },
  { label: 'ارزان‌ترین', value: 'cheap' },
  { label: 'گران‌ترین', value: 'expensive' },
  { label: 'بیشترین تخفیف', value: 'discount' },
]

export default defineBlock<ProductGridProps>({
  type: 'product-grid',
  label: 'شبکهٔ محصولات',
  description: 'عنوان، دکمهٔ «مشاهده بیشتر» و شبکهٔ چهارستونی محصولات با صفحه‌بندی.',
  category: 'commerce',
  component: ProductGrid,
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'برای شکستن خط، Enter بزنید' },
    { key: 'viewMore.label', label: 'متن «مشاهده بیشتر»', type: 'text' },
    { key: 'viewMore.href', label: 'لینک «مشاهده بیشتر»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'sort', label: 'مرتب‌سازی', type: 'select', options: sortOptions },
    { key: 'pageSize', label: 'تعداد در هر صفحه', type: 'number', min: 4, max: 24, step: 4 },
  ],
  defaults: {
    title: 'پرفروش ترین\nمحصولات',
    viewMore: { label: 'مشاهده محصولات بیشتر', href: '/shop?sort=sold' },
    collection: { source: 'all', limit: 40 },
    sort: 'sold',
    pageSize: 8,
  },
})
