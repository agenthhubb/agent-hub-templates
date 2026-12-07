import { defineBlock, type CollectionQuery } from '@templates/core'
import CategoryShowcase from './CategoryShowcase.vue'

export interface CategoryShowcaseProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  feature: { title: string; image: string; href: string; background: string }
  /** show the store's mark in the badge on the card's corner */
  showBadge: boolean
}

export default defineBlock<CategoryShowcaseProps>({
  type: 'category-showcase',
  label: 'ویترین یک دسته',
  description: 'کارت بلند نارنجی دسته با نشان فروشگاه در بریدگی گوشه و تصویر محصولات، کنار ردیف لغزندهٔ کارت‌های همان دسته.',
  category: 'commerce',
  component: CategoryShowcase,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'feature.title', label: 'عنوان کارت دسته', type: 'textarea' },
    { key: 'feature.image', label: 'تصویر کارت دسته', type: 'image' },
    { key: 'feature.href', label: 'لینک کارت دسته', type: 'link' },
    { key: 'feature.background', label: 'رنگ کارت دسته', type: 'color', help: 'خالی = رنگ تأکیدی قالب' },
    { key: 'showBadge', label: 'نشان فروشگاه روی کارت', type: 'boolean' },
  ],
  defaults: {
    title: 'مـحـصـولات\nشبکه و تجهیزات شبکه',
    viewMore: { label: 'مشاهده همه', href: '/shop/network' },
    collection: { source: 'tag', value: 'network', limit: 6 },
    feature: { title: 'شبکه\nو تجهیزات شبکه', image: '/media/promo/network.svg', href: '/shop/network', background: '' },
    showBadge: true,
  },
})
