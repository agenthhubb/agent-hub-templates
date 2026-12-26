import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface SiteFooterProps { copyright: string; links: Array<{ label: string; href: string }> }

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پابرگ یک‌خطی',
  description: 'یک خط باریک در پایان صفحه.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [{ key: 'copyright', label: 'متن', type: 'text' }, { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', maxItems: 6, fields: [{ key: 'label', label: 'متن', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] }],
  defaults: { copyright: '© ۱۴۰۵ تاروپود', links: [{ label: 'سایت‌های آماده', href: '/#demos' }, { label: 'خرید', href: '/buy' }, { label: 'شرایط و پشتیبانی', href: '/terms' }] },
})
