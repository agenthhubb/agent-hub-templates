import { defineBlock } from '@templates/core'
import LicenceForm from './LicenceForm.vue'

export interface LicencePlan { title: string; text: string; price: number; oldPrice: number }
export interface LicenceFormProps { title: string; text: string; plans: LicencePlan[]; includes: Array<{ text: string }>; siteLabel: string; buttonLabel: string; note: string; successTitle: string; successText: string }

export default defineBlock<LicenceFormProps>({
  type: 'licence-form',
  label: 'خرید مجوز',
  description: 'انتخاب مجوز، سایت شروع و مشخصات خریدار، با جمع پرداخت.',
  category: 'commerce',
  component: LicenceForm,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'plans', label: 'مجوزها', type: 'list', itemLabel: 'مجوز', maxItems: 4, fields: [{ key: 'title', label: 'نام', type: 'text' }, { key: 'text', label: 'توضیح', type: 'text' }, { key: 'price', label: 'قیمت (تومان)', type: 'number' }, { key: 'oldPrice', label: 'قیمت پیش از تخفیف', type: 'number', help: 'صفر = ندارد' }] },
    { key: 'includes', label: 'همراه خرید', type: 'list', itemLabel: 'مورد', fields: [{ key: 'text', label: 'متن', type: 'text' }] },
    { key: 'siteLabel', label: 'برچسب انتخاب سایت', type: 'text' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'note', label: 'یادداشت زیر دکمه', type: 'text' },
    { key: 'successTitle', label: 'عنوان پس از ثبت', type: 'text' },
    { key: 'successText', label: 'متن پس از ثبت', type: 'textarea' },
  ],
  defaults: {
    title: 'خرید قالب تاروپود',
    text: 'مجوز را بر اساس تعداد دامنه انتخاب کنید. هر سه مجوز، همهٔ امکانات و هر شانزده سایت را دارند.',
    plans: [
      { title: 'یک دامنه', text: 'برای سایت خودتان', price: 1290000, oldPrice: 1690000 },
      { title: 'سه دامنه', text: 'سایت اصلی و دو سایت دیگر', price: 2890000, oldPrice: 0 },
      { title: 'ده دامنه', text: 'برای کسانی که سایت می‌سازند', price: 6900000, oldPrice: 0 },
    ],
    includes: [{ text: 'هر شانزده سایت آماده' }, { text: 'به‌روزرسانی بدون تاریخ پایان' }, { text: 'شش ماه پشتیبانی با تیکت' }, { text: 'هفت روز ضمانت بازگشت پول' }],
    siteLabel: 'با کدام سایت شروع می‌کنید؟',
    buttonLabel: 'ادامه و پرداخت',
    note: 'لینک دانلود و کلید مجوز پس از پرداخت پیامک می‌شود.',
    successTitle: 'سفارش شما ثبت شد',
    successText: 'در سایت واقعی، از اینجا به درگاه پرداخت می‌روید.',
  },
})
