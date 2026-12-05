import { defineBlock } from '@templates/core'
import BookingForm from './BookingForm.vue'

export interface BookingFormProps {
  title: string
  text: string
  examTypes: Array<{ id: string; title: string; text: string; price: string }>
  /** how many days ahead can be booked */
  days: number
  /** JS weekday numbers the store is closed (0 = Sunday … 5 = Friday) */
  closedWeekdays: number[]
  slots: string[]
  submitLabel: string
  successTitle: string
  successText: string
}

export default defineBlock<BookingFormProps>({
  type: 'booking-form',
  label: 'رزرو نوبت',
  description: 'انتخاب نوع خدمت، روز و ساعت (تقویم شمسی) و ثبت نوبت با نام و موبایل.',
  category: 'cta',
  component: BookingForm,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    {
      key: 'examTypes',
      label: 'خدمات',
      type: 'list',
      itemLabel: 'خدمت',
      maxItems: 4,
      fields: [
        { key: 'id', label: 'شناسه', type: 'text' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'text' },
        { key: 'price', label: 'هزینه', type: 'text' },
      ],
    },
    { key: 'days', label: 'تعداد روزهای قابل رزرو', type: 'number', min: 3, max: 30 },
    {
      key: 'closedWeekdays',
      label: 'روزهای تعطیل',
      type: 'list',
      itemLabel: 'روز',
      maxItems: 6,
      fields: [
        {
          key: '',
          label: 'روز',
          type: 'select',
          options: [
            { label: 'شنبه', value: '6' },
            { label: 'یکشنبه', value: '0' },
            { label: 'دوشنبه', value: '1' },
            { label: 'سه‌شنبه', value: '2' },
            { label: 'چهارشنبه', value: '3' },
            { label: 'پنجشنبه', value: '4' },
            { label: 'جمعه', value: '5' },
          ],
        },
      ],
    },
    { key: 'slots', label: 'ساعت‌ها', type: 'list', itemLabel: 'ساعت', fields: [{ key: '', label: 'ساعت', type: 'text' }] },
    { key: 'submitLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successTitle', label: 'عنوان پس از رزرو', type: 'text' },
    { key: 'successText', label: 'متن پس از رزرو', type: 'textarea' },
  ],
  defaults: {
    title: '**رزرو** نوبت آنلاین',
    text: 'روز و ساعت مناسب را انتخاب کنید؛ پیامک تایید نوبت برایتان ارسال می‌شود.',
    examTypes: [
      { id: 'exam', title: 'بینایی سنجی کامل', text: 'تعیین نمره، فشار چشم و مشاوره', price: '۲۵۰ هزار تومان' },
      { id: 'lens', title: 'تجویز و آموزش لنز', text: 'انتخاب لنز مناسب و آموزش استفاده', price: '۳۰۰ هزار تومان' },
      { id: 'child', title: 'معاینهٔ کودکان', text: 'ویژهٔ کودکان ۳ تا ۱۲ سال', price: '۲۰۰ هزار تومان' },
    ],
    days: 10,
    closedWeekdays: [5],
    slots: ['10:00', '11:00', '12:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    submitLabel: 'ثبت نوبت',
    successTitle: 'نوبت شما ثبت شد',
    successText: 'لطفاً ۱۰ دقیقه زودتر در فروشگاه حاضر باشید. در صورت تغییر برنامه، از طریق پیامک نوبت را لغو کنید.',
  },
})
