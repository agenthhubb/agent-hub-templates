import { defineBlock } from '@templates/core'
import FaqAccordion from './FaqAccordion.vue'

export interface FaqAccordionProps { badge: string; title: string; pageTitle: boolean; items: Array<{ group: string; question: string; answer: string }> }

const start = 'شروع کار'
const pay = 'پرداخت'
const bot = 'ربات و همیار'

export default defineBlock<FaqAccordionProps>({
  type: 'faq-accordion',
  label: 'پرسش‌های پرتکرار',
  description: 'پرسش‌های دسته‌بندی‌شده؛ هر پاسخ با یک کلیک باز می‌شود.',
  category: 'content',
  component: FaqAccordion,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'pageTitle', label: 'عنوان اصلی صفحه است', type: 'boolean', help: 'برای صفحه‌ای که سربرگ جدا ندارد' },
    { key: 'items', label: 'پرسش‌ها', type: 'list', itemLabel: 'پرسش', fields: [{ key: 'group', label: 'دسته', type: 'text' }, { key: 'question', label: 'پرسش', type: 'text' }, { key: 'answer', label: 'پاسخ', type: 'textarea' }] },
  ],
  defaults: {
    badge: 'پرسش‌ها',
    pageTitle: false,
    title: 'پیش از شروع، **شاید بپرسید**',
    items: [
      { group: start, question: 'نصب نوگپ چقدر زمان می‌برد؟', answer: 'چند دقیقه. یک تکه کد کوتاه را پیش از پایان صفحه می‌گذارید یا افزونهٔ فروشگاه‌ساز خود را نصب می‌کنید.' },
      { group: start, question: 'سایت من کند نمی‌شود؟', answer: 'نه. ابزارک پس از خود صفحه بار می‌شود و نمایش محتوای سایت را عقب نمی‌اندازد.' },
      { group: start, question: 'می‌توانم گفتگوهای قبلی را منتقل کنم؟', answer: 'بله. فایل خروجی ابزار قبلی را بفرستید تا همکاران ما آن را وارد حساب شما کنند.' },
      { group: bot, question: 'ربات از کجا جواب می‌آورد؟', answer: 'فقط از منبع‌هایی که خودتان داده‌اید: صفحه‌های سایت، فایل‌ها و پایگاه دانش. اگر جواب را نداند گفتگو را به اپراتور می‌سپارد.' },
      { group: bot, question: 'همیار بدون تأیید من پیام می‌فرستد؟', answer: 'خیر. همیار فقط پیش‌نویس می‌دهد؛ ارسال با اپراتور است.' },
      { group: pay, question: 'برای دورهٔ رایگان کارت لازم است؟', answer: 'نه. چهارده روز همهٔ امکانات باز است و پس از آن خودتان تصمیم می‌گیرید.' },
      { group: pay, question: 'می‌شود وسط دوره طرح را عوض کرد؟', answer: 'بله. مبلغ باقی‌مانده از طرح قبلی، از هزینهٔ طرح تازه کم می‌شود.' },
    ],
  },
})
