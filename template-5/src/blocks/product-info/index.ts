import { defineBlock } from '@templates/core'
import ProductInfo from './ProductInfo.vue'

export interface ProductInfoProps {
  /** shown under every product's description in the «توضیحات» tab */
  buyingNotes: string[]
  /** title of the store's answers in «پرسش و پاسخ» */
  answerAuthor: string
}

export default defineBlock<ProductInfoProps>({
  type: 'product-info',
  label: 'زبانه‌های اطلاعات محصول',
  description: 'نوار نعنایی زبانه‌ها: توضیحات، مشخصات اختصاصی، نحوه مصرف، هشدار مصرف، شرایط نگهداری، پرسش و پاسخ، نقد و بررسی و نظرات مشتریان؛ هر کدام در کارت سفید.',
  category: 'commerce',
  component: ProductInfo,
  requires: ['product'],
  settings: { spacing: 'sm', surface: 'tint' },
  fields: [
    { key: 'buyingNotes', label: 'نکات خرید', type: 'list', itemLabel: 'نکته', fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'answerAuthor', label: 'نام پاسخ‌دهنده', type: 'text' },
  ],
  defaults: {
    buyingNotes: [
      'همهٔ محصولات از شرکت‌های پخش رسمی و با برچسب اصالت تهیه می‌شوند.',
      'داروها و محصولات بهداشتی در شرایط استاندارد دما و رطوبت نگهداری و ارسال می‌شوند.',
      'محصول پلمپ و استفاده‌نشده تا ۷ روز پس از تحویل قابل بازگشت است.',
    ],
    answerAuthor: 'داروساز داروخانه',
  },
})
