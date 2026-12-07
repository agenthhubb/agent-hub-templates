import { defineBlock } from '@templates/core'
import ProductDetail from './ProductDetail.vue'

export interface ProductDetailProps {
  cartHref: string
  compareHref: string
  addToCartLabel: string
  offerLabel: string
  perks: Array<{ icon: 'shield-solid' | 'truck-color' | 'check-circle' | 'gift'; text: string }>
  priceNote: string
}

export default defineBlock<ProductDetailProps>({
  type: 'product-detail',
  label: 'جزئیات محصول',
  description: 'گالری با بزرگ‌نمایی، مشخصات کلیدی در کاشی‌ها، موجودی، و جعبهٔ خرید با زمان پیشنهاد شگفت‌انگیز، رنگ، تعداد و افزودن به سبد.',
  category: 'commerce',
  component: ProductDetail,
  requires: ['product'],
  settings: { spacing: 'sm' },
  fields: [
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'compareHref', label: 'لینک مقایسه', type: 'link' },
    { key: 'addToCartLabel', label: 'متن دکمهٔ خرید', type: 'text' },
    { key: 'offerLabel', label: 'عنوان نوار پیشنهاد', type: 'text' },
    {
      key: 'perks',
      label: 'مزایای خرید',
      type: 'list',
      itemLabel: 'مزیت',
      maxItems: 4,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'سپر', value: 'shield-solid' }, { label: 'کامیون', value: 'truck-color' }, { label: 'تیک', value: 'check-circle' }, { label: 'هدیه', value: 'gift' }] },
        { key: 'text', label: 'متن', type: 'text', help: '{warranty} = گارانتی همین محصول' },
      ],
    },
    { key: 'priceNote', label: 'یادداشت قیمت', type: 'text', help: 'خالی = نمایش داده نمی‌شود' },
  ],
  defaults: {
    cartHref: '/cart',
    compareHref: '/compare',
    addToCartLabel: 'افزودن به سبد خرید',
    offerLabel: 'پیشنهاد شگفت انگیز',
    perks: [
      { icon: 'shield-solid', text: '{warranty} ضمانت' },
      { icon: 'truck-color', text: 'ارسال ۱ تا ۳ روز کاری' },
      { icon: 'check-circle', text: 'محصول اورجینال' },
    ],
    priceNote: 'زمان بروزرسانی قیمت: ۱ روز گذشته',
  },
})
