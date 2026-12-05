import { defineBlock, type CollectionQuery } from '@templates/core'
import BestsellerShowcase from './BestsellerShowcase.vue'

export interface BestsellerShowcaseProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  promo: { image: string; alt: string; href: string }
}

export default defineBlock<BestsellerShowcaseProps>({
  type: 'bestseller-showcase',
  label: 'پرفروش‌ها با کاشی تبلیغاتی',
  description: 'کاشی قرمز تصویری در کنار ردیف لغزندهٔ کارت‌های محصول با فلش‌های ساده.',
  category: 'commerce',
  component: BestsellerShowcase,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    { key: 'promo.image', label: 'تصویر کاشی', type: 'image' },
    { key: 'promo.alt', label: 'متن جایگزین تصویر', type: 'text' },
    { key: 'promo.href', label: 'لینک کاشی', type: 'link' },
  ],
  defaults: {
    title: 'محصولات\nپـر فـروش',
    viewMore: { label: 'مشاهده همه', href: '/shop?sort=sold' },
    collection: { source: 'tag', value: 'bestseller', limit: 10 },
    promo: { image: '/media/promo/gifts-tile.svg', alt: 'جعبهٔ هدیه پر از گجت‌های پرفروش', href: '/shop?sort=sold' },
  },
})
