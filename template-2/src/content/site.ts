import type { SiteDocument } from '@templates/core'
import { catalog } from './catalog'

/** Demo document: what a fresh site built from this template looks like. */
export const site: SiteDocument = {
  meta: {
    name: 'موبایل‌مارکت',
    title: 'موبایل‌مارکت | فروشگاه آنلاین موبایل و لوازم دیجیتال',
    description: 'خرید گوشی موبایل، لپ تاپ، تبلت، هدفون و لوازم جانبی اصل با گارانتی معتبر، ارسال سریع و قیمت منصفانه.',
    lang: 'fa',
    dir: 'rtl',
    favicon: '/favicon.svg',
  },
  theme: { preset: 'crimson' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }],
    footer: [
      { id: 'footer-services', type: 'services-strip', settings: { surface: 'tint', spacing: 'md' } },
      { id: 'footer', type: 'site-footer' },
    ],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'موبایل‌مارکت | فروشگاه آنلاین موبایل و لوازم دیجیتال',
      blocks: [
        { id: 'stories', type: 'story-strip' },
        { id: 'hero', type: 'hero-slider' },
        { id: 'services', type: 'services-strip' },
        { id: 'discounts', type: 'discount-carousel', settings: { anchor: 'discounts' } },
        { id: 'categories', type: 'category-grid' },
        { id: 'bestsellers', type: 'product-grid' },
        { id: 'banners', type: 'promo-banners', settings: { spacing: 'sm' } },
        { id: 'newest', type: 'product-tabs' },
        { id: 'special', type: 'special-sale' },
        { id: 'brands', type: 'brand-carousel' },
        { id: 'app', type: 'app-download', settings: { anchor: 'app' } },
        { id: 'articles', type: 'post-showcase' },
        { id: 'faq', type: 'faq-tabs', settings: { anchor: 'faq' } },
        { id: 'consult', type: 'contact-cta', settings: { anchor: 'consult' } },
        { id: 'about', type: 'about-text', settings: { surface: 'tint', anchor: 'about' } },
        { id: 'newsletter', type: 'newsletter' },
      ],
    },
    {
      id: 'shop',
      path: '/shop/:category?',
      title: 'فروشگاه',
      description: 'خرید گوشی، لپ تاپ، تبلت، هدفون و لوازم جانبی اصل با گارانتی؛ فیلتر بر اساس برند، قیمت و موجودی.',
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
        { id: 'product-services', type: 'services-strip', settings: { spacing: 'sm' } },
        { id: 'product-related', type: 'product-carousel' },
        { id: 'product-notify', type: 'stock-notify', settings: { anchor: 'notify', spacing: 'sm' } },
        { id: 'product-info', type: 'product-info' },
      ],
    },
    {
      id: 'cart',
      path: '/cart',
      title: 'سبد خرید',
      blocks: [
        { id: 'cart-main', type: 'cart-view' },
        { id: 'cart-suggest', type: 'product-carousel', props: { title: 'شاید این‌ها را\nهم بخواهید', collection: { source: 'tag', value: 'offer', limit: 10 }, viewMore: { label: 'همهٔ تخفیف‌ها', href: '/shop?sort=discount' } } },
      ],
    },
    {
      id: 'checkout',
      path: '/checkout',
      title: 'تکمیل سفارش',
      blocks: [
        { id: 'checkout-header', type: 'page-header', props: { title: '**تکمیل** سفارش', subtitle: 'اطلاعات گیرنده، روش ارسال و پرداخت را انتخاب کنید.', categoryTitle: false } },
        { id: 'checkout-main', type: 'checkout-form' },
      ],
    },
    {
      id: 'wishlist',
      path: '/wishlist',
      title: 'علاقه‌مندی‌ها',
      blocks: [
        { id: 'wishlist-main', type: 'wishlist-grid' },
        { id: 'wishlist-bestsellers', type: 'product-carousel', props: { title: 'پرفروش ترین\nمحصولات', collection: { source: 'tag', value: 'bestseller', limit: 10 } } },
      ],
    },
    {
      id: 'compare',
      path: '/compare',
      title: 'مقایسهٔ کالاها',
      blocks: [
        { id: 'compare-header', type: 'page-header', props: { title: '**مقایسهٔ** کالاها', subtitle: 'مشخصات، قیمت و امتیاز تا ۴ کالا را کنار هم ببینید.', categoryTitle: false } },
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
      title: 'مجله',
      description: 'راهنمای خرید گوشی و لپ تاپ، مقایسه‌ها و ترفندهای نگهداری گجت‌ها.',
      blocks: [
        { id: 'blog-header', type: 'page-header', props: { title: '**مجلهٔ** موبایل‌مارکت', subtitle: 'راهنمای خرید، مقایسه و ترفندهای نگهداری گوشی و گجت‌ها.', categoryTitle: false } },
        { id: 'blog-list', type: 'post-grid' },
        { id: 'blog-newsletter', type: 'newsletter', settings: { surface: 'canvas' } },
      ],
    },
    {
      id: 'post',
      path: '/blog/:slug',
      title: 'مقاله',
      blocks: [
        { id: 'post-main', type: 'post-article' },
        { id: 'post-more', type: 'post-showcase', props: { title: 'مقاله‌های بیشتر' } },
      ],
    },
    {
      id: 'about',
      path: '/about',
      title: 'درباره ما',
      blocks: [
        { id: 'about-header', type: 'page-header', props: { title: 'درباره **موبایل‌مارکت**', subtitle: 'فروشگاه آنلاین موبایل و لوازم دیجیتال با گارانتی معتبر.', categoryTitle: false } },
        { id: 'about-intro', type: 'about-intro' },
        { id: 'about-services', type: 'services-strip' },
        { id: 'about-brands', type: 'brand-carousel' },
        { id: 'about-more', type: 'about-text', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'contact',
      path: '/contact',
      title: 'تماس با ما',
      blocks: [
        { id: 'contact-header', type: 'page-header', props: { title: '**تماس** با ما', subtitle: 'از راه‌های زیر با ما در ارتباط باشید یا درخواست مشاوره بگذارید.', categoryTitle: false } },
        { id: 'contact-details', type: 'contact-details' },
        { id: 'contact-form', type: 'contact-cta' },
      ],
    },
    {
      id: 'faq',
      path: '/faq',
      title: 'سوالات متداول',
      blocks: [
        { id: 'faq-header', type: 'page-header', props: { title: '**سوالات** متداول', subtitle: 'پاسخ پرسش‌های رایج دربارهٔ خرید، ارسال، گارانتی و پشتیبانی.', categoryTitle: false } },
        { id: 'faq-main', type: 'faq-tabs', props: { initialGroup: '' }, settings: { surface: 'canvas' } },
        { id: 'faq-contact', type: 'contact-cta' },
      ],
    },
    {
      id: 'terms',
      path: '/terms',
      title: 'قوانین و مقررات',
      blocks: [
        { id: 'terms-header', type: 'page-header', props: { title: '**قوانین** و مقررات', subtitle: 'شرایط ثبت سفارش، ارسال و بازگشت کالا در موبایل‌مارکت.', categoryTitle: false } },
        { id: 'terms-body', type: 'rich-text', props: { title: '' } },
      ],
    },
    {
      id: 'not-found',
      path: '/404',
      title: 'صفحه پیدا نشد',
      blocks: [
        { id: '404-header', type: 'page-header', props: { title: '**صفحه** پیدا نشد', subtitle: 'آدرس را بررسی کنید یا از منوی بالا به بخش دیگری بروید.', categoryTitle: false } },
        { id: '404-products', type: 'product-carousel', props: { title: 'پرفروش ترین\nمحصولات', collection: { source: 'tag', value: 'bestseller', limit: 10 } } },
      ],
    },
  ],
  data: catalog,
}
