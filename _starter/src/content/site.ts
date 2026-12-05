import type { SiteDocument } from '@templates/core'

/** Demo document: what a fresh site built from this template looks like. */
export const site: SiteDocument = {
  meta: { name: 'برند شما', title: 'برند شما', lang: 'fa', dir: 'rtl', logo: '/favicon.svg' },
  theme: { preset: 'default' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }],
    footer: [{ id: 'footer', type: 'site-footer' }],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'برند شما',
      blocks: [
        { id: 'hero', type: 'hero-basic' },
        { id: 'about', type: 'rich-text', settings: { anchor: 'about' } },
      ],
    },
  ],
  data: { products: [], categories: [], posts: [], reviews: [], brands: [] },
}
