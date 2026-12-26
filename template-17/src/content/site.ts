import type { SiteDocument } from '@templates/core'

/** Demo document: تاروپود, a fictional site theme with sixteen ready-made sites. Blocks run on their own defaults. */
export const site: SiteDocument = {
  meta: {
    name: 'تاروپود',
    title: 'تاروپود | شانزده سایت آماده در یک قالب',
    description: 'قالب فارسی با شانزده سایت آمادهٔ شخصی، شرکتی و فروشگاهی و ۵۴ امکان داخلی.',
    lang: 'fa',
    dir: 'rtl',
    logo: '/favicon.svg',
  },
  theme: { preset: 'saffron' },
  layout: { header: [{ id: 'header', type: 'site-header' }], footer: [{ id: 'footer', type: 'site-footer' }] },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'تاروپود | شانزده سایت آماده در یک قالب',
      blocks: [
        { id: 'home-hero', type: 'hero-waves' },
        { id: 'home-stats', type: 'stat-band' },
        { id: 'home-demos', type: 'demo-gallery', settings: { anchor: 'demos' } },
        { id: 'home-videos', type: 'video-playlist', settings: { anchor: 'videos' } },
        { id: 'home-features', type: 'feature-index', settings: { anchor: 'features' } },
        { id: 'home-faq', type: 'faq-list', settings: { anchor: 'faq' } },
      ],
    },
    { id: 'demo', path: '/demos/:slug', title: 'پیش‌نمایش', blocks: [{ id: 'demo-view', type: 'demo-preview' }] },
    { id: 'buy', path: '/buy', title: 'خرید قالب', blocks: [{ id: 'buy-form', type: 'licence-form' }] },
    { id: 'terms', path: '/terms', title: 'شرایط خرید و پشتیبانی', blocks: [{ id: 'terms-text', type: 'rich-text' }] },
    { id: 'not-found', path: '/404', title: 'صفحه پیدا نشد', blocks: [{ id: 'not-found-thread', type: 'not-found' }] },
  ],
  data: { products: [], categories: [], posts: [], reviews: [], brands: [] },
}
