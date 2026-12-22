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
  label: 'پیام و مشاوره',
  description: 'پنل نعنایی با عنوان، فرم پیام یا درخواست تماس (نام، موبایل، پیام) و تصویر تلفن.',
  category: 'cta',
  component: ContactCta,
  settings: { spacing: 'lg' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ رنگی: **کلمه**' },
    { key: 'emphasis', label: 'رنگ کلمهٔ رنگی', type: 'color', help: 'خالی = رنگ اصلی قالب' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'image', label: 'تصویر', type: 'image' },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successMessage', label: 'پیام پس از ارسال', type: 'text' },
  ],
  defaults: {
    title: 'سؤالی دارید؟ **از داروساز بپرسید**',
    emphasis: '',
    text: 'برای مشاوره دربارهٔ مصرف دارو و مکمل، انتخاب محصول یا پیگیری سفارش، فرم را پر کنید تا داروساز ما در اولین فرصت با شما تماس بگیرد.',
    image: '/media/contact/telephone.svg',
    submitLabel: 'ارسال پیام',
    successMessage: 'پیام شما ثبت شد؛ داروسازان ما به‌زودی با شما تماس می‌گیرند.',
  },
})
