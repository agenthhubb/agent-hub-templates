import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductPanel from './ProductPanel.vue'

export interface ProductPanelProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  /** chip under each card: the discount, or the brand (discount when there is none) */
  badge: 'discount' | 'brand'
  /** `panel`: the design's light grey panel; `none`: cards straight on the page */
  tone: 'panel' | 'none'
}

export default defineBlock<ProductPanelProps>({
  type: 'product-panel',
  label: 'پنل محصولات',
  description: 'پنل خاکستری روشن با عنوان دوبخشی (کلمهٔ سبز)، فلش‌های گرد و «مشاهده همه»؛ ردیف لغزندهٔ کارت‌های سفید با درصد تخفیف یا نام برند.',
  category: 'commerce',
  component: ProductPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ سبز را بین ** ** بنویسید، مثل جدیدترین **محصولات**' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    {
      key: 'badge',
      label: 'برچسب کارت‌ها',
      type: 'select',
      options: [
        { label: 'درصد تخفیف', value: 'discount' },
        { label: 'نام برند', value: 'brand' },
      ],
    },
    {
      key: 'tone',
      label: 'پس‌زمینه',
      type: 'select',
      options: [
        { label: 'پنل خاکستری', value: 'panel' },
        { label: 'بدون پنل', value: 'none' },
      ],
    },
  ],
  defaults: {
    title: 'جدیدترین **محصولات**',
    viewMore: { label: 'مشاهده همه', href: '/shop?sort=newest' },
    collection: { source: 'tag', value: 'new', limit: 12 },
    badge: 'discount',
    tone: 'panel',
  },
})
