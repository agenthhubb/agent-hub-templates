import { defineBlock } from '@templates/core'
import { photo, photos } from '@/content/photos'
import BookingForm from './BookingForm.vue'

export interface BookingFormProps {
  title: string
  text: string
  kinds: Array<{ icon: string; title: string; text: string; price: string }>
  hours: string
  days: number
  buttonLabel: string
  doneTitle: string
  doneText: string
  image: string
  sideTitle: string
  sidePoints: Array<{ text: string }>
}

export default defineBlock<BookingFormProps>({
  type: 'booking-form',
  label: 'رزرو وقت مشاوره',
  description: 'انتخاب نوع جلسه، روز و ساعت و سپس مشخصات تماس. جمعه‌ها خودکار حذف می‌شوند.',
  category: 'content',
  component: BookingForm,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'kinds', label: 'نوع جلسه', type: 'list', itemLabel: 'نوع', maxItems: 4, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'توضیح', type: 'text' }, { key: 'price', label: 'هزینه', type: 'text' }] },
    { key: 'hours', label: 'ساعت‌ها', type: 'text', help: 'با ویرگول جدا کنید' },
    { key: 'days', label: 'چند روز جلوتر', type: 'number', min: 3, max: 14 },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'doneTitle', label: 'عنوان پس از ثبت', type: 'text' },
    { key: 'doneText', label: 'متن پس از ثبت', type: 'textarea' },
    { key: 'image', label: 'عکس کنار فرم', type: 'image' },
    { key: 'sideTitle', label: 'عنوان کنار فرم', type: 'text' },
    { key: 'sidePoints', label: 'نکته‌های کنار فرم', type: 'list', itemLabel: 'نکته', fields: [{ key: 'text', label: 'متن', type: 'text' }] },
  ],
  defaults: {
    title: 'رزرو وقت مشاوره',
    text: 'روز و ساعت را انتخاب کنید. جلسه تا ۲۴ ساعت مانده به زمانش رایگان جابه‌جا می‌شود.',
    kinds: [
      { icon: 'phone', title: 'تلفنی', text: '۳۰ دقیقه', price: '۳۵۰ هزار تومان' },
      { icon: 'video', title: 'ویدئویی', text: '۴۵ دقیقه', price: '۴۸۰ هزار تومان' },
      { icon: 'building', title: 'حضوری، تهران', text: '۶۰ دقیقه', price: '۶۵۰ هزار تومان' },
    ],
    hours: '۹:۳۰، ۱۱:۰۰، ۱۳:۳۰، ۱۵:۰۰، ۱۶:۳۰، ۱۸:۰۰',
    days: 7,
    buttonLabel: 'ثبت وقت',
    doneTitle: 'وقت شما ثبت شد',
    doneText: 'لینک پرداخت و جزئیات جلسه پیامک می‌شود. تا یک ساعت وقت برای شما نگه داشته می‌شود.',
    image: photo(photos.officeLounge, 900, 560),
    sideTitle: 'برای جلسه چه بیاورم؟',
    sidePoints: [{ text: 'آخرین مدرک تحصیلی و ریزنمرات' }, { text: 'سابقهٔ بیمه یا قراردادهای کار' }, { text: 'نامهٔ رد ویزا، اگر داشته‌اید' }, { text: 'بودجهٔ تقریبی سال اول' }],
  },
})
