import { defineBlock } from '@templates/core'
import AuthForm from './AuthForm.vue'

export interface AuthFormProps {
  title: string
  subtitle: string
  askName: boolean
  sendLabel: string
  verifyLabel: string
  /** digits in the SMS code */
  codeLength: number
  /** seconds before "send again" */
  resendSeconds: number
  switchText: string
  switchLabel: string
  switchHref: string
  panelTitle: string
  benefits: string[]
  successTitle: string
  successText: string
}

export default defineBlock<AuthFormProps>({
  type: 'auth-form',
  label: 'ورود / ثبت‌نام',
  description: 'ورود با موبایل و کد پیامکی در کنار ربات سه‌بعدی.',
  category: 'cta',
  component: AuthForm,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'subtitle', label: 'زیرعنوان', type: 'textarea' },
    { key: 'askName', label: 'پرسیدن نام کسب‌وکار (ثبت‌نام)', type: 'boolean' },
    { key: 'sendLabel', label: 'دکمهٔ دریافت کد', type: 'text' },
    { key: 'verifyLabel', label: 'دکمهٔ تأیید کد', type: 'text' },
    { key: 'codeLength', label: 'تعداد رقم کد', type: 'number', min: 4, max: 6 },
    { key: 'resendSeconds', label: 'زمان ارسال دوباره (ثانیه)', type: 'number', min: 30, max: 180 },
    { key: 'switchText', label: 'متن پایین فرم', type: 'text' },
    { key: 'switchLabel', label: 'لینک پایین فرم', type: 'text' },
    { key: 'switchHref', label: 'آدرس لینک پایین', type: 'link' },
    { key: 'panelTitle', label: 'عنوان پنل', type: 'text' },
    { key: 'benefits', label: 'مزایا', type: 'list', itemLabel: 'مزیت', maxItems: 5, fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'successTitle', label: 'عنوان پس از ورود', type: 'text' },
    { key: 'successText', label: 'متن پس از ورود', type: 'text' },
  ],
  defaults: {
    title: 'ورود به **نوگپ**',
    subtitle: 'شمارهٔ موبایل خود را بنویسید تا کد ورود را پیامک کنیم.',
    askName: false,
    sendLabel: 'دریافت کد',
    verifyLabel: 'ورود',
    codeLength: 5,
    resendSeconds: 60,
    switchText: 'حساب ندارید؟',
    switchLabel: 'رایگان بسازید',
    switchHref: '/signup',
    panelTitle: 'منتظرتان بودم!',
    benefits: ['چهارده روز رایگان، بدون کارت بانکی', 'نصب در چند دقیقه', 'پشتیبانی فارسی'],
    successTitle: 'خوش آمدید',
    successText: 'در سایت واقعی، حالا به پنل خود می‌روید.',
  },
})
