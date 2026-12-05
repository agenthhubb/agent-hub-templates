import { defineBlock } from '@templates/core'
import CategoryShowcase from './CategoryShowcase.vue'

export interface CategoryTile {
  title: string
  image: string
  href: string
  /** wide or compact pill */
  size: 'sm' | 'lg'
}

export interface CategoryShowcaseProps {
  title: string
  items: CategoryTile[]
}

export default defineBlock<CategoryShowcaseProps>({
  type: 'category-showcase',
  label: 'دسته‌بندی‌های برتر',
  description: 'پنل زرد با کارت‌های کپسولی دسته‌بندی و اسلایدر.',
  category: 'commerce',
  component: CategoryShowcase,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    {
      key: 'items',
      label: 'دسته‌بندی‌ها',
      type: 'list',
      itemLabel: 'دسته‌بندی',
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'href', label: 'لینک', type: 'link' },
        { key: 'size', label: 'اندازه', type: 'select', options: [{ label: 'کوچک', value: 'sm' }, { label: 'بزرگ', value: 'lg' }] },
      ],
    },
  ],
  defaults: {
    title: '**دسته بندی** های برتر',
    items: [
      { title: 'عینک آفتابی', image: '/media/categories/sunglasses.svg', href: '/shop/sunglasses', size: 'sm' },
      { title: 'اکسسوری و لوازم جانبی', image: '/media/categories/accessories.svg', href: '/shop/accessories', size: 'lg' },
      { title: 'لنز چشم', image: '/media/categories/lenses.svg', href: '/shop/contact-lenses', size: 'sm' },
      { title: 'عینک طبی', image: '/media/categories/eyeglasses.svg', href: '/shop/eyeglasses', size: 'lg' },
      { title: 'عدسی عینک', image: '/media/categories/lens.svg', href: '/shop/lenses', size: 'sm' },
    ],
  },
})
