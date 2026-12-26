import { defineBlock } from '@templates/core'
import { photo, photos } from '@/content/photos'
import AuthForm from './AuthForm.vue'

export interface AuthFormProps { title: string; text: string; codeLength: number; resendSeconds: number; doneTitle: string; doneText: string; doneLabel: string; doneHref: string; image: string; caption: string }

export default defineBlock<AuthFormProps>({
  type: 'auth-form',
  label: 'ورود و ثبت‌نام',
  description: 'ورود با شمارهٔ موبایل و کد یک‌بارمصرف.',
  category: 'content',
  component: AuthForm,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'codeLength', label: 'تعداد رقم کد', type: 'number', min: 4, max: 6 },
    { key: 'resendSeconds', label: 'فاصلهٔ ارسال دوباره (ثانیه)', type: 'number', min: 30, max: 300 },
    { key: 'doneTitle', label: 'عنوان پس از ورود', type: 'text' },
    { key: 'doneText', label: 'متن پس از ورود', type: 'text' },
    { key: 'doneLabel', label: 'دکمهٔ پس از ورود', type: 'text' },
    { key: 'doneHref', label: 'لینک دکمه', type: 'link' },
    { key: 'image', label: 'عکس کنار فرم', type: 'image' },
    { key: 'caption', label: 'متن روی عکس', type: 'text' },
  ],
  defaults: {
    title: 'ورود یا ثبت‌نام',
    text: 'شمارهٔ موبایل را بنویسید. اگر حساب نداشته باشید، همین‌جا ساخته می‌شود.',
    codeLength: 5,
    resendSeconds: 90,
    doneTitle: 'وارد شدید',
    doneText: 'وضعیت پرونده و جلسه‌ها در حساب شماست.',
    doneLabel: 'رفتن به خانه',
    doneHref: '/',
    image: photo(photos.wing, 1000, 1100),
    caption: 'پرونده کجاست، چه مدرکی مانده و قدم بعدی چه روزی است.',
  },
})
