import { defineBlock } from '@templates/core'
import FaqAccordion from './FaqAccordion.vue'

export interface FaqAccordionProps { title: string; items: Array<{ question: string; answer: string }> }

export default defineBlock<FaqAccordionProps>({
  type: 'faq-accordion',
  label: 'پرسش‌های پرتکرار',
  description: 'هر پاسخ با یک کلیک باز می‌شود.',
  category: 'content',
  component: FaqAccordion,
  settings: { spacing: 'md' },
  fields: [{ key: 'title', label: 'عنوان', type: 'richtext' }, { key: 'items', label: 'پرسش‌ها', type: 'list', itemLabel: 'پرسش', fields: [{ key: 'question', label: 'پرسش', type: 'text' }, { key: 'answer', label: 'پاسخ', type: 'textarea' }] }],
  defaults: {
    title: 'پیش از شروع می‌پرسند',
    items: [
      { question: 'ویزا را تضمین می‌کنید؟', answer: 'نه، و هیچ مشاوری نمی‌تواند. تصمیم با سفارت است. کار ما این است که پرونده کامل، بی‌تناقض و سر موقع برسد.' },
      { question: 'اگر ویزا رد شود چه می‌شود؟', answer: 'نامهٔ رد را با شما بررسی می‌کنیم. اگر ایراد از پرونده باشد، درخواست دوم را بدون دستمزد تازه آماده می‌کنیم.' },
      { question: 'هزینه را یک‌جا باید بدهم؟', answer: 'خیر. دستمزد در چهار قسط و همراه با پیشرفت پرونده پرداخت می‌شود. هزینهٔ سفارت و ترجمه جداست.' },
      { question: 'از شهر دیگری هم می‌شود اقدام کرد؟', answer: 'بله. جلسه‌ها تلفنی و ویدئویی هم برگزار می‌شود و مدارک را با پست بیمه‌شده می‌گیریم. فقط روز سفارت حضور خودتان لازم است.' },
      { question: 'چقدر زودتر باید شروع کنم؟', answer: 'برای تحصیل، ده تا دوازده ماه پیش از شروع ترم. برای کار، زمان به پیدا شدن کارفرما بستگی دارد و معمولاً شش ماه یا بیشتر است.' },
    ],
  },
})
