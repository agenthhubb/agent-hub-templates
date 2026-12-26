import { defineBlock } from '@templates/core'
import ContactForm from './ContactForm.vue'

export interface ContactFormProps { notice: string; title: string; text: string; ways: Array<{ icon: string; title: string; text: string; href: string }>; topics: Array<{ label: string }>; buttonLabel: string; successTitle: string; successText: string }

export default defineBlock<ContactFormProps>({
  type: 'contact-form',
  label: 'فرم تماس',
  description: 'راه‌های تماس کنار فرم پیام، با یک نوار یادداشت در بالا.',
  category: 'content',
  component: ContactForm,
  settings: { spacing: 'md' },
  fields: [
    { key: 'notice', label: 'یادداشت بالا', type: 'text', help: 'خالی = ندارد' },
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'ways', label: 'راه‌های تماس', type: 'list', itemLabel: 'راه', fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'توضیح', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'topics', label: 'موضوع‌ها', type: 'list', itemLabel: 'موضوع', fields: [{ key: 'label', label: 'عنوان', type: 'text' }] },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'successTitle', label: 'عنوان پس از ارسال', type: 'text' },
    { key: 'successText', label: 'متن پس از ارسال', type: 'textarea' },
  ],
  defaults: {
    notice: 'برای مشاورهٔ پرونده، از صفحهٔ رزرو وقت بگیرید؛ در این فرم به پرسش‌های عمومی جواب می‌دهیم.',
    title: 'تماس با ما',
    text: 'پیام‌ها را روزهای کاری می‌خوانیم و معمولاً تا فردا جواب می‌دهیم.',
    ways: [
      { icon: 'phone', title: '۰۲۱-۰۰۰۰ ۰۰۰۰', text: 'شنبه تا چهارشنبه، ۹ تا ۱۸', href: 'tel:02100000000' },
      { icon: 'mail', title: 'hello@gozar.example', text: 'برای فرستادن مدارک و قرارداد', href: 'mailto:hello@gozar.example' },
      { icon: 'pin', title: 'تهران، خیابان نمونه، پلاک ۱۶', text: 'پیش از آمدن وقت بگیرید', href: '' },
    ],
    topics: [{ label: 'سؤال پیش از شروع' }, { label: 'پروندهٔ در جریان' }, { label: 'پرداخت و قسط' }, { label: 'پیشنهاد یا گلایه' }],
    buttonLabel: 'ارسال پیام',
    successTitle: 'پیام شما رسید',
    successText: 'تا یک روز کاری دیگر با شما تماس می‌گیریم.',
  },
})
