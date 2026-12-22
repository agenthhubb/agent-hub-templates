import { defineBlock } from '@templates/core'
import ShopListing from './ShopListing.vue'

export interface ShopListingProps {
  pageSize: number
  priceRanges: Array<{ label: string; min: number; max: number }>
  emptyTitle: string
  emptyText: string
}

export default defineBlock<ShopListingProps>({
  type: 'shop-listing',
  label: 'فهرست فروشگاه',
  description: 'همهٔ محصولات با فیلتر دسته، برند، قیمت، موجودی و تخفیف، جستجو، مرتب‌سازی و صفحه‌بندی؛ وضعیت فیلترها در آدرس صفحه می‌ماند.',
  category: 'commerce',
  component: ShopListing,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'pageSize', label: 'تعداد در هر صفحه', type: 'number', min: 6, max: 36, step: 3 },
    {
      key: 'priceRanges',
      label: 'بازه‌های قیمت',
      type: 'list',
      itemLabel: 'بازه',
      maxItems: 6,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'min', label: 'از (تومان)', type: 'number', min: 0, step: 1000000 },
        { key: 'max', label: 'تا (تومان، ۰ = بدون سقف)', type: 'number', min: 0, step: 1000000 },
      ],
    },
    { key: 'emptyTitle', label: 'عنوان نتیجهٔ خالی', type: 'text' },
    { key: 'emptyText', label: 'متن نتیجهٔ خالی', type: 'textarea' },
  ],
  defaults: {
    pageSize: 12,
    priceRanges: [
      { label: 'تا ۳۰۰ هزار تومان', min: 0, max: 300_000 },
      { label: '۳۰۰ تا ۷۰۰ هزار تومان', min: 300_000, max: 700_000 },
      { label: '۷۰۰ هزار تا ۱٫۵ میلیون تومان', min: 700_000, max: 1_500_000 },
      { label: 'بیشتر از ۱٫۵ میلیون تومان', min: 1_500_000, max: 0 },
    ],
    emptyTitle: 'محصولی با این فیلترها پیدا نشد',
    emptyText: 'چند فیلتر را بردارید یا عبارت جستجو را کوتاه‌تر کنید.',
  },
})
