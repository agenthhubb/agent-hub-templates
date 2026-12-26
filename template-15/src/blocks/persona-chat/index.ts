import { defineBlock } from '@templates/core'
import PersonaChat from './PersonaChat.vue'

export interface PersonaChatProps {
  title: string
  text: string
  items: Array<{ question: string; answer: string; image: string }>
}

export default defineBlock<PersonaChatProps>({
  type: 'persona-chat',
  label: 'گفتگوی شخصیت‌ها',
  description: 'سه شخصیت که نوبتی سؤال می‌پرسند و ربات جواب می‌دهد؛ در موبایل یکی‌یکی می‌آیند.',
  category: 'media',
  component: PersonaChat,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'text' },
    {
      key: 'items', label: 'شخصیت‌ها', type: 'list', itemLabel: 'شخصیت', maxItems: 3,
      fields: [
        { key: 'question', label: 'سؤال', type: 'text' },
        { key: 'answer', label: 'پاسخ ربات', type: 'text' },
        { key: 'image', label: 'تصویر ایستاده', type: 'image', help: 'پس‌زمینهٔ شفاف؛ خالی = شخصیت آماده' },
      ],
    },
  ],
  defaults: {
    title: 'هر کس سؤال خودش را دارد',
    text: 'نوگپ برای همه جوابی آماده دارد',
    items: [
      { question: 'بسته‌ام الان کجاست؟', answer: 'تحویل پیک شده و تا ساعت ۱۷ می‌رسد.', image: '' },
      { question: 'فردا نوبت خالی دارید؟', answer: 'بله، ساعت ۱۰ و ۱۲. کدام را ثبت کنم؟', image: '' },
      { question: 'برای خرید عمده تخفیف هست؟', answer: 'از ده عدد به بالا ۱۲٪؛ پیش‌فاکتور بفرستم؟', image: '' },
    ],
  },
})
