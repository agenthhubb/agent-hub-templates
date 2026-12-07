import { defineBlock } from '@templates/core'
import ProductInfo from './ProductInfo.vue'

export interface ProductInfoProps {
  /** shown under every product's own description in the "توضیحات" tab */
  buyingNotes: string[]
  /** criteria buyers score 0–5 in their review */
  criteria: string[]
}

export default defineBlock<ProductInfoProps>({
  type: 'product-info',
  label: 'توضیحات، مشخصات و نظرات',
  description: 'زبانه‌های محصول: توضیحات، جدول مشخصات و نظرات کاربران با پیشنهاد/عدم پیشنهاد، امتیاز معیارها و فرم ثبت نظر.',
  category: 'commerce',
  component: ProductInfo,
  requires: ['product'],
  fields: [
    { key: 'buyingNotes', label: 'نکات خرید', type: 'list', itemLabel: 'نکته', fields: [{ key: '', label: 'متن', type: 'text' }] },
    { key: 'criteria', label: 'معیارهای امتیاز', type: 'list', itemLabel: 'معیار', maxItems: 6, fields: [{ key: '', label: 'عنوان', type: 'text' }] },
  ],
  defaults: {
    buyingNotes: [
      'کالا پلمپ و همراه با فاکتور رسمی ارسال می‌شود.',
      'پیش از باز کردن پلمپ، از سالم بودن بسته‌بندی مطمئن شوید.',
      'تا ۷ روز پس از تحویل می‌توانید کالای استفاده‌نشده را بازگردانید.',
    ],
    criteria: ['جذابیت', 'کیفیت', 'امکانات', 'ارزش خرید'],
  },
})
