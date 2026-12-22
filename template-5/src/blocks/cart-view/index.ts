import { defineBlock } from '@templates/core'
import CartView from './CartView.vue'

export interface CartViewProps {
  title: string
  /** Toman; 0 = always free */
  shippingFee: number
  /** free shipping from this cart total (Toman); 0 = never free */
  freeShippingOver: number
  checkout: { label: string; href: string }
  continueShopping: { label: string; href: string }
  note: string
  emptyTitle: string
  emptyText: string
  emptyAction: { label: string; href: string }
}

export default defineBlock<CartViewProps>({
  type: 'cart-view',
  label: 'سبد خرید',
  description: 'کالاهای سبد با رنگ انتخابی، تغییر تعداد و حذف، خلاصهٔ هزینه‌ها و پیشرفت تا ارسال رایگان.',
  category: 'commerce',
  component: CartView,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'shippingFee', label: 'هزینهٔ ارسال (تومان)', type: 'number', min: 0, step: 1000 },
    { key: 'freeShippingOver', label: 'ارسال رایگان از مبلغ (تومان)', type: 'number', min: 0, step: 100000, help: '۰ یعنی ارسال رایگان ندارد' },
    { key: 'checkout.label', label: 'متن دکمهٔ ادامه', type: 'text' },
    { key: 'checkout.href', label: 'لینک دکمهٔ ادامه', type: 'link' },
    { key: 'continueShopping.label', label: 'متن ادامهٔ خرید', type: 'text' },
    { key: 'continueShopping.href', label: 'لینک ادامهٔ خرید', type: 'link' },
    { key: 'note', label: 'یادداشت زیر خلاصه', type: 'textarea' },
    { key: 'emptyTitle', label: 'عنوان سبد خالی', type: 'text' },
    { key: 'emptyText', label: 'متن سبد خالی', type: 'textarea' },
    { key: 'emptyAction.label', label: 'دکمهٔ سبد خالی', type: 'text' },
    { key: 'emptyAction.href', label: 'لینک دکمهٔ سبد خالی', type: 'link' },
  ],
  defaults: {
    title: 'سبد خرید',
    shippingFee: 45000,
    freeShippingOver: 1000000,
    checkout: { label: 'ادامه و ثبت سفارش', href: '/checkout' },
    continueShopping: { label: 'ادامهٔ خرید', href: '/shop' },
    note: 'محصولات سبد شما رزرو نشده‌اند؛ برای قطعی شدن خرید، سفارش را ثبت کنید. داروهای نسخه‌ای را از صفحهٔ خدمات سفارش دهید.',
    emptyTitle: 'سبد خرید شما خالی است',
    emptyText: 'هنوز محصولی به سبد اضافه نکرده‌اید. از میان پیشنهادهای امروز یا دسته‌بندی‌های فروشگاه انتخاب کنید.',
    emptyAction: { label: 'رفتن به فروشگاه', href: '/shop' },
  },
})
