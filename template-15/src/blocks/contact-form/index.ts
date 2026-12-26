import { defineBlock } from '@templates/core'
import ContactForm from './ContactForm.vue'

export interface ContactFormProps {
  title: string
  text: string
  ways: Array<{ icon: string; title: string; text: string; href: string }>
  topics: string[]
  buttonLabel: string
  successTitle: string
  successText: string
}

export default defineBlock<ContactFormProps>({
  type: 'contact-form',
  label: 'فرم تماس',
  description: 'راه‌های تماس در کنار فرم با بررسی خطا و پیام موفقیت.',
  category: 'cta',
  component: ContactForm,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'ways', label: 'راه‌های تماس', type: 'list', itemLabel: 'راه تماس', fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'توضیح', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'topics', label: 'موضوع‌ها', type: 'list', itemLabel: 'موضوع', fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successTitle', label: 'عنوان پس از ارسال', type: 'text' },
    { key: 'successText', label: 'متن پس از ارسال', type: 'text' },
  ],
  defaults: {
    title: 'برایمان بنویسید',
    text: 'معمولاً کمتر از یک روز کاری جواب می‌دهیم.',
    ways: [
      { icon: 'phone', title: '021 0000 0000', text: 'شنبه تا چهارشنبه، ۹ تا ۱۷', href: 'tel:02100000000' },
      { icon: 'mail', title: 'hello@nogap.example', text: 'برای فاکتور، همکاری و پیشنهاد', href: 'mailto:hello@nogap.example' },
      { icon: 'pin', title: 'تهران، خیابان نمونه، پلاک ۱۲', text: 'پیش از آمدن هماهنگ کنید', href: '' },
    ],
    topics: ['خرید و طرح‌ها', 'پشتیبانی فنی', 'طرح سازمانی', 'همکاری'],
    buttonLabel: 'ارسال پیام',
    successTitle: 'پیام شما رسید',
    successText: 'به‌زودی با شماره‌ای که نوشتید تماس می‌گیریم.',
  },
})
