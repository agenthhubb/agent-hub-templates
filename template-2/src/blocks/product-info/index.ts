import { defineBlock } from '@templates/core'
import ProductInfo from './ProductInfo.vue'

export interface ProductInfoProps {
  /** shown under every product's own description in the "معرفی" tab */
  buyingNotes: string[]
  questions: Array<{ question: string; answer: string; author: string }>
}

export default defineBlock<ProductInfoProps>({
  type: 'product-info',
  label: 'معرفی، مشخصات، دیدگاه‌ها و پرسش‌ها',
  description: 'زبانه‌های محصول: معرفی، جدول مشخصات، دیدگاه‌ها با فرم ثبت امتیاز و پرسش و پاسخ.',
  category: 'commerce',
  component: ProductInfo,
  requires: ['product'],
  fields: [
    { key: 'buyingNotes', label: 'نکات خرید', type: 'list', itemLabel: 'نکته', fields: [{ key: '', label: 'متن', type: 'text' }] },
    {
      key: 'questions',
      label: 'پرسش‌های پیش‌فرض',
      type: 'list',
      itemLabel: 'پرسش',
      fields: [
        { key: 'question', label: 'پرسش', type: 'text' },
        { key: 'answer', label: 'پاسخ', type: 'textarea' },
        { key: 'author', label: 'پرسشگر', type: 'text' },
      ],
    },
  ],
  defaults: {
    buyingNotes: [
      'کالا پلمپ، رجیستری‌شده و همراه با فاکتور رسمی ارسال می‌شود.',
      'پیش از باز کردن پلمپ، از سالم بودن بسته‌بندی مطمئن شوید.',
      'برای فعال‌سازی گارانتی، کارت گارانتی را تا پایان دورهٔ ضمانت نگه دارید.',
    ],
    questions: [
      { question: 'این محصول گارانتی دارد؟', answer: 'بله؛ گارانتی ۱۸ ماههٔ شرکتی و ضمانت اصالت کالا دارد.', author: 'علی' },
      { question: 'شارژر داخل جعبه هست؟', answer: 'بستگی به مدل دارد؛ در بخش مشخصات «محتویات جعبه» آمده است. در صورت نبود، شارژر اصل را جداگانه پیشنهاد می‌کنیم.', author: 'مهسا' },
    ],
  },
})
