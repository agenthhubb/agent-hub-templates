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
    text: 'همه‌کالا فروشگاه اینترنتی همهٔ نیازهای روزمرهٔ شماست. از موبایل، لپ‌تاپ، کامپیوتر و دوربین تا پوشاک، اکسسوری، لوازم آشپزخانه و آرایشی؛ همه را با یک سبد خرید و یک بار پرداخت سفارش دهید.\n\nهمهٔ کالاها اصل و از نمایندگی‌های رسمی تهیه می‌شوند. کالاهای دیجیتال با گارانتی شرکتی و فاکتور رسمی ارسال می‌شوند و هر کالایی که با توضیحات سایت مطابقت نداشته باشد، تا هفت روز بدون پرسش بازگردانده می‌شود.\n\nسفارش‌های تهران با پیک اکسپرس همان روز و سایر شهرها ظرف ۱ تا ۳ روز کاری تحویل داده می‌شوند. می‌توانید آنلاین یا در محل پرداخت کنید و سفارش‌های بالای پنج میلیون تومان ارسال رایگان دارند.\n\nتیم پشتیبانی ما ۷ روز هفته و ۲۴ ساعته پاسخگوی شماست؛ پیش از خرید برای انتخاب درست راهنمایی‌تان می‌کنیم و پس از خرید در پیگیری سفارش، گارانتی و بازگشت کالا کنارتان هستیم.',
  },
})
