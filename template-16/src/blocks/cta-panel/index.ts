import { defineBlock } from '@templates/core'
import CtaPanel from './CtaPanel.vue'

export interface CtaPanelProps { title: string; text: string; buttonLabel: string; buttonHref: string; icon: string; plane: boolean }

export default defineBlock<CtaPanelProps>({
  type: 'cta-panel',
  label: 'پنل دعوت',
  description: 'پنل تیره با یک جمله و یک دکمه؛ با هواپیما و خط‌چین در دو سر.',
  category: 'cta',
  component: CtaPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'buttonHref', label: 'لینک دکمه', type: 'link' },
    { key: 'icon', label: 'آیکون دکمه', type: 'icon' },
    { key: 'plane', label: 'نمایش هواپیما', type: 'boolean' },
  ],
  defaults: {
    title: 'نمی‌دانید **کدام مسیر** به شما می‌خورد؟',
    text: 'به هشت سؤال کوتاه جواب بدهید؛ همان‌جا می‌گوییم کدام کشورها به شرایط شما نزدیک‌ترند.',
    buttonLabel: 'شروع ارزیابی رایگان',
    buttonHref: '/assessment',
    icon: 'arrow-left',
    plane: true,
  },
})
