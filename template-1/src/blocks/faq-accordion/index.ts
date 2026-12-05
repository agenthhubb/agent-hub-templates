import { defineBlock } from '@templates/core'
import FaqAccordion from './FaqAccordion.vue'

export interface FaqAccordionProps {
  title: string
  items: Array<{ question: string; answer: string }>
  support: { title: string; text: string; label: string; href: string }
}

export default defineBlock<FaqAccordionProps>({
  type: 'faq-accordion',
  label: 'سوالات متداول',
  description: 'آکاردئون پرسش و پاسخ با کارت پشتیبانی.',
  category: 'content',
  component: FaqAccordion,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    {
      key: 'items',
      label: 'پرسش‌ها',
      type: 'list',
      itemLabel: 'پرسش',
      fields: [
        { key: 'question', label: 'پرسش', type: 'text' },
        { key: 'answer', label: 'پاسخ', type: 'textarea' },
      ],
    },
    { key: 'support.title', label: 'کارت پشتیبانی — عنوان', type: 'text' },
    { key: 'support.text', label: 'کارت پشتیبانی — متن', type: 'textarea' },
    { key: 'support.label', label: 'کارت پشتیبانی — دکمه', type: 'text' },
    { key: 'support.href', label: 'کارت پشتیبانی — لینک', type: 'link' },
  ],
  defaults: {
    title: '**سوالات** متداول',
    items: [
      { question: 'معاینهٔ بینایی سنجی چقدر طول می‌کشد؟', answer: 'معمولاً بین ۲۰ تا ۳۰ دقیقه. نتیجه و نسخهٔ عینک همان روز به شما تحویل داده می‌شود.' },
      { question: 'آیا برای معاینه نوبت لازم است؟', answer: 'برای اینکه منتظر نمانید، از طریق دکمهٔ رزرو آنلاین نوبت بگیرید؛ مراجعهٔ حضوری بدون نوبت هم پذیرفته می‌شود.' },
      { question: 'ساخت عینک طبی چند روز زمان می‌برد؟', answer: 'برای عدسی‌های موجود در انبار کمتر از ۴۸ ساعت و برای عدسی‌های سفارشی ۵ تا ۷ روز کاری.' },
      { question: 'امکان مرجوع کردن عینک آفتابی وجود دارد؟', answer: 'تا ۷ روز پس از خرید، در صورت سالم بودن کالا و بسته‌بندی، بدون پرسش مرجوع می‌شود و وجه در کمتر از یک روز بازمی‌گردد.' },
      { question: 'لنزهای رنگی آی شاپ اصل هستند؟', answer: 'بله؛ همهٔ لنزها دارای کد اصالت و تاریخ انقضای مشخص هستند و از نمایندگی رسمی تهیه می‌شوند.' },
    ],
    support: {
      title: 'جواب سوالتان را پیدا نکردید؟',
      text: 'کارشناسان ما هر روز از ۹ تا ۲۱ پاسخگوی شما هستند.',
      label: 'تماس با پشتیبانی',
      href: 'tel:06133334444',
    },
  },
})
