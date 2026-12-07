import { defineBlock } from '@templates/core'
import AboutText from './AboutText.vue'

export interface AboutTextProps {
  title: string
  text: string
  /** lines shown on phones before "read more" */
  mobileLines: number
}

export default defineBlock<AboutTextProps>({
  type: 'about-text',
  label: 'متن درباره ما',
  description: 'عنوان و متن طولانی معرفی فروشگاه (مناسب سئو)؛ در موبایل با «ادامهٔ مطلب».',
  category: 'content',
  component: AboutText,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'متن', type: 'textarea', help: 'پاراگراف‌ها را با یک خط خالی جدا کنید' },
    { key: 'mobileLines', label: 'خطوط نمایشی در موبایل', type: 'number', min: 3, max: 20 },
  ],
  defaults: {
    title: 'درباره ما',
    mobileLines: 6,
    text: `کاج‌تک فروشگاه تخصصی کامپیوتر، گیمینگ و تجهیزات شبکه است. از کارت گرافیک، رم و اس‌اس‌دی تا لپ‌تاپ، کنسول، هدفون و روتر؛ همه را با یک سبد خرید و یک بار پرداخت سفارش دهید.

همهٔ کالاها اصل و از نمایندگی‌های رسمی تهیه می‌شوند و با گارانتی معتبر و فاکتور رسمی ارسال می‌شوند. اگر سیستم کامل می‌خواهید، قطعات را انتخاب کنید و «اسمبل رایگان» را بزنید؛ سیستم شما پیش از ارسال بسته و تست می‌شود.

سفارش‌های تهران با پیک همان روز و سایر شهرها ظرف ۱ تا ۳ روز کاری تحویل داده می‌شوند و سفارش‌های بالای پنج میلیون تومان ارسال رایگان دارند.

تیم خدمات شبکهٔ ما طراحی و اجرای شبکه، راه‌اندازی تلفن VoIP، ارتباط امن VPN و نصب سرور را برای خانه، دفتر و سازمان انجام می‌دهد و پس از اجرا هم پشتیبان شماست.`,
  },
})
