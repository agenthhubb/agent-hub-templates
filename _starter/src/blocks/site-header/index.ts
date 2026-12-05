import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface SiteHeaderProps {
  logo: string
  brand: string
  links: Array<{ label: string; href: string }>
}

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'logo', label: 'لوگو', type: 'image' },
    { key: 'brand', label: 'نام برند', type: 'text' },
    {
      key: 'links',
      label: 'منو',
      type: 'list',
      itemLabel: 'لینک',
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'href', label: 'آدرس', type: 'link' },
      ],
    },
  ],
  defaults: {
    logo: '/favicon.svg',
    brand: 'برند شما',
    links: [
      { label: 'خانه', href: '/' },
      { label: 'درباره ما', href: '#about' },
    ],
  },
})
