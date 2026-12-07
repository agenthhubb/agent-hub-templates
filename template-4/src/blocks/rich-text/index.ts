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

ثبت سفارش در کاج‌تک به معنای پذیرش این شرایط است. قیمت‌ها به‌روز هستند و پس از پرداخت، سفارش شما قطعی می‌شود.

## ارسال و تحویل

- سفارش‌های تهران همان روز با پیک ارسال می‌شوند.
- سفارش سایر شهرها ۱ تا ۳ روز کاری با پست پیشتاز می‌رسد.
- ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است.

## گارانتی

همهٔ کالاها با گارانتی معتبر ارسال می‌شوند. برچسب گارانتی و پلمپ را تا پایان دورهٔ گارانتی نگه دارید.

## بازگشت کالا

تا ۷ روز پس از تحویل، اگر کالا با توضیحات سایت مطابقت نداشته باشد، بدون پرسش مرجوع می‌شود.

> قطعاتی که پلمپ آن‌ها باز شده، پس از تست سلامت در واحد فنی پذیرفته می‌شوند؛ آسیب فیزیکی یا سوختگی ناشی از نصب نادرست مشمول بازگشت نیست.`,
  },
})
