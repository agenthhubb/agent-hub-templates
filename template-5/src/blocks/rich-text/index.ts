import { defineBlock } from '@templates/core'
import RichTextBlock from './RichTextBlock.vue'

export interface RichTextBlockProps {
  title: string
  /** blank line between paragraphs; `## ` headings, `- ` lists, `> ` quotes, `**bold**` */
  body: string
  width: 'narrow' | 'wide'
}

export default defineBlock<RichTextBlockProps>({
  type: 'rich-text',
  label: 'متن',
  description: 'متن بلند با تیتر، فهرست و نقل‌قول؛ برای قوانین، حریم خصوصی و صفحه‌های توضیحی.',
  category: 'content',
  component: RichTextBlock,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'body', label: 'متن', type: 'textarea', help: 'خط خالی بین بندها؛ ## تیتر، - فهرست، > نقل‌قول، **پررنگ**' },
    { key: 'width', label: 'عرض', type: 'select', options: [{ label: 'باریک (خواناتر)', value: 'narrow' }, { label: 'تمام‌عرض', value: 'wide' }] },
  ],
  defaults: {
    title: 'قوانین و **شرایط خرید**',
    width: 'narrow',
    body: `## ثبت سفارش

ثبت سفارش در داروخانه نارون به معنای پذیرش این شرایط است. قیمت‌ها به‌روز هستند و پس از پرداخت، سفارش شما قطعی می‌شود. داروهای نسخه‌ای فقط پس از تأیید نسخه توسط داروساز ارسال می‌شوند.

## ارسال و تحویل

- سفارش‌های شیراز با پیک در کمتر از سه ساعت ارسال می‌شوند.
- سفارش سایر شهرها ۱ تا ۳ روز کاری با پست پیشتاز می‌رسد.
- ارسال سفارش‌های بالای ۱ میلیون تومان رایگان است.

## تاریخ انقضا و اصالت

همهٔ محصولات اصل و دارای کد رهگیری سازمان غذا و دارو هستند. تاریخ انقضای هر محصول روی صفحهٔ آن درج شده و هیچ کالایی با کمتر از شش ماه تاریخ انقضا ارسال نمی‌شود.

## بازگشت کالا

تا ۷ روز پس از تحویل، اگر کالا با توضیحات سایت مطابقت نداشته باشد یا آسیب دیده باشد، مرجوع می‌شود و مبلغ آن بازگردانده می‌شود.

> به دلیل حفظ سلامت مشتریان، داروها، محصولات بهداشتی و آرایشیِ باز شده و کالاهای نگهداری‌شده در یخچال پس از تحویل مرجوع نمی‌شوند؛ مگر آنکه ایراد از سوی داروخانه باشد.`,
  },
})
