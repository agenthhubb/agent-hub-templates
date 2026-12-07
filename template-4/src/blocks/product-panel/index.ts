import { defineBlock, type CollectionQuery } from '@templates/core'
import ProductPanel from './ProductPanel.vue'

export interface PanelTab {
  label: string
  /** comma-separated category ids; empty = the block's own collection */
  categories: string
}

export interface ProductPanelProps {
  title: string
  viewMore: { label: string; href: string }
  collection: CollectionQuery
  /** `sand`: beige panel; `dark`: deep green panel with white title; `none`: cards on the page */
  tone: 'sand' | 'dark' | 'none'
  /** filter chips next to the title; leave empty for none */
  tabs: PanelTab[]
}

export default defineBlock<ProductPanelProps>({
  type: 'product-panel',
  label: 'پنل محصولات',
  description: 'عنوان دوخطی، دکمه‌های فیلتر دسته و «مشاهده همه»؛ ردیف لغزندهٔ کارت‌های محصول با نوار فروش و صفحه‌شمار، روی پنل کرم، سبز تیره یا بدون پنل.',
  category: 'commerce',
  component: ProductPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود؛ برای کشیدگی حروف از «ـ» استفاده کنید' },
    { key: 'viewMore.label', label: 'متن «مشاهده همه»', type: 'text', help: 'خالی = بدون لینک' },
    { key: 'viewMore.href', label: 'لینک «مشاهده همه»', type: 'link' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
    {
      key: 'tone',
      label: 'پس‌زمینه',
      type: 'select',
      options: [
        { label: 'پنل کرم', value: 'sand' },
        { label: 'پنل سبز تیره', value: 'dark' },
        { label: 'بدون پنل', value: 'none' },
      ],
    },
    {
      key: 'tabs',
      label: 'دکمه‌های فیلتر',
      type: 'list',
      itemLabel: 'دکمه',
      maxItems: 5,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'categories', label: 'شناسهٔ دسته‌ها', type: 'text', help: 'با ویرگول جدا کنید، مثل components,case؛ خالی = همهٔ محصولات این بخش' },
      ],
    },
  ],
  defaults: {
    title: 'جدیدترین\nمـحـصـولات',
    viewMore: { label: 'مشاهده همه', href: '/shop?sort=newest' },
    collection: { source: 'tag', value: 'new', limit: 12 },
    tone: 'sand',
    tabs: [
      { label: 'همه', categories: '' },
      { label: 'گیمینگ', categories: 'gaming' },
      { label: 'قطعات کامپیوتر', categories: 'components,case' },
      { label: 'لپ تاپ', categories: 'laptop' },
    ],
  },
})
