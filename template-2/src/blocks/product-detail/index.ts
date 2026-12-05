import { defineBlock } from '@templates/core'
import ProductDetail from './ProductDetail.vue'

export interface ProductDetailProps {
  cartHref: string
  compareHref: string
  addToCartLabel: string
  offerLabel: string
  /** length of the rolling offer window shown on discounted products (hours) */
  offerHours: number
  perks: Array<{ icon: 'shield-check' | 'truck' | 'box' | 'headset' | 'gift'; text: string }>
  specsLabel: string
}

export default defineBlock<ProductDetailProps>({
  type: 'product-detail',
  label: 'جزئیات محصول',
  description: 'گالری، زمان پیشنهاد، رنگ‌ها، مشخصات کلیدی و جعبهٔ خرید (تعداد، سبد، علاقه‌مندی، مقایسه، اشتراک‌گذاری) برای محصولِ آدرس.',
  category: 'commerce',
  component: ProductDetail,
  requires: ['product'],
  settings: { spacing: 'sm' },
  fields: [
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'compareHref', label: 'لینک مقایسه', type: 'link' },
    { key: 'addToCartLabel', label: 'متن دکمهٔ خرید', type: 'text' },
    { key: 'offerLabel', label: 'عنوان نوار پیشنهاد', type: 'text' },
    { key: 'offerHours', label: 'طول پیشنهاد (ساعت)', type: 'number', min: 1, max: 168 },
    { key: 'perks', label: 'مزایای خرید', type: 'list', itemLabel: 'مزیت', maxItems: 4, fields: [{ key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'ضمانت', value: 'shield-check' }, { label: 'ارسال', value: 'truck' }, { label: 'بازگشت', value: 'box' }, { label: 'پشتیبانی', value: 'headset' }, { label: 'هدیه', value: 'gift' }] }, { key: 'text', label: 'متن', type: 'text' }] },
    { key: 'specsLabel', label: 'عنوان ویژگی‌ها', type: 'text' },
  ],
  defaults: {
    cartHref: '/cart',
    compareHref: '/compare',
    addToCartLabel: 'افزودن به سبد',
    offerLabel: 'پیشنهاد شگفت انگیز',
    offerHours: 24,
    perks: [
      { icon: 'shield-check', text: 'گارانتی ۱۸ ماهه و ضمانت اصالت کالا' },
      { icon: 'truck', text: 'ارسال همان روز در تهران؛ رایگان بالای ۵ میلیون' },
      { icon: 'box', text: '۷ روز ضمانت بازگشت کالا' },
    ],
    specsLabel: 'ویژگی ها',
  },
})
