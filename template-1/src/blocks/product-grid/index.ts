import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductGrid from './ProductGrid.vue'

export interface ProductGridProps {
  title: string
  collection: CollectionQuery
  pageSize: number
  showFilters: boolean
}

export default defineBlock<ProductGridProps>({
  type: 'product-grid',
  label: 'شبکهٔ محصولات',
  description: 'فهرست محصولات با فیلتر دسته‌بندی، مرتب‌سازی، جستجو (?q=) و «نمایش بیشتر».',
  category: 'commerce',
  component: ProductGrid,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'pageSize', label: 'تعداد در هر صفحه', type: 'number', min: 4, max: 48, step: 4 },
    { key: 'showFilters', label: 'نمایش فیلترها', type: 'boolean' },
  ],
  defaults: { title: '**همه** محصولات', collection: { source: 'all', limit: 200 }, pageSize: 8, showFilters: true },
})
