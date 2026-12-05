import { defineBlock } from '@templates/core'
import NewsletterBlock from './NewsletterBlock.vue'

export interface NewsletterProps {
  title: string
  text: string
  placeholder: string
  buttonLabel: string
  successMessage: string
}

export default defineBlock<NewsletterProps>({
  type: 'newsletter',
  label: 'عضویت در خبرنامه',
  description: 'فرم یک‌خطی ایمیل/موبایل برای تخفیف‌ها و خبرها.',
  category: 'cta',
  component: NewsletterBlock,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'placeholder', label: 'متن راهنمای ورودی', type: 'text' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successMessage', label: 'پیام موفقیت', type: 'text' },
  ],
  defaults: {
    title: '**عضویت** در خبرنامه',
    text: 'اولین نفری باشید که از تخفیف‌ها، کالکشن‌های تازه و مطالب مجله باخبر می‌شود.',
    placeholder: 'ایمیل یا شماره موبایل',
    buttonLabel: 'عضویت',
    successMessage: 'عضویت شما ثبت شد. ممنون!',
  },
})
