import { defineBlock } from '@templates/core'
import ContactCta from './ContactCta.vue'

export interface ContactCtaProps {
  title: string
  emphasis: string
  text: string
  image: string
  submitLabel: string
  successMessage: string
}

export default defineBlock<ContactCtaProps>({
  type: 'contact-cta',
  label: 'مشاوره پیش از خرید',
  description: 'نوار سرمه‌ای تا لبهٔ صفحه با عنوان، فرم درخواست مشاوره (نام، ایمیل، موضوع) و تصویر تلفن.',
  category: 'cta',
  component: ContactCta,
  settings: { spacing: 'lg' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ رنگی: **کلمه**' },
    { key: 'emphasis', label: 'رنگ کلمهٔ رنگی', type: 'color' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'image', label: 'تصویر', type: 'image' },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successMessage', label: 'پیام پس از ارسال', type: 'text' },
  ],
  defaults: {
    title: 'سؤال یا **پیگیری سفارش**؟ از ما بپرس',
    emphasis: '#ffe08a',
    text: 'برای مشاورهٔ پیش از خرید یا پیگیری سفارش، فرم زیر را پر کنید تا کارشناس ما در اولین فرصت با شما تماس بگیرد.',
    image: '/media/contact/telephone.svg',
    submitLabel: 'ثبت',
    successMessage: 'درخواست شما ثبت شد؛ کارشناسان ما به‌زودی با شما تماس می‌گیرند.',
  },
})
