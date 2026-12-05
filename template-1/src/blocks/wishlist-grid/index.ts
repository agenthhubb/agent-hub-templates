import { defineBlock } from '@templates/core'
import WishlistGrid from './WishlistGrid.vue'

export interface WishlistGridProps {
  title: string
  emptyTitle: string
  emptyText: string
  emptyAction: { label: string; href: string }
}

export default defineBlock<WishlistGridProps>({
  type: 'wishlist-grid',
  label: 'علاقه‌مندی‌ها',
  description: 'محصولاتی که بازدیدکننده پسندیده است، با حالت خالی.',
  category: 'commerce',
  component: WishlistGrid,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'emptyTitle', label: 'عنوان حالت خالی', type: 'text' },
    { key: 'emptyText', label: 'متن حالت خالی', type: 'textarea' },
    { key: 'emptyAction.label', label: 'دکمهٔ حالت خالی', type: 'text' },
    { key: 'emptyAction.href', label: 'لینک دکمهٔ حالت خالی', type: 'link' },
  ],
  defaults: {
    title: 'محصولات **مورد علاقه**',
    emptyTitle: 'هنوز چیزی نپسندیده‌اید',
    emptyText: 'روی قلب هر محصول بزنید تا اینجا ذخیره شود و بعداً راحت پیدایش کنید.',
    emptyAction: { label: 'گشتی در فروشگاه بزنید', href: '/shop' },
  },
})
