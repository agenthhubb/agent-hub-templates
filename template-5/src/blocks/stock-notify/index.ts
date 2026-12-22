import { defineBlock } from '@templates/core'
import StockNotify from './StockNotify.vue'

export interface StockNotifyProps {
  title: string
  emphasis: string
  placeholder: string
  submitLabel: string
  successMessage: string
}

export default defineBlock<StockNotifyProps>({
  type: 'stock-notify',
  label: 'خبرم کن',
  description: 'نوار نعنایی برای ثبت شمارهٔ موبایل و اطلاع از تخفیف یا موجود شدن محصول.',
  category: 'cta',
  component: StockNotify,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات رنگی: **کلمه**' },
    { key: 'emphasis', label: 'رنگ کلمات رنگی', type: 'color', help: 'خالی = رنگ اصلی قالب' },
    { key: 'placeholder', label: 'متن راهنمای ورودی', type: 'text' },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successMessage', label: 'پیام پس از ثبت', type: 'text' },
  ],
  defaults: {
    title: 'برای اطلاع رسانی **تخفیف** و **موجود شدن** محصول شماره همراه خود را وارد کنید',
    emphasis: '',
    placeholder: '09xx xxx xxxx',
    submitLabel: 'ثبت',
    successMessage: 'ثبت شد؛ به محض تخفیف یا موجود شدن، پیامک می‌گیرید.',
  },
})
