import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductPanel from './ProductPanel.vue'

export interface ProductPanelProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  /** `full`: cards sit inside a red panel; `top`: the panel covers the upper half and cards hang below; `none`: no panel */
  panel: 'full' | 'top' | 'none'
}

export default defineBlock<ProductPanelProps>({
  type: 'product-panel',
  label: 'پنل محصولات',
  description: 'عنوان با خط و «مشاهده همه»، و ردیف لغزندهٔ کارت‌های محصول روی پنل قرمز با فلش‌های مربعی.',
  category: 'commerce',
  component: ProductPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    {
      key: 'panel',
      label: 'پنل پس‌زمینه',
      type: 'select',
      options: [
        { label: 'پنل کامل', value: 'full' },
        { label: 'نیمهٔ بالا', value: 'top' },
        { label: 'بدون پنل', value: 'none' },
      ],
    },
  ],
  defaults: {
    title: 'محصولات\nتخـفیـف‌دار',
    viewMore: { label: 'مشاهده همه', href: '/shop?off=1&sort=discount' },
    collection: { source: 'tag', value: 'offer', limit: 10 },
    panel: 'full',
  },
})
