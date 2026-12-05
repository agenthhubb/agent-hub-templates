import { defineBlock } from '@templates/core'
import { sortOptions, type ProductSort } from '../product-grid'
import ProductTabs from './ProductTabs.vue'

export interface ProductTab {
  label: string
  icon: 'smartphone' | 'laptop' | 'earbuds' | 'tablet' | 'headphones' | 'watch' | 'cable'
  /** category id from the catalog */
  categoryId: string
}

export interface ProductTabsProps {
  title: string
  tabs: ProductTab[]
  sort: ProductSort
  pageSize: number
}

export default defineBlock<ProductTabsProps>({
  type: 'product-tabs',
  label: 'محصولات با زبانه',
  description: 'محصولات هر دسته‌بندی در یک زبانه با آیکون، شبکهٔ چهارستونی و صفحه‌بندی.',
  category: 'commerce',
  component: ProductTabs,
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'برای شکستن خط، Enter بزنید' },
    {
      key: 'tabs',
      label: 'زبانه‌ها',
      type: 'list',
      itemLabel: 'زبانه',
      maxItems: 8,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'موبایل', value: 'smartphone' },
            { label: 'لپ تاپ', value: 'laptop' },
            { label: 'هندزفری', value: 'earbuds' },
            { label: 'تبلت', value: 'tablet' },
            { label: 'هدفون', value: 'headphones' },
            { label: 'ساعت', value: 'watch' },
            { label: 'کابل', value: 'cable' },
          ],
        },
        { key: 'categoryId', label: 'شناسهٔ دسته‌بندی', type: 'text' },
      ],
    },
    { key: 'sort', label: 'مرتب‌سازی', type: 'select', options: sortOptions },
    { key: 'pageSize', label: 'تعداد در هر صفحه', type: 'number', min: 4, max: 16, step: 4 },
  ],
  defaults: {
    title: 'جدیدترین\nمحصولات',
    sort: 'newest',
    pageSize: 8,
    tabs: [
      { label: 'موبایل', icon: 'smartphone', categoryId: 'mobile' },
      { label: 'لپ تاپ', icon: 'laptop', categoryId: 'laptop' },
      { label: 'تجهیزات دیجیتال', icon: 'earbuds', categoryId: 'digital' },
      { label: 'تبلت', icon: 'tablet', categoryId: 'tablet' },
      { label: 'هدفون', icon: 'headphones', categoryId: 'headphones' },
      { label: 'ساعت هوشمند', icon: 'watch', categoryId: 'smartwatch' },
    ],
  },
})
