import { defineBlock } from '@templates/core'
import NotFound from './NotFound.vue'

export interface NotFoundProps { title: string; text: string; buttonLabel: string; buttonHref: string }

export default defineBlock<NotFoundProps>({
  type: 'not-found',
  label: 'صفحهٔ ۴۰۴',
  description: 'کارت پروازی که مقصدش پیدا نشده است.',
  category: 'layout',
  component: NotFound,
  settings: { spacing: 'lg' },
  fields: [{ key: 'title', label: 'عنوان', type: 'text' }, { key: 'text', label: 'متن', type: 'textarea' }, { key: 'buttonLabel', label: 'متن دکمه', type: 'text' }, { key: 'buttonHref', label: 'لینک دکمه', type: 'link' }],
  defaults: { title: 'این مقصد در فهرست پروازها نیست', text: 'نشانی اشتباه است یا صفحه جابه‌جا شده. از خانه شروع کنید یا در سایت جست‌وجو کنید.', buttonLabel: 'برگشت به خانه', buttonHref: '/' },
})
