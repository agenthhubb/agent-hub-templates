import { defineBlock } from '@templates/core'
import ProductDetail from './ProductDetail.vue'

export interface ProductDetailProps {
  cartHref: string
  compareHref: string
  shopLabel: string
  addToCartLabel: string
  expiryLabel: string
  notifyHref: string
}

export default defineBlock<ProductDetailProps>({
  type: 'product-detail',
  label: 'جزئیات محصول',
  description: 'مسیر صفحه، گالری با تصاویر کوچک گرد و درصد تخفیف، کارت اطلاعات با قیمت، ستاره‌های سبز، تاریخ انقضا، ویژگی‌ها، رنگ و دکمهٔ افزودن به سبد.',
  category: 'commerce',
  component: ProductDetail,
  requires: ['product'],
  settings: { spacing: 'sm', surface: 'tint' },
  fields: [
    { key: 'shopLabel', label: 'عنوان اول مسیر', type: 'text' },
    { key: 'addToCartLabel', label: 'متن دکمهٔ خرید', type: 'text' },
    { key: 'expiryLabel', label: 'عنوان تاریخ انقضا', type: 'text' },
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'compareHref', label: 'لینک مقایسه', type: 'link' },
    { key: 'notifyHref', label: 'لینک «خبرم کن» (ناموجود)', type: 'link' },
  ],
  defaults: {
    shopLabel: 'فروشگاه',
    addToCartLabel: 'افزودن به سبد خرید',
    expiryLabel: 'تاریخ انقضا',
    cartHref: '/cart',
    compareHref: '/compare',
    notifyHref: '#notify',
  },
})
