import { defineBlock } from '@templates/core'
import PageHeader from './PageHeader.vue'

export interface PageHeaderProps { badge: string; badgeIcon: string; title: string; text: string; buttonLabel: string; buttonHref: string }

export default defineBlock<PageHeaderProps>({
  type: 'page-header',
  label: 'سربرگ صفحه',
  description: 'عنوان صفحه‌های داخلی روی کاغذ نقطه‌چین.',
  category: 'layout',
  component: PageHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'badgeIcon', label: 'آیکون برچسب', type: 'icon' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'buttonHref', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: { badge: 'صفحه', badgeIcon: 'form', title: 'عنوان **صفحه**', text: 'یک جملهٔ کوتاه دربارهٔ این صفحه.', buttonLabel: '', buttonHref: '/' },
})
