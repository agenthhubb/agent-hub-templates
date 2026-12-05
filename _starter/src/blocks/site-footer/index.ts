import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface SiteFooterProps {
  copyright: string
}

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پابرگ',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  fields: [{ key: 'copyright', label: 'متن کپی‌رایت', type: 'text' }],
  defaults: { copyright: 'تمامی حقوق محفوظ است.' },
})
