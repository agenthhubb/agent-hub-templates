import { defineBlock } from '@templates/core'
import NotFound from './NotFound.vue'

export interface NotFoundProps { title: string; text: string; buttonLabel: string; buttonHref: string }

export default defineBlock<NotFoundProps>({
  type: 'not-found',
  label: 'صفحهٔ ۴۰۴',
  description: 'نخی که وسط بافت پاره شده است.',
  category: 'layout',
  component: NotFound,
  settings: { spacing: 'none' },
  fields: [{ key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'متن', type: 'textarea' }, { key: 'buttonLabel', label: 'متن دکمه', type: 'text' }, { key: 'buttonHref', label: 'لینک دکمه', type: 'link' }],
  defaults: { title: 'سر این نخ گم شده', text: 'صفحه‌ای با این نشانی نداریم. شاید جابه‌جا شده یا در نوشتن نشانی حرفی افتاده است.', buttonLabel: 'برگشت به خانه', buttonHref: '/' },
})
