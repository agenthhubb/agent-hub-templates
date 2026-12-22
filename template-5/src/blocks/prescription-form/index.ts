import { defineBlock } from '@templates/core'
import PrescriptionForm from './PrescriptionForm.vue'

export interface PrescriptionFormProps {
  title: string
  text: string
  /** one step per line, shown beside the form */
  steps: string
  /** insurers of the select, one per line */
  insurers: string
  submitLabel: string
  successTitle: string
  successText: string
  /** largest photo, in megabytes */
  maxSizeMb: number
}

export default defineBlock<PrescriptionFormProps>({
  type: 'prescription-form',
  label: 'ارسال نسخه',
  description: 'فرم بارگذاری عکس نسخه یا کد نسخهٔ الکترونیک، با بیمه، روش تحویل و کد پیگیری پس از ثبت.',
  category: 'commerce',
  component: PrescriptionForm,
  settings: { anchor: 'prescription', spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات **پررنگ** سبز نمایش داده می‌شوند' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'steps', label: 'مراحل', type: 'textarea', help: 'هر مرحله در یک خط' },
    { key: 'insurers', label: 'بیمه‌ها', type: 'textarea', help: 'هر بیمه در یک خط' },
    { key: 'maxSizeMb', label: 'بیشترین حجم عکس (مگابایت)', type: 'number', min: 1, max: 20 },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successTitle', label: 'عنوان پس از ثبت', type: 'text' },
    { key: 'successText', label: 'متن پس از ثبت', type: 'textarea' },
  ],
  defaults: {
    title: 'ارسال **نسخه آنلاین**',
    text: 'عکس واضح نسخه یا کد رهگیری نسخهٔ الکترونیک را بفرستید. داروساز نسخه را بررسی می‌کند، قیمت نهایی را پیامک می‌کند و پس از تأیید شما دارو ارسال می‌شود.',
    steps: 'عکس نسخه یا کد نسخهٔ الکترونیک را بفرستید\nداروساز نسخه را بررسی و قیمت را پیامک می‌کند\nپس از پرداخت، دارو در بسته‌بندی ایمن ارسال می‌شود',
    insurers: 'بدون بیمه\nتأمین اجتماعی\nبیمهٔ سلامت\nنیروهای مسلح\nبیمهٔ تکمیلی',
    submitLabel: 'ثبت نسخه',
    successTitle: 'نسخهٔ شما ثبت شد',
    successText: 'داروساز تا یک ساعت دیگر نسخه را بررسی می‌کند و قیمت نهایی را برایتان پیامک می‌کند. کد پیگیری را نگه دارید.',
    maxSizeMb: 8,
  },
})
