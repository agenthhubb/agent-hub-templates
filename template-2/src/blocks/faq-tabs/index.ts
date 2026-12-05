import { defineBlock } from '@templates/core'
import FaqTabs from './FaqTabs.vue'

export interface FaqGroup {
  id: string
  label: string
  icon: 'bag' | 'van' | 'phone' | 'card' | 'shield-check' | 'box'
}

export interface FaqTabsProps {
  title: string
  text: string
  groups: FaqGroup[]
  allLabel: string
  /** group id selected first; empty = all */
  initialGroup: string
  items: Array<{ question: string; answer: string; group: string }>
}

export default defineBlock<FaqTabsProps>({
  type: 'faq-tabs',
  label: 'سوالات متداول',
  description: 'کاشی‌های موضوع (خرید، ارسال، ارتباط، همه) و آکاردئون پرسش و پاسخ.',
  category: 'content',
  component: FaqTabs,
  settings: { surface: 'tint' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'متن', type: 'textarea' },
    {
      key: 'groups',
      label: 'موضوع‌ها',
      type: 'list',
      itemLabel: 'موضوع',
      maxItems: 5,
      fields: [
        { key: 'id', label: 'شناسه', type: 'text' },
        { key: 'label', label: 'عنوان', type: 'text' },
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'کیف خرید', value: 'bag' },
            { label: 'ون ارسال', value: 'van' },
            { label: 'تلفن', value: 'phone' },
            { label: 'کارت', value: 'card' },
            { label: 'ضمانت', value: 'shield-check' },
            { label: 'جعبه', value: 'box' },
          ],
        },
      ],
    },
    { key: 'allLabel', label: 'عنوان «همه»', type: 'text' },
    { key: 'initialGroup', label: 'موضوع انتخاب‌شده در ابتدا', type: 'text' },
    {
      key: 'items',
      label: 'پرسش‌ها',
      type: 'list',
      itemLabel: 'پرسش',
      fields: [
        { key: 'question', label: 'پرسش', type: 'text' },
        { key: 'answer', label: 'پاسخ', type: 'textarea' },
        { key: 'group', label: 'شناسهٔ موضوع', type: 'text' },
      ],
    },
  ],
  defaults: {
    title: 'سوالات متداول',
    text: 'پاسخ پرسش‌های پرتکرار دربارهٔ خرید، ارسال و پشتیبانی را اینجا ببینید؛ اگر جوابتان را پیدا نکردید با ما تماس بگیرید.',
    allLabel: 'همه',
    initialGroup: 'shipping',
    groups: [
      { id: 'buy', label: 'خرید', icon: 'bag' },
      { id: 'shipping', label: 'ارسال', icon: 'van' },
      { id: 'contact', label: 'ارتباط', icon: 'phone' },
    ],
    items: [
      { group: 'buy', question: 'آیا گوشی‌ها رجیستری شده هستند؟', answer: 'بله؛ همهٔ گوشی‌ها پیش از ارسال در سامانهٔ همتا رجیستر می‌شوند و کد فعال‌سازی همراه فاکتور برایتان ارسال می‌شود.' },
      { group: 'buy', question: 'امکان خرید اقساطی وجود دارد؟', answer: 'برای سبدهای بالای ۱۰ میلیون تومان می‌توانید هنگام پرداخت، گزینهٔ اقساط را انتخاب کنید و در ۴ تا ۱۲ قسط بپردازید.' },
      { group: 'buy', question: 'گارانتی محصولات چقدر است؟', answer: 'گوشی‌ها ۱۸ ماه گارانتی شرکتی و لوازم جانبی ۶ ماه ضمانت تعویض دارند.' },
      { group: 'shipping', question: 'سفارش من چند روزه می‌رسد؟', answer: 'سفارش‌های تهران همان روز با پیک و سایر شهرها ۲ تا ۴ روز کاری با پست پیشتاز تحویل می‌شوند.' },
      { group: 'shipping', question: 'هزینهٔ ارسال چقدر است؟', answer: 'ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است؛ برای بقیه هزینه هنگام ثبت سفارش نمایش داده می‌شود.' },
      { group: 'shipping', question: 'می‌توانم سفارش را حضوری تحویل بگیرم؟', answer: 'بله؛ گزینهٔ «تحویل حضوری» را انتخاب کنید و پس از پیامک آماده‌بودن سفارش به فروشگاه مراجعه کنید.' },
      { group: 'shipping', question: 'اگر کالا آسیب‌دیده برسد چه کنم؟', answer: 'تا ۲۴ ساعت پس از تحویل، با پشتیبانی تماس بگیرید؛ کالا بدون هزینه تعویض می‌شود.' },
      { group: 'contact', question: 'ساعت پاسخگویی پشتیبانی چیست؟', answer: 'شنبه تا پنجشنبه از ۹ تا ۲۱ و جمعه‌ها از ۱۰ تا ۱۸ پاسخگوی شما هستیم.' },
      { group: 'contact', question: 'چطور پیگیری سفارش کنم؟', answer: 'کد رهگیری پس از ارسال پیامک می‌شود؛ همچنین می‌توانید با شمارهٔ پشتیبانی تماس بگیرید.' },
    ],
  },
})
