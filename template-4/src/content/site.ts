import type { SiteDocument } from '@templates/core'
import { catalog } from './catalog'

/** Demo document: what a fresh site built from this template looks like. */
export const site: SiteDocument = {
  meta: {
    name: 'کاج‌تک',
    title: 'کاج‌تک | فروشگاه تخصصی کامپیوتر، گیمینگ و تجهیزات شبکه',
    description: 'خرید قطعات کامپیوتر، لپ‌تاپ، کنسول و لوازم گیمینگ، هدفون و تجهیزات شبکه اصل با گارانتی معتبر؛ مشاوره رایگان پیش از خرید و خدمات تخصصی شبکه.',
    lang: 'fa',
    dir: 'rtl',
    favicon: '/favicon.svg',
  },
  theme: { preset: 'forest' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }],
    footer: [
      { id: 'footer-services', type: 'services-strip', settings: { spacing: 'md' } },
      { id: 'footer', type: 'site-footer' },
    ],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'کاج‌تک | فروشگاه تخصصی کامپیوتر، گیمینگ و تجهیزات شبکه',
      blocks: [
        { id: 'hero', type: 'hero-split', settings: { spacing: 'sm' } },
        { id: 'categories', type: 'category-strip' },
        { id: 'discounts', type: 'deal-panel', settings: { anchor: 'discounts' } },
        { id: 'promos', type: 'promo-banners' },
        { id: 'newest', type: 'product-panel' },
        { id: 'network', type: 'category-showcase' },
        {
          id: 'audio-promos',
          type: 'promo-banners',
          props: {
            layout: 'duo',
            items: [
              { title: 'هدفون و هندزفری', text: 'جدیدترین لوازم جانبی با بهترین قیمت', image: '/media/promo/headphones.svg', href: '/shop/audio', background: '#80b0a2', button: '#033d2b' },
              { title: 'صدایی فراتر از انتظار', text: 'اسپیکر و تجهیزات صوتی با کیفیت بالا', image: '/media/promo/speaker.svg', href: '/shop/speaker', background: '#7fa3b1', button: '#213d7f' },
            ],
          },
        },
        {
          id: 'hardware',
          type: 'product-panel',
          props: {
            title: 'مـحـصـولات\nکامپیوتر و سخت افزار',
            viewMore: { label: 'مشاهده همه', href: '/shop/components' },
            collection: { source: 'ids', value: 'p4,p28,p9,p25,p26,p16,p5,p29', limit: 8 },
            tone: 'none',
            tabs: [],
          },
        },
        { id: 'brands', type: 'brand-strip' },
        {
          id: 'stock',
          type: 'product-panel',
          props: {
            title: 'محصولات\nاسـتـوک',
            viewMore: { label: 'مشاهده همه', href: '/shop?tag=stock' },
            collection: { source: 'tag', value: 'stock', limit: 8 },
            tone: 'dark',
            tabs: [],
          },
        },
        { id: 'services', type: 'services-section' },
        { id: 'blog', type: 'post-showcase' },
      ],
    },
    {
      id: 'shop',
      path: '/shop/:category?',
      title: 'فروشگاه',
      description: 'خرید قطعات کامپیوتر، لپ‌تاپ، لوازم گیمینگ، هدفون و تجهیزات شبکه؛ فیلتر بر اساس دسته، برند، قیمت و تخفیف.',
      blocks: [
        { id: 'shop-header', type: 'page-header' },
        { id: 'shop-list', type: 'shop-listing' },
      ],
    },
    {
      id: 'product',
      path: '/product/:slug',
      title: 'محصول',
      blocks: [
        { id: 'product-main', type: 'product-detail' },
        { id: 'product-info', type: 'product-info' },
        { id: 'product-notify', type: 'stock-notify', settings: { anchor: 'notify', spacing: 'sm' } },
        { id: 'product-related', type: 'product-panel', props: { title: 'محصولات\nمـشـابـه', viewMore: { label: 'مشاهده همه', href: '/shop' }, collection: { source: 'related', limit: 10 }, tone: 'sand', tabs: [] } },
      ],
    },
    {
      id: 'cart',
      path: '/cart',
      title: 'سبد خرید',
      blocks: [
        { id: 'cart-main', type: 'cart-view' },
        { id: 'cart-suggest', type: 'product-panel', props: { title: 'شاید این‌ها را\nهم بخواهید', collection: { source: 'tag', value: 'offer', limit: 10 }, viewMore: { label: 'همهٔ تخفیف‌ها', href: '/shop?off=1&sort=discount' }, tone: 'sand', tabs: [] } },
      ],
    },
    {
      id: 'checkout',
      path: '/checkout',
      title: 'تکمیل سفارش',
      blocks: [
        { id: 'checkout-header', type: 'page-header', props: { title: 'تکمیل سفارش', subtitle: 'اطلاعات گیرنده، روش ارسال و پرداخت را انتخاب کنید.', categoryTitle: false } },
        { id: 'checkout-main', type: 'checkout-form' },
      ],
    },
    {
      id: 'wishlist',
      path: '/wishlist',
      title: 'علاقه‌مندی‌ها',
      blocks: [
        { id: 'wishlist-main', type: 'wishlist-grid' },
        { id: 'wishlist-bestsellers', type: 'product-panel', props: { title: 'محصولات\nپـر فـروش', collection: { source: 'tag', value: 'bestseller', limit: 10 }, viewMore: { label: 'مشاهده همه', href: '/shop?sort=sold' }, tone: 'none', tabs: [] } },
      ],
    },
    {
      id: 'compare',
      path: '/compare',
      title: 'مقایسهٔ کالاها',
      blocks: [
        { id: 'compare-header', type: 'page-header', props: { title: 'مقایسهٔ کالاها', subtitle: 'مشخصات، قیمت و امتیاز تا ۴ کالا را کنار هم ببینید.', categoryTitle: false } },
        { id: 'compare-main', type: 'compare-table' },
      ],
    },
    {
      id: 'login',
      path: '/login',
      title: 'ورود / ثبت‌نام',
      blocks: [{ id: 'login-main', type: 'auth-form' }],
    },
    {
      id: 'blog',
      path: '/blog',
      title: 'بلاگ',
      description: 'راهنمای خرید قطعات و لپ‌تاپ، آموزش گیمینگ و شبکه و نکته‌های نگهداری تجهیزات در بلاگ کاج‌تک.',
      blocks: [
        { id: 'blog-header', type: 'page-header', props: { title: 'بلاگ کاج‌تک', subtitle: 'راهنمای خرید، آموزش گیمینگ و شبکه، و نکته‌های نگهداری تجهیزات.', categoryTitle: false } },
        { id: 'blog-list', type: 'post-grid', props: { title: 'همهٔ مقاله‌ها' } },
        { id: 'blog-newsletter', type: 'newsletter', settings: { surface: 'canvas' } },
      ],
    },
    {
      id: 'post',
      path: '/blog/:slug',
      title: 'مقاله',
      blocks: [
        { id: 'post-main', type: 'post-article' },
        { id: 'post-more', type: 'post-showcase', props: { title: 'مقاله‌های\nبیشتر' } },
      ],
    },
    {
      id: 'about',
      path: '/about',
      title: 'درباره ما',
      blocks: [
        { id: 'about-header', type: 'page-header', props: { title: 'درباره کاج‌تک', subtitle: 'فروشگاه تخصصی کامپیوتر، گیمینگ و شبکه؛ از قطعه تا راهکار کامل.', categoryTitle: false } },
        { id: 'about-intro', type: 'about-intro' },
        { id: 'about-services', type: 'services-strip', settings: { spacing: 'sm' } },
        { id: 'about-reviews', type: 'testimonials' },
        { id: 'about-more', type: 'about-text', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'contact',
      path: '/contact',
      title: 'تماس با ما',
      blocks: [
        { id: 'contact-header', type: 'page-header', props: { title: 'تماس با ما', subtitle: 'از راه‌های زیر با ما در ارتباط باشید یا درخواست مشاوره بگذارید.', categoryTitle: false } },
        { id: 'contact-details', type: 'contact-details' },
        { id: 'contact-form', type: 'contact-cta', settings: { anchor: 'track' } },
      ],
    },
    {
      id: 'faq',
      path: '/faq',
      title: 'سوالات متداول',
      blocks: [
        { id: 'faq-header', type: 'page-header', props: { title: 'سوالات متداول', subtitle: 'پاسخ پرسش‌های رایج دربارهٔ خرید، ارسال، گارانتی و پشتیبانی.', categoryTitle: false } },
        { id: 'faq-main', type: 'faq-tabs', props: { title: 'دنبال چه می‌گردید؟', initialGroup: '' }, settings: { surface: 'canvas' } },
        { id: 'faq-contact', type: 'contact-cta' },
      ],
    },
    {
      id: 'terms',
      path: '/terms',
      title: 'قوانین و مقررات',
      blocks: [
        { id: 'terms-header', type: 'page-header', props: { title: 'قوانین و مقررات', subtitle: 'شرایط ثبت سفارش، ارسال، گارانتی و بازگشت کالا در کاج‌تک.', categoryTitle: false } },
        { id: 'terms-body', type: 'rich-text', props: { title: '' } },
      ],
    },
    {
      id: 'services',
      path: '/services',
      title: 'خدمات شبکه',
      description: 'طراحی و اجرای شبکه، راه‌اندازی تلفن VoIP، ارتباط امن VPN و نصب سرور برای خانه، دفتر و سازمان.',
      blocks: [
        { id: 'services-header', type: 'page-header', props: { title: 'خدمات تخصصی شبکه', subtitle: 'از مشاوره و طراحی تا اجرا و پشتیبانی؛ برای خانه، دفتر و سازمان.', categoryTitle: false } },
        { id: 'services-list', type: 'services-section', props: { layout: 'grid', linkLabel: 'درخواست مشاوره', linkHref: '/services#consult', title: 'خدمات ما\nشـبـکـه و ارتـبـاطـات' }, settings: { anchor: 'list' } },
        { id: 'services-contact', type: 'contact-cta', settings: { anchor: 'consult' } },
      ],
    },
    {
      id: 'not-found',
      path: '/404',
      title: 'صفحه پیدا نشد',
      blocks: [
        { id: '404-header', type: 'page-header', props: { title: 'صفحه پیدا نشد', subtitle: 'آدرس را بررسی کنید یا از منوی بالا به بخش دیگری بروید.', categoryTitle: false } },
        { id: '404-products', type: 'product-panel', props: { title: 'محصولات\nپـر فـروش', collection: { source: 'tag', value: 'bestseller', limit: 10 }, viewMore: { label: 'مشاهده همه', href: '/shop?sort=sold' }, tone: 'none', tabs: [] } },
      ],
    },
  ],
  data: catalog,
}
