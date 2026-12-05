import type { SiteDocument } from '@templates/core'
import { catalog } from './catalog'

/ Demo document: what a fresh site built from this template looks like. */
export const site: SiteDocument = {
  meta: {
    name: 'همه‌کالا',
    title: 'همه‌کالا | فروشگاه اینترنتی دیجیتال، پوشاک، خانه و آرایشی',
    description: 'خرید آنلاین موبایل، لپ‌تاپ، دوربین، پوشاک، لوازم آشپزخانه و آرایشی اصل با ضمانت بازگشت ۷ روزه، پرداخت در محل و ارسال اکسپرس.',
    lang: 'fa',
    dir: 'rtl',
    favicon: '/favicon.svg',
  },
  theme: { preset: 'ruby' },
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
      title: 'همه‌کالا | فروشگاه اینترنتی دیجیتال، پوشاک، خانه و آرایشی',
      blocks: [
        { id: 'hero', type: 'hero-deals' },
        { id: 'categories', type: 'category-strip' },
        { id: 'discounts', type: 'product-panel', settings: { anchor: 'discounts' } },
        { id: 'banners', type: 'promo-banners' },
        { id: 'newest', type: 'product-panel', props: { title: 'جدیدترین\nمـحـصـولات', viewMore: { label: 'مشاهده همه', href: '/shop?sort=newest' }, collection: { source: 'tag', value: 'new', limit: 10 }, panel: 'top' } },
        { id: 'bestsellers', type: 'bestseller-showcase' },
        {
          id: 'everything',
          type: 'promo-banners',
          props: { items: [{ title: 'هر آنچه می‌خواهید، همین‌جاست!', text: 'از لباس و اکسسوری تا موبایل و لوازم خانه، همه را یکجا پیدا کنید', image: '/media/banners/everything.svg', href: '/shop', tone: 'pale' }] },
        },
        { id: 'reviews', type: 'testimonials' },
        { id: 'blog', type: 'post-showcase' },
      ],
    },
    {
      id: 'shop',
      path: '/shop/:category?',
      title: 'فروشگاه',
      description: 'خرید موبایل، لپ‌تاپ، دوربین، پوشاک، لوازم خانه و آرایشی؛ فیلتر بر اساس دسته، برند، قیمت و تخفیف.',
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
        { id: 'product-related', type: 'product-panel', props: { title: 'محصولات\nمـشـابـه', viewMore: { label: 'مشاهده همه', href: '/shop' }, collection: { source: 'related', limit: 10 }, panel: 'full' } },
      ],
    },
    {
      id: 'cart',
      path: '/cart',
      title: 'سبد خرید',
      blocks: [
        { id: 'cart-main', type: 'cart-view' },
        { id: 'cart-suggest', type: 'product-panel', props: { title: 'شاید این‌ها را\nهم بخواهید', collection: { source: 'tag', value: 'offer', limit: 10 }, viewMore: { label: 'همهٔ تخفیف‌ها', href: '/shop?off=1&sort=discount' }, panel: 'top' } },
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
        { id: 'wishlist-bestsellers', type: 'product-panel', props: { title: 'محصولات\nپـر فـروش', collection: { source: 'tag', value: 'bestseller', limit: 10 }, viewMore: { label: 'مشاهده همه', href: '/shop?sort=sold' }, panel: 'none' } },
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
      title: 'وبلاگ',
      description: 'راهنمای خرید، ایده‌های هدیه، استایل و ترفندهای خانه‌داری در وبلاگ همه‌کالا.',
      blocks: [
        { id: 'blog-header', type: 'page-header', props: { title: 'وبلاگ همه‌کالا', subtitle: 'راهنمای خرید، ایده‌های هدیه، استایل و ترفندهای خانه‌داری.', categoryTitle: false } },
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
        { id: 'about-header', type: 'page-header', props: { title: 'درباره همه‌کالا', subtitle: 'فروشگاه اینترنتی همهٔ نیازهای روزمره؛ از دیجیتال تا پوشاک و خانه.', categoryTitle: false } },
        { id: 'about-intro', type: 'about-intro' },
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
        { id: 'terms-header', type: 'page-header', props: { title: 'قوانین و مقررات', subtitle: 'شرایط ثبت سفارش، ارسال و بازگشت کالا در همه‌کالا.', categoryTitle: false } },
        { id: 'terms-body', type: 'rich-text', props: { title: '' } },
      ],
    },
    {
      id: 'not-found',
      path: '/404',
      title: 'صفحه پیدا نشد',
      blocks: [
        { id: '404-header', type: 'page-header', props: { title: 'صفحه پیدا نشد', subtitle: 'آدرس را بررسی کنید یا از منوی بالا به بخش دیگری بروید.', categoryTitle: false } },
        { id: '404-products', type: 'product-panel', props: { title: 'محصولات\nپـر فـروش', collection: { source: 'tag', value: 'bestseller', limit: 10 }, viewMore: { label: 'مشاهده همه', href: '/shop?sort=sold' }, panel: 'none' } },
      ],
    },
  ],
  data: catalog,
}
