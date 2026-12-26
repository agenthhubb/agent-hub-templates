import { defineBlock } from '@templates/core'
import { countryOptions } from '@/blocks/country-grid'
import CountryGuide from './CountryGuide.vue'

export interface CountryGuideProps { country: string; note: string; phone: string; phoneNote: string }

export default defineBlock<CountryGuideProps>({
  type: 'country-guide',
  label: 'راهنمای کشور',
  description: 'متن راهنما با جدول هزینه و مراحل، کنار فهرست بخش‌ها و میان‌برها. متن از ردیف همان کشور ساخته می‌شود.',
  category: 'content',
  component: CountryGuide,
  settings: { spacing: 'md' },
  fields: [
    { key: 'country', label: 'کشور پیش‌فرض', type: 'select', options: countryOptions },
    { key: 'note', label: 'یادداشت بالای متن', type: 'textarea' },
    { key: 'phone', label: 'تلفن کنار صفحه', type: 'text' },
    { key: 'phoneNote', label: 'توضیح تلفن', type: 'text' },
  ],
  defaults: { country: 'germany', note: 'عددها نمونه و حدودی‌اند. پیش از تصمیم، رقم روز را از مشاور یا سایت سفارت بپرسید.', phone: '۰۲۱-۰۰۰۰ ۰۰۰۰', phoneNote: 'شنبه تا چهارشنبه، ۹ تا ۱۸' },
})
