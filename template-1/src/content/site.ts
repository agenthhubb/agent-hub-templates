import type { SiteDocument } from '@templates/core'
import { catalog } from './catalog'

/**
 * The demo site built from this template — exactly the JSON shape the builder
 * stores. Blocks only list what differs from their defaults.
 */
export const site: SiteDocument = {
  meta: {
    name: 'آی شاپ',
    title: 'آی شاپ | فروشگاه عینک آفتابی، عینک طبی و لنز',
    description: 'مرکز تخصصی بینایی سنجی، عینک طبی و آفتابی و لنز چشم با ضمانت اصالت.',
    lang: 'fa',
    dir: 'rtl',
    logo: '/media/brand/logo.svg',
  },
  theme: { preset: 'sunny' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }],
    footer: [{ id: 'footer', type: 'site-footer' }],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'آی شاپ | فروشگاه عینک آفتابی، عینک طبی و لنز',
      blocks: [
        { id: 'home-hero', type: 'hero-showcase' },
        { id: 'home-services', type: 'services-strip' },
        { id: 'home-bestsellers', type: 'product-carousel' },
        { id: 'home-categories', type: 'category-showcase' },
        {
          id: 'home-newest',
          type: 'product-carousel',
          props: { title: '**جدید** ترین ها', collection: { source: 'tag', value: 'new', limit: 8 } },
        },
        { id: 'home-reviews', type: 'testimonial-carousel' },
        { id: 'home-blog', type: 'post-carousel', settings: { anchor: 'blog' } },
        { id: 'home-divider', type: 'divider' },
        { id: 'home-brands', type: 'brand-strip' },
        { id: 'home-about', type: 'about-trust' },
      ],
    },
    {
      id: 'product',
      path: '/product/:slug',
      title: 'محصول',
      blocks: [
        { id: 'product-detail', type: 'product-detail' },
        {
          id: 'product-related',
          type: 'product-carousel',
          props: { title: 'محصولات **مرتبط**', collection: { source: 'related', limit: 8 } },
        },
      ],
    },
    {
      id: 'shop',
      path: '/shop/:category?',
      title: 'فروشگاه',
      blocks: [
        { id: 'shop-header', type: 'page-header' },
        { id: 'shop-offer', type: 'special-offer' },
        { id: 'shop-grid', type: 'product-grid' },
        { id: 'shop-newsletter', type: 'newsletter', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'eye-exam',
      path: '/eye-exam',
      title: 'نوبت بینایی سنجی',
      blocks: [
        {
          id: 'exam-header',
          type: 'page-header',
          props: {
            title: '**نوبت** بینایی سنجی',
            subtitle: 'معاینهٔ تخصصی چشم، تعیین نمره و مشاوره برای انتخاب عینک و لنز مناسب.',
            categoryTitle: false,
          },
        },
        { id: 'exam-cta', type: 'cta-banner' },
        { id: 'exam-booking', type: 'booking-form', settings: { anchor: 'book' } },
        { id: 'exam-faq', type: 'faq-accordion', settings: { anchor: 'faq' } },
        { id: 'exam-contact', type: 'contact-info', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'cart',
      path: '/cart',
      title: 'سبد خرید',
      blocks: [
        { id: 'cart-view', type: 'cart-view' },
        { id: 'cart-suggest', type: 'product-carousel', props: { title: 'پیشنهاد **برای شما**' } },
      ],
    },
    {
      id: 'checkout',
      path: '/checkout',
      title: 'تکمیل سفارش',
      blocks: [{ id: 'checkout-form', type: 'checkout-form' }],
    },
    {
      id: 'wishlist',
      path: '/wishlist',
      title: 'علاقه‌مندی‌ها',
      blocks: [
        { id: 'wishlist-grid', type: 'wishlist-grid' },
        { id: 'wishlist-suggest', type: 'product-carousel', props: { title: '**جدید** ترین ها', collection: { source: 'tag', value: 'new', limit: 8 } } },
      ],
    },
    {
      id: 'login',
      path: '/login',
      title: 'ورود یا ثبت‌نام',
      blocks: [{ id: 'login-form', type: 'auth-form' }],
    },
    {
      id: 'blog',
      path: '/blog',
      title: 'مجله آی شاپ',
      description: 'راهنمای خرید عینک، مراقبت از چشم و لنز و تازه‌های آی شاپ.',
      blocks: [
        {
          id: 'blog-header',
          type: 'page-header',
          props: { title: '**مجله** آی شاپ', subtitle: 'راهنمای خرید عینک، مراقبت از چشم و لنز و تازه‌های فروشگاه.', categoryTitle: false },
        },
        { id: 'blog-grid', type: 'post-grid' },
        { id: 'blog-newsletter', type: 'newsletter', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'post',
      path: '/blog/:slug',
      title: 'مجله آی شاپ',
      blocks: [
        { id: 'post-article', type: 'post-article' },
        { id: 'post-related', type: 'post-carousel', props: { title: 'مطالب **مرتبط**' } },
      ],
    },
    {
      id: 'about',
      path: '/about',
      title: 'درباره ما',
      description: 'داستان آی شاپ؛ مرکز تخصصی بینایی سنجی، عینک طبی و آفتابی و لنز در اهواز.',
      blocks: [
        {
          id: 'about-header',
          type: 'page-header',
          props: { title: '**درباره** آی شاپ', subtitle: 'بیش از ده سال همراه چشم‌های شما؛ از معاینه تا انتخاب بهترین عینک.', categoryTitle: false },
        },
        { id: 'about-story', type: 'image-text' },
        { id: 'about-services', type: 'services-strip' },
        { id: 'about-reviews', type: 'testimonial-carousel', settings: { surface: 'tint' } },
        { id: 'about-brands', type: 'brand-strip', settings: { surface: 'tint' } },
        { id: 'about-trust', type: 'about-trust', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'contact',
      path: '/contact',
      title: 'تماس با ما',
      blocks: [
        {
          id: 'contact-header',
          type: 'page-header',
          props: { title: '**تماس** با ما', subtitle: 'از راه‌های زیر با ما در ارتباط باشید یا پیامتان را بگذارید.', categoryTitle: false },
        },
        { id: 'contact-cards', type: 'contact-info', props: { title: 'راه‌های **ارتباطی**' } },
        { id: 'contact-form', type: 'contact-form' },
        { id: 'contact-faq', type: 'faq-accordion', settings: { surface: 'tint' } },
      ],
    },
    {
      id: 'not-found',
      path: '/404',
      title: 'صفحه پیدا نشد',
      blocks: [
        {
          id: '404-header',
          type: 'page-header',
          props: { title: '**صفحه** پیدا نشد', subtitle: 'آدرس را بررسی کنید یا از منوی بالا به بخش دیگری بروید.', categoryTitle: false },
        },
        { id: '404-products', type: 'product-carousel' },
      ],
    },
  ],
  data: catalog,
}
