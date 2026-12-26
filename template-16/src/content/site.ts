import type { SiteDocument } from '@templates/core'
import { posts } from './articles'

/** Demo document: گذر, a fictional migration consultancy. Most blocks run on their own defaults. */
export const site: SiteDocument = {
  meta: {
    name: 'گذر',
    title: 'گذر | مشاورهٔ مهاجرت تحصیلی، کاری و سرمایه‌گذاری',
    description: 'انتخاب کشور، ساخت پرونده و پیگیری ویزا با یک مشاور ثابت؛ از جلسهٔ اول تا روز پرواز.',
    lang: 'fa',
    dir: 'rtl',
    logo: '/favicon.svg',
  },
  theme: { preset: 'gold' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }, { id: 'promo', type: 'promo-strip' }],
    footer: [{ id: 'footer', type: 'site-footer' }],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'گذر | مشاورهٔ مهاجرت تحصیلی، کاری و سرمایه‌گذاری',
      blocks: [
        { id: 'home-hero', type: 'hero-video' },
        { id: 'home-services', type: 'service-cards' },
        { id: 'home-countries', type: 'country-grid' },
        { id: 'home-installment', type: 'installment-panel' },
        { id: 'home-cases', type: 'case-cards' },
        { id: 'home-assessment', type: 'cta-panel' },
        { id: 'home-reviews', type: 'review-cards' },
        { id: 'home-social', type: 'social-panel' },
        { id: 'home-app', type: 'app-strip' },
        { id: 'home-articles', type: 'article-cards' },
      ],
    },
    { id: 'countries', path: '/countries', title: 'کشورها', blocks: [{ id: 'countries-list', type: 'country-directory' }, { id: 'countries-cta', type: 'cta-panel' }] },
    {
      id: 'country',
      path: '/countries/:slug/:path?',
      title: 'راهنمای کشور',
      blocks: [
        { id: 'country-head', type: 'country-hero' },
        { id: 'country-text', type: 'country-guide' },
        { id: 'country-cases', type: 'case-cards' },
        { id: 'country-cta', type: 'cta-panel' },
      ],
    },
    { id: 'offers', path: '/offers', title: 'فرصت‌ها', blocks: [{ id: 'offers-list', type: 'offer-list' }, { id: 'offers-installment', type: 'installment-panel' }] },
    {
      id: 'cases',
      path: '/cases',
      title: 'پرونده‌های موفق',
      blocks: [
        { id: 'cases-hero', type: 'cases-hero' },
        { id: 'cases-list', type: 'case-cards', props: { title: '', limit: 6, stepLabel: 'پرونده‌های بیشتر', moreLabel: '' } },
        { id: 'cases-reasons', type: 'reason-panel' },
        { id: 'cases-reviews', type: 'review-cards' },
        { id: 'cases-faq', type: 'faq-accordion' },
        { id: 'cases-cta', type: 'cta-panel', props: { title: 'پروندهٔ شما **از کجا شروع می‌شود؟**', text: 'یک جلسهٔ نیم‌ساعته کافی است تا بدانید چه چیزی آماده است و چه چیزی کم.', buttonLabel: 'رزرو وقت مشاوره', buttonHref: '/reservation', icon: 'calendar' } },
      ],
    },
    { id: 'mag', path: '/mag', title: 'مجله', blocks: [{ id: 'mag-list', type: 'article-cards', props: { title: 'مجلهٔ گذر', pageTitle: true, limit: 6, excerpt: true, filters: true, stepLabel: 'مقاله‌های بیشتر', moreLabel: '' } }] },
    { id: 'article', path: '/mag/:slug', title: 'مقاله', blocks: [{ id: 'article-view', type: 'article-view' }, { id: 'article-cta', type: 'cta-panel' }] },
    {
      id: 'about',
      path: '/about',
      title: 'دربارهٔ ما',
      blocks: [
        { id: 'about-story', type: 'about-story' },
        { id: 'about-values', type: 'value-cards' },
        { id: 'about-reasons', type: 'reason-panel' },
        { id: 'about-milestones', type: 'milestone-curve' },
        { id: 'about-offices', type: 'office-tabs' },
        { id: 'about-licences', type: 'licence-wall', settings: { anchor: 'licences' } },
      ],
    },
    { id: 'contact', path: '/contact', title: 'تماس با ما', blocks: [{ id: 'contact-form', type: 'contact-form' }, { id: 'contact-offices', type: 'office-tabs' }] },
    { id: 'reservation', path: '/reservation', title: 'رزرو وقت مشاوره', blocks: [{ id: 'reservation-form', type: 'booking-form' }, { id: 'reservation-faq', type: 'faq-accordion' }] },
    { id: 'assessment', path: '/assessment', title: 'ارزیابی اولیه', blocks: [{ id: 'assessment-form', type: 'assessment-form' }] },
    { id: 'login', path: '/login', title: 'ورود', blocks: [{ id: 'login-form', type: 'auth-form' }] },
    { id: 'terms', path: '/terms', title: 'قوانین و حریم خصوصی', blocks: [{ id: 'terms-head', type: 'page-intro' }, { id: 'terms-text', type: 'rich-text' }] },
    { id: 'not-found', path: '/404', title: 'صفحه پیدا نشد', blocks: [{ id: 'not-found-pass', type: 'not-found' }] },
  ],
  data: { products: [], categories: [], posts, reviews: [], brands: [] },
}
