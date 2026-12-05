import { defineBlock } from '@templates/core'
import ContactForm from './ContactForm.vue'

export interface ContactFormProps {
  title: string
  text: string
  subjects: string[]
  submitLabel: string
  successMessage: string
  mapImage: string
  mapLink: string
  address: string
  hours: string
}

export default defineBlock<ContactFormProps>({
  type: 'contact-form',
  label: 'فرم تماس',
  description: 'فرم پیام (نام، موبایل، موضوع، متن) کنار نقشه و نشانی فروشگاه.',
  category: 'cta',
  component: ContactForm,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'subjects', label: 'موضوع‌ها', type: 'list', itemLabel: 'موضوع', fields: [{ key: '', label: 'عنوان', type: 'text' }] },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successMessage', label: 'پیام پس از ارسال', type: 'text' },
    { key: 'mapImage', label: 'تصویر نقشه', type: 'image' },
    { key: 'mapLink', label: 'لینک مسیریابی', type: 'link', help: 'لینک نشان، بلد یا گوگل‌مپ' },
    { key: 'address', label: 'نشانی', type: 'textarea' },
    { key: 'hours', label: 'ساعت کاری', type: 'text' },
  ],
  defaults: {
    title: 'برای ما **پیام** بگذارید',
    text: 'سوال، پیشنهاد یا انتقادی دارید؟ فرم را پر کنید؛ کارشناسان ما در کمتر از یک روز کاری پاسخ می‌دهند.',
    subjects: ['مشاوره خرید', 'پیگیری سفارش', 'بینایی سنجی', 'همکاری', 'سایر'],
    submitLabel: 'ارسال پیام',
    successMessage: 'پیام شما رسید؛ به زودی با شما تماس می‌گیریم.',
    mapImage: '/media/contact/map.svg',
    mapLink: '',
    address: 'اهواز، کیانپارس، خیابان ۷ غربی، پلاک ۲۱',
    hours: 'شنبه تا پنجشنبه، ۹ تا ۲۱',
  },
})
