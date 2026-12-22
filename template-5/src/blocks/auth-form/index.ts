import { defineBlock } from '@templates/core'
import AuthForm from './AuthForm.vue'

export interface AuthFormProps {
  title: string
  subtitle: string
  phoneLabel: string
  sendLabel: string
  verifyLabel: string
  /** digits in the SMS code */
  codeLength: number
  /** seconds before "send again" */
  resendSeconds: number
  terms: string
  panelTitle: string
  panelText: string
  benefits: string[]
  image: string
  successTitle: string
  successText: string
  successAction: { label: string; href: string }
}

export default defineBlock<AuthFormProps>({
  type: 'auth-form',
  label: 'ورود / ثبت‌نام',
  description: 'ورود با شمارهٔ موبایل و کد پیامکی، همراه پنل معرفی مزایای عضویت.',
  category: 'commerce',
  component: AuthForm,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'subtitle', label: 'زیرعنوان', type: 'textarea' },
    { key: 'phoneLabel', label: 'برچسب شمارهٔ موبایل', type: 'text' },
    { key: 'sendLabel', label: 'دکمهٔ دریافت کد', type: 'text' },
    { key: 'verifyLabel', label: 'دکمهٔ تایید کد', type: 'text' },
    { key: 'codeLength', label: 'تعداد رقم کد', type: 'number', min: 4, max: 6 },
    { key: 'resendSeconds', label: 'زمان ارسال دوباره (ثانیه)', type: 'number', min: 30, max: 180 },
    { key: 'terms', label: 'متن قوانین', type: 'richtext' },
    { key: 'panelTitle', label: 'عنوان پنل', type: 'richtext' },
    { key: 'panelText', label: 'متن پنل', type: 'textarea' },
    { key: 'benefits', label: 'مزایا', type: 'list', itemLabel: 'مزیت', maxItems: 5, fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'image', label: 'تصویر پنل', type: 'image' },
    { key: 'successTitle', label: 'عنوان پس از ورود', type: 'text' },
    { key: 'successText', label: 'متن پس از ورود', type: 'textarea' },
    { key: 'successAction.label', label: 'دکمهٔ پس از ورود', type: 'text' },
    { key: 'successAction.href', label: 'لینک دکمهٔ پس از ورود', type: 'link' },
  ],
  defaults: {
    title: '**ورود** یا ثبت‌نام',
    subtitle: 'شمارهٔ موبایل خود را وارد کنید؛ کد تایید برایتان پیامک می‌شود.',
    phoneLabel: 'شمارهٔ موبایل',
    sendLabel: 'دریافت کد تایید',
    verifyLabel: 'تایید و ورود',
    codeLength: 5,
    resendSeconds: 60,
    terms: 'ورود شما به معنای پذیرش **قوانین داروخانه نارون** است.',
    panelTitle: 'به **داروخانه نارون** خوش آمدید',
    panelText: 'با عضویت، سفارش‌ها، نسخه‌ها و علاقه‌مندی‌هایتان را همه‌جا همراه داشته باشید.',
    benefits: ['پیگیری آنلاین سفارش‌ها و نسخه‌ها', 'ذخیرهٔ علاقه‌مندی‌ها و مقایسه‌ها', 'تخفیف‌های ویژهٔ اعضا', 'یادآوری تمدید داروهای مصرفی'],
    image: '/media/promo/vitamins.svg',
    successTitle: 'خوش آمدید!',
    successText: 'با موفقیت وارد شدید. حالا می‌توانید خریدتان را ادامه دهید.',
    successAction: { label: 'ادامهٔ خرید', href: '/shop' },
  },
})
