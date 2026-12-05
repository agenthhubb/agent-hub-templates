import { defineBlock } from '@templates/core'
import CheckoutForm from './CheckoutForm.vue'

export interface ShippingMethod {
  id: string
  title: string
  text: string
  /** Toman; 0 = free */
  price: number
  icon: 'truck' | 'delivery' | 'store'
}

export interface PaymentMethod {
  id: string
  title: string
  text: string
  icon: 'card' | 'wallet'
}

export interface CheckoutFormProps {
  addressTitle: string
  shippingTitle: string
  paymentTitle: string
  shippingMethods: ShippingMethod[]
  paymentMethods: PaymentMethod[]
  /** free shipping from this total (Toman); 0 = never */
  freeShippingOver: number
  submitLabel: string
  terms: string
  successTitle: string
  successText: string
  successAction: { label: string; href: string }
  emptyText: string
  cartHref: string
}

export default defineBlock<CheckoutFormProps>({
  type: 'checkout-form',
  label: 'تکمیل سفارش',
  description: 'نشانی گیرنده، روش ارسال، روش پرداخت و خلاصهٔ سفارش؛ با اعتبارسنجی فرم.',
  category: 'commerce',
  component: CheckoutForm,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'addressTitle', label: 'عنوان بخش نشانی', type: 'text' },
    { key: 'shippingTitle', label: 'عنوان بخش ارسال', type: 'text' },
    { key: 'paymentTitle', label: 'عنوان بخش پرداخت', type: 'text' },
    {
      key: 'shippingMethods',
      label: 'روش‌های ارسال',
      type: 'list',
      itemLabel: 'روش ارسال',
      fields: [
        { key: 'id', label: 'شناسه', type: 'text' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'text' },
        { key: 'price', label: 'هزینه (تومان)', type: 'number', min: 0, step: 1000 },
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'کامیون', value: 'truck' }, { label: 'پیک', value: 'delivery' }, { label: 'فروشگاه', value: 'store' }] },
      ],
    },
    {
      key: 'paymentMethods',
      label: 'روش‌های پرداخت',
      type: 'list',
      itemLabel: 'روش پرداخت',
      fields: [
        { key: 'id', label: 'شناسه', type: 'text' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'text' },
        { key: 'icon', label: 'آیکون', type: 'select', options: [{ label: 'کارت', value: 'card' }, { label: 'کیف پول', value: 'wallet' }] },
      ],
    },
    { key: 'freeShippingOver', label: 'ارسال رایگان از مبلغ (تومان)', type: 'number', min: 0, step: 100000 },
    { key: 'submitLabel', label: 'متن دکمهٔ ثبت', type: 'text' },
    { key: 'terms', label: 'متن قوانین', type: 'richtext' },
    { key: 'successTitle', label: 'عنوان پس از ثبت', type: 'text' },
    { key: 'successText', label: 'متن پس از ثبت', type: 'textarea' },
    { key: 'successAction.label', label: 'دکمهٔ پس از ثبت', type: 'text' },
    { key: 'successAction.href', label: 'لینک دکمهٔ پس از ثبت', type: 'link' },
    { key: 'emptyText', label: 'متن سبد خالی', type: 'textarea' },
    { key: 'cartHref', label: 'لینک سبد خرید', type: 'link' },
  ],
  defaults: {
    addressTitle: 'اطلاعات گیرنده',
    shippingTitle: 'روش ارسال',
    paymentTitle: 'روش پرداخت',
    shippingMethods: [
      { id: 'post', title: 'پست پیشتاز', text: 'تحویل ۲ تا ۴ روز کاری در سراسر کشور', price: 90000, icon: 'truck' },
      { id: 'courier', title: 'پیک فوری (اهواز)', text: 'تحویل همان روز برای سفارش‌های قبل از ساعت ۱۶', price: 60000, icon: 'delivery' },
      { id: 'pickup', title: 'تحویل حضوری از فروشگاه', text: 'اهواز، کیانپارس، خیابان ۷ غربی', price: 0, icon: 'store' },
    ],
    paymentMethods: [
      { id: 'online', title: 'پرداخت اینترنتی', text: 'با همهٔ کارت‌های بانکی عضو شتاب', icon: 'card' },
      { id: 'cod', title: 'پرداخت در محل', text: 'فقط برای پیک اهواز و تحویل حضوری', icon: 'wallet' },
    ],
    freeShippingOver: 5000000,
    submitLabel: 'ثبت سفارش و پرداخت',
    terms: 'ثبت سفارش به معنای پذیرش **قوانین و مقررات** آی شاپ است.',
    successTitle: 'سفارش شما ثبت شد',
    successText: 'جزئیات سفارش و کد رهگیری به شمارهٔ موبایل شما پیامک می‌شود. همکاران ما برای هماهنگی ارسال با شما تماس می‌گیرند.',
    successAction: { label: 'بازگشت به فروشگاه', href: '/shop' },
    emptyText: 'سبد خرید شما خالی است؛ ابتدا کالایی به سبد اضافه کنید.',
    cartHref: '/cart',
  },
})
