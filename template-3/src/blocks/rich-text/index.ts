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
    body: '## ثبت سفارش\n\nثبت سفارش در همه‌کالا به معنای پذیرش این شرایط است. قیمت‌ها به‌روز هستند و پس از پرداخت، سفارش شما قطعی می‌شود.\n\n## ارسال و تحویل\n\n- سفارش‌های تهران همان روز با پیک اکسپرس ارسال می‌شوند.\n- سفارش سایر شهرها ۱ تا ۳ روز کاری با پست پیشتاز می‌رسد.\n- ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است.\n\n## بازگشت کالا\n\nتا ۷ روز پس از تحویل، اگر کالا با توضیحات سایت مطابقت نداشته باشد، بدون پرسش مرجوع می‌شود.\n\n> کالاهای بهداشتی و آرایشی پس از باز شدن پلمپ، به دلایل بهداشتی بازگردانده نمی‌شوند؛ مگر آنکه ایراد کیفی داشته باشند.',
  },
})
