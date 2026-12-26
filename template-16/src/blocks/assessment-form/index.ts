import { defineBlock } from '@templates/core'
import AssessmentForm from './AssessmentForm.vue'

export interface AssessmentFormProps { title: string; text: string; sheetTitle: string; resultTitle: string; resultText: string; ctaLabel: string; ctaHref: string }

export default defineBlock<AssessmentFormProps>({
  type: 'assessment-form',
  label: 'فرم ارزیابی',
  description: 'هشت پرسش پشت سر هم کنار برگه‌ای که با پاسخ‌ها پر می‌شود؛ در پایان سه کشور نزدیک با دلیل. پرسش‌ها و قاعده‌ها در questions.ts هستند.',
  category: 'content',
  component: AssessmentForm,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'sheetTitle', label: 'عنوان برگه', type: 'text' },
    { key: 'resultTitle', label: 'عنوان نتیجه', type: 'text' },
    { key: 'resultText', label: 'توضیح نتیجه', type: 'textarea' },
    { key: 'ctaLabel', label: 'دکمهٔ نتیجه', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    title: 'ارزیابی اولیه',
    text: 'هشت سؤال، حدود دو دقیقه. شماره نمی‌خواهیم و نتیجه را همین‌جا می‌بینید.',
    sheetTitle: 'برگهٔ ارزیابی',
    resultTitle: 'این سه کشور به شرایط شما نزدیک‌ترند',
    resultText: 'این فهرست با عددهای میانگین ساخته شده و جای بررسی مدارک را نمی‌گیرد. اگر چیزی تغییر کرد، روی برگه بزنید و همان جواب را عوض کنید.',
    ctaLabel: 'رزرو مشاوره با همین برگه',
    ctaHref: '/reservation',
  },
})
