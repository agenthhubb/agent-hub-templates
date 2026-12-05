import { defineBlock } from '@templates/core'
import type { NavLink } from '../site-header'
import ProductDetail from './ProductDetail.vue'

export interface ProductDetailProps {
  cartHref: string
  notice: string
  noticeEmoji: string
  descriptionLabel: string
  reviewsLabel: string
  categoriesTitle: string
  categories: NavLink[]
  addToCartLabel: string
}

export default defineBlock<ProductDetailProps>({
  type: 'product-detail',
  label: 'جزئیات محصول',
  description: 'گالری، قیمت، تعداد، افزودن به سبد، توضیحات و نظرات محصولِ صفحه.',
  category: 'commerce',
  component: ProductDetail,
  requires: ['product'],
  settings: { spacing: 'sm' },
  fields: [
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
    { key: 'notice', label: 'پیام بالای قیمت', type: 'richtext', help: 'برای پررنگ کردن: **کلمه**' },
    { key: 'noticeEmoji', label: 'ایموجی پیام', type: 'text' },
    { key: 'descriptionLabel', label: 'عنوان توضیحات', type: 'text' },
    { key: 'reviewsLabel', label: 'عنوان نظرات', type: 'text' },
    { key: 'categoriesTitle', label: 'عنوان کادر دسته‌بندی', type: 'text' },
    { key: 'categories', label: 'لینک‌های دسته‌بندی', type: 'list', itemLabel: 'لینک', fields: [{ key: 'label', label: 'عنوان', type: 'text' }, { key: 'href', label: 'آدرس', type: 'link' }] },
    { key: 'addToCartLabel', label: 'متن دکمهٔ خرید', type: 'text' },
  ],
  defaults: {
    cartHref: '/cart',
    notice: 'سفارش های بالای **۱ میلیون تومان**، ارسال **رایگان!**',
    noticeEmoji: '😍',
    descriptionLabel: 'توضیحات:',
    reviewsLabel: 'نظرات:',
    categoriesTitle: 'دسته بندی ها',
    categories: [
      { label: 'دسته بندی عینک شماره ۱', href: '/shop/sunglasses' },
      { label: 'دسته بندی لنز شماره ۲', href: '/shop/contact-lenses' },
      { label: 'دسته بندی اکسسوری شماره ۳', href: '/shop/accessories' },
      { label: 'دسته بندی عینک طبی', href: '/shop/eyeglasses' },
    ],
    addToCartLabel: 'افزودن به سبد خرید',
  },
})
