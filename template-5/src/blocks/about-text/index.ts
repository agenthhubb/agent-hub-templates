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
    title: 'دربارهٔ **داروخانه نارون**',
    mobileLines: 6,
    text: `داروخانه نارون، داروخانه‌ای شبانه‌روزی با مسئولیت فنی داروساز است که از سال ۱۳۸۹ در شیراز فعالیت می‌کند. فروشگاه آنلاین ما همان داروخانه است، با همان داروسازان و همان قفسه‌ها؛ فقط بدون صف و رفت‌وآمد.

همهٔ محصولات از شرکت‌های پخش رسمی و نمایندگی‌های معتبر تهیه می‌شوند و برچسب اصالت و تاریخ انقضای هر کالا پیش از ارسال بررسی می‌شود. هیچ محصولی با کمتر از شش ماه تاریخ انقضا ارسال نمی‌شود.

سفارش‌های شیراز با پیک در کمتر از سه ساعت و سایر شهرها ظرف ۱ تا ۳ روز کاری تحویل داده می‌شوند. داروهای حساس به دما در بسته‌بندی سرد و محصولات شکستنی در بسته‌بندی ضدضربه ارسال می‌شوند.

اگر پیش از خرید سؤالی دارید، از بخش «مشاورهٔ داروساز» یا تلفن داروخانه با ما در تماس باشید؛ پاسخ‌گویی هر روز از ۸ صبح تا ۱۲ شب است.`,
  },
})
