import { defineBlock } from '@templates/core'
import NewsletterBlock from './NewsletterBlock.vue'

export interface NewsletterProps {
  title: string
  subtitle: string
  placeholder: string
  submitLabel: string
  text: string
  phone: string
  email: string
  successMessage: string
}

export default defineBlock<NewsletterProps>({
  type: 'newsletter',
  label: 'عضویت در خبرنامه',
  description: 'کارت سفید با فرم ایمیل، توضیح کوتاه و راه‌های تماس.',
  category: 'cta',
  component: NewsletterBlock,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمهٔ هایلایت: **کلمه**' },
    { key: 'subtitle', label: 'زیرعنوان', type: 'text' },
    { key: 'placeholder', label: 'متن راهنمای ورودی', type: 'text' },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'phone', label: 'تلفن', type: 'text' },
    { key: 'email', label: 'ایمیل', type: 'text' },
    { key: 'successMessage', label: 'پیام پس از عضویت', type: 'text' },
  ],
  defaults: {
    title: 'با عضویت در **خبرنامه**',
    subtitle: 'هیچ خبری را از دست نخواهید داد',
    placeholder: 'ایمیل خود را وارد کنید',
    submitLabel: 'ثبت ایمیل',
    text: 'چه دنبال گجت‌های مدرن باشی، چه به ابزارهای ساده و کاربردی علاقه‌مند باشی، ما در موبایل‌مارکت دقیقاً همون چیزی رو داریم که به سبک زندگیت میاد. ما اینجاییم تا با پشتیبانی دقیق، تجربه‌ای مطمئن و لذت‌بخش از خرید تکنولوژی رو برات رقم بزنیم.',
    phone: '۰۹۱۲۶۶۶۸۶۳۹',
    email: 'info@mobilemarket.com',
    successMessage: 'عضویت شما ثبت شد؛ تخفیف‌های تازه را زودتر از همه دریافت می‌کنید.',
  },
})
