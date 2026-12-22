import type { SiteDocument } from '@templates/core'
import { catalog } from './catalog'

const bestsellers = {
  title: 'پرفروش ترین **محصولات**',
  viewMore: { label: 'مشاهده همه', href: '/shop?sort=sold' },
  collection: { source: 'tag' as const, value: 'bestseller', limit: 12 },
  badge: 'brand' as const,
  tone: 'panel' as const,
}

const plain = (title: string, subtitle: string) => ({ title, subtitle, categoryTitle: false })

/** Demo document: what a fresh site built from this template looks like. */
export const site: SiteDocument = {
  meta: {
    name: 'داروخانه نارون',
    title: 'داروخانه نارون | داروخانه آنلاین، محصولات آرایشی، بهداشتی و مکمل',
    description: 'خرید آنلاین محصولات مراقبت پوست و مو، مکمل‌ها، آرایشی و بهداشتی و تجهیزات پزشکی اصل با تاریخ انقضای معتبر؛ ارسال نسخه آنلاین و مشاورهٔ رایگان داروساز.',
    lang: 'fa',
    dir: 'rtl',
    favicon: '/favicon.svg',
  },
  theme: { preset: 'mint' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }],
    footer: [{ id: 'footer', type: 'site-footer' }],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'داروخانه نارون | داروخانه آنلاین، محصولات آرایشی، بهداشتی و مکمل',
      blocks: [
        { id: 'hero', type: 'hero-showcase', settings: { spacing: 'sm' } },
        { id: 'features', type: 'feature-strip', settings: { spacing: 'sm' } },
        { id: 'offers', type: 'offer-carousel', settings: { anchor: 'offers' } },
        { id: 'categories', type: 'category-circles' },
        { id: 'newest', type: 'product-panel' },
        { id: 'promos', type: 'promo-banners' },
        { id: 'bestsellers', type: 'product-panel', props: bestsellers },
        { id: 'brands', type: 'brand-strip' },
        {
          id: 'popular',
          type: 'product-panel',
          props: {
            title: 'محبوب ترین **محصولات**',
            viewMore: { label: 'مشاهده همه', href: '/shop?tag=popular' },
            collection: { source: 'tag', value: 'popular', limit: 12 },
            badge: 'brand',
            tone: 'panel',
          },
        },
        {
          id: 'care-promos',
          type: 'promo-banners',
          props: {
            layout: 'duo',
            buttonLabel: 'خرید',
            items: [
              { title: 'انواع ضدآفتاب ها', text: 'محافظت روزانه برای هر نوع پوست', note: 'تا ۱۰٪ تخفیف', image: '/media/promo/sunscreen.svg', href: '/shop/sunscreen', background: '#efcfb6', accent: '#ca7139' },
              { title: 'محصولات فوم شست‌وشو', text: 'پاک‌کنندگی ملایم بدون خشکی پوست', note: 'تا ۳۰٪ تخفیف', image: '/media/promo/foam-cleansers.svg', href: '/shop/cleanser', background: '#b5e2c8', accent: '#2e8153' },
            ],
          },
        },
        { id: 'blog', type: 'post-showcase' },
        { id: 'reviews', type: 'testimonials' },
      ],
    },
    {
      id: 'shop',
      path: '/shop/:category?',
      title: 'فروشگاه',
      description: 'خرید محصولات مراقبت پوست و مو، مکمل، آرایشی، بهداشتی و تجهیزات پزشکی؛ فیلتر بر اساس دسته، برند، قیمت و تخفیف.',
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
        {
          id: 'product-related',
          type: 'product-panel',
          props: { title: 'محصولات **مشابه**', viewMore: { label: 'مشاهده همه', href: '/shop' }, collection: { source: 'related', limit: 10 }, badge: 'brand', tone: 'panel' },
        },
      ],
    },
    {
      id: 'cart',
      path: '/cart',
      title: 'سبد خرید',
      blocks: [
        { id: 'cart-main', type: 'cart-view' },
        {
          id: 'cart-suggest',
          type: 'product-panel',
          props: { title: 'شاید این‌ها را **هم بخواهید**', viewMore: { label: 'همهٔ تخفیف‌ها', href: '/shop?off=1&sort=discount' }, collection: { source: 'tag', value: 'offer', limit: 10 }, badge: 'discount', tone: 'panel' },
        },
      ],
    },
    {
      id: 'checkout',
      path: '/checkout',
      title: 'تکمیل سفارش',
      blocks: [
        { id: 'checkout-header', type: 'page-header', props: plain('تکمیل **سفارش**', 'اطلاعات گیرنده، روش ارسال و پرداخت را انتخاب کنید.') },
        { id: 'checkout-main', type: 'checkout-form' },
      ],
    },
    {
      id: 'wishlist',
      path: '/wishlist',
      title: 'علاقه‌مندی‌ها',
      blocks: [
        { id: 'wishlist-main', type: 'wishlist-grid' },
        { id: 'wishlist-bestsellers', type: 'product-panel', props: bestsellers },
      ],
    },
    {
      id: 'compare',
      path: '/compare',
      title: 'مقایسهٔ محصولات',
      blocks: [
        { id: 'compare-header', type: 'page-header', props: plain('مقایسهٔ **محصولات**', 'ترکیب، حجم، قیمت و امتیاز تا ۴ محصول را کنار هم ببینید.') },
        { id: 'compare-main', type: 'compare-table' },
      ],
    },
    {
      id: 'login',
      path: '/login',
      title: 'ورود و عضویت',
      blocks: [{ id: 'login-main', type: 'auth-form' }],
    },
    {
      id: 'blog',
      path: '/blog',
      title: 'مجله اینترنتی',
      description: 'راهنمای مراقبت از پوست و مو، مکمل‌ها و خرید آگاهانه از داروسازان داروخانه نارون.',
      blocks: [
        { id: 'blog-header', type: 'page-header', props: plain('مجله **اینترنتی**', 'راهنمای مراقبت از پوست و مو، مکمل‌ها و خرید آگاهانه، به قلم داروسازان ما.') },
        { id: 'blog-list', type: 'post-grid', props: { title: 'همهٔ **مقاله‌ها**' } },
        { id: 'blog-newsletter', type: 'newsletter' },
      ],
    },
    {
      id: 'post',
      path: '/blog/:slug',
      title: 'مقاله',
      blocks: [
        { id: 'post-main', type: 'post-article' },
        { id: 'post-more', type: 'post-showcase', props: { title: 'مقاله‌های **بیشتر**' } },
      ],
    },
    {
      id: 'about',
      path: '/about',
      title: 'درباره ما',
      blocks: [
        { id: 'about-header', type: 'page-header', props: plain('درباره **داروخانه نارون**', 'داروخانه‌ای شبانه‌روزی در شیراز، حالا در دسترس شما در سراسر ایران.') },
        { id: 'about-intro', type: 'about-intro' },
        { id: 'about-features', type: 'feature-strip', settings: { spacing: 'sm' } },
        {
          id: 'about-licenses',
          type: 'about-text',
          settings: { anchor: 'licenses', surface: 'tint' },
          props: {
            title: 'مجوزها و **استانداردها**',
            mobileLines: 6,
            text: 'داروخانه نارون دارای پروانهٔ تأسیس و پروانهٔ مسئول فنی از معاونت غذا و داروی دانشگاه علوم پزشکی است و همهٔ نسخه‌ها زیر نظر داروساز مسئول فنی پیچیده می‌شوند.\n\nفروشگاه آنلاین ما نماد اعتماد الکترونیک دارد، به سامانهٔ نسخهٔ الکترونیک متصل است و فقط کالاهایی را عرضه می‌کند که کد اصالت و شناسهٔ رهگیری سازمان غذا و دارو دارند.\n\nداروهای نسخه‌ای فقط با نسخهٔ معتبر پزشک تحویل داده می‌شوند و فروش داروهای کنترل‌شده به‌صورت آنلاین انجام نمی‌شود.',
          },
        },
        {
          id: 'about-insurance',
          type: 'rich-text',
          settings: { anchor: 'insurance' },
          props: {
            title: 'بیمه‌های **طرف قرارداد**',
            width: 'wide',
            body: 'نسخه‌های پزشکان با بیمه‌های زیر و با تخفیف سهم بیمه پیچیده می‌شوند. برای استفاده از بیمه، هنگام ارسال نسخه نوع بیمه را انتخاب کنید و دفترچه یا کد ملی بیمه‌شده را همراه داشته باشید.\n\n- **تأمین اجتماعی:** نسخه‌های کاغذی و الکترونیک\n- **بیمهٔ سلامت:** همهٔ صندوق‌ها\n- **نیروهای مسلح:** نسخه‌های الکترونیک\n- **بیمه‌های تکمیلی:** بیمه‌های طرف قرارداد، با ارائهٔ فاکتور رسمی برای بازپرداخت\n\n> تخفیف بیمه فقط برای داروهای نسخه‌ای و پوشش‌داده‌شده است؛ محصولات آرایشی، بهداشتی و مکمل‌ها با قیمت روز سایت فروخته می‌شوند.',
          },
        },
        { id: 'about-reviews', type: 'testimonials', settings: { anchor: 'reviews' } },
      ],
    },
    {
      id: 'contact',
      path: '/contact',
      title: 'ارتباط با ما',
      blocks: [
        { id: 'contact-header', type: 'page-header', props: plain('ارتباط **با ما**', 'داروسازان ما هر روز از ۸ صبح تا ۱۲ شب پاسخ‌گوی شما هستند.') },
        { id: 'contact-details', type: 'contact-details' },
        { id: 'contact-form', type: 'contact-cta', settings: { anchor: 'message' } },
      ],
    },
    {
      id: 'faq',
      path: '/faq',
      title: 'راهنمای مشتریان',
      blocks: [
        { id: 'faq-header', type: 'page-header', props: plain('راهنمای **مشتریان**', 'پاسخ پرسش‌های رایج دربارهٔ ثبت سفارش، پرداخت، ارسال و بازگشت کالا.') },
        { id: 'faq-main', type: 'faq-tabs' },
        { id: 'faq-contact', type: 'contact-cta' },
      ],
    },
    {
      id: 'terms',
      path: '/terms',
      title: 'قوانین و مقررات',
      blocks: [
        { id: 'terms-header', type: 'page-header', props: plain('قوانین **و مقررات**', 'شرایط ثبت سفارش، ارسال، تاریخ انقضا و بازگشت کالا در داروخانه نارون.') },
        { id: 'terms-body', type: 'rich-text' },
      ],
    },
    {
      id: 'services',
      path: '/services',
      title: 'خدمات داروخانه',
      description: 'ارسال نسخه آنلاین، مشاورهٔ داروساز، ارسال سریع دارو و پوشش بیمه‌های درمانی.',
      blocks: [
        { id: 'services-header', type: 'page-header', props: plain('خدمات **داروخانه**', 'نسخه را آنلاین بفرستید، با داروساز مشورت کنید و دارو را در خانه تحویل بگیرید.') },
        { id: 'services-list', type: 'services-section', settings: { anchor: 'services', surface: 'tint' } },
        { id: 'services-prescription', type: 'prescription-form' },
        {
          id: 'services-consult',
          type: 'contact-cta',
          settings: { anchor: 'consult' },
          props: {
            title: 'مشاوره با **داروساز**',
            text: 'سؤال‌تان دربارهٔ دوز دارو، تداخل دارویی یا انتخاب مکمل را بنویسید؛ داروساز داروخانه تا یک ساعت دیگر با شما تماس می‌گیرد.',
            submitLabel: 'درخواست تماس',
            successMessage: 'درخواست شما ثبت شد؛ داروساز به‌زودی با شما تماس می‌گیرد.',
          },
        },
      ],
    },
    {
      id: '404',
      path: '/404',
      title: 'صفحه پیدا نشد',
      blocks: [
        { id: '404-header', type: 'page-header', props: plain('صفحه **پیدا نشد**', 'نشانی را بررسی کنید یا از منوی بالا به بخش دیگری بروید.') },
        { id: '404-products', type: 'product-panel', props: bestsellers },
      ],
    },
  ],
  data: catalog,
}
