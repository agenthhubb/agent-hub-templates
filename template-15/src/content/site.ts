import type { SiteDocument } from '@templates/core'

/** Demo document: نوگپ, a fictional online-chat company. Most blocks run on their own defaults. */
export const site: SiteDocument = {
  meta: {
    name: 'نوگپ',
    title: 'نوگپ | گفتگوی آنلاین و دستیار هوشمند پشتیبانی',
    description: 'همهٔ گفتگوهای مشتریان در یک صندوق، همراه با ربات پاسخ‌گو و همیار اپراتور.',
    lang: 'fa',
    dir: 'rtl',
    logo: '/favicon.svg',
  },
  theme: { preset: 'plum' },
  layout: {
    header: [{ id: 'header', type: 'site-header' }],
    footer: [{ id: 'footer', type: 'site-footer' }],
  },
  pages: [
    {
      id: 'home',
      path: '/',
      title: 'نوگپ | گفتگوی آنلاین و دستیار هوشمند پشتیبانی',
      blocks: [
        { id: 'hero', type: 'hero-robot' },
        { id: 'logos', type: 'logo-marquee', settings: { anchor: 'customers' } },
        { id: 'tablet', type: 'tablet-showcase' },
        { id: 'benefits', type: 'benefits-grid' },
        { id: 'tour', type: 'feature-tour', settings: { anchor: 'tour' } },
        { id: 'pricing', type: 'pricing-plans' },
        { id: 'compare', type: 'compare-table' },
        { id: 'stats', type: 'stats-chart', settings: { anchor: 'stats' } },
        { id: 'reviews', type: 'testimonials', settings: { anchor: 'reviews' } },
        { id: 'personas', type: 'persona-chat' },
      ],
    },
    {
      id: 'features',
      path: '/features',
      title: 'امکانات نوگپ',
      blocks: [
        { id: 'features-head', type: 'page-header', props: { badge: 'امکانات', badgeIcon: 'zap', title: 'یک ابزار، **از سلام تا خرید**', text: 'ببینید نوگپ در هر قدم از گفتگو چه کاری از دوش تیم شما برمی‌دارد.', buttonLabel: 'شروع رایگان', buttonHref: '/signup' } },
        { id: 'features-tour', type: 'feature-tour', props: { buttonLabel: 'دیدن قیمت‌ها', buttonHref: '/pricing' } },
        { id: 'features-benefits', type: 'benefits-grid' },
        { id: 'features-personas', type: 'persona-chat' },
      ],
    },
    {
      id: 'pricing',
      path: '/pricing',
      title: 'قیمت‌های نوگپ',
      blocks: [
        { id: 'pricing-plans', type: 'pricing-plans', props: { pageTitle: true, showYearly: true, footNote: 'هنوز پرسشی دارید؟', footLabel: 'با ما حرف بزنید', footHref: '/contact' } },
        {
          id: 'pricing-matrix',
          type: 'compare-table',
          props: {
            badge: 'جزئیات',
            title: 'هر طرح **چه دارد؟**',
            firstColumn: 'امکان',
            own: 'حرفه‌ای',
            ownBadge: 'پرطرفدار',
            columns: ['جوانه', 'کسب‌وکار', 'سازمانی'],
            rows: [
              { label: 'تعداد اپراتور', cells: '۶ نفر|۲ نفر|۲۰ نفر|نامحدود' },
              { label: 'تاریخچهٔ گفتگو', cells: 'یک سال|سه ماه|سه سال|نامحدود' },
              { label: 'ربات پاسخ‌گو', cells: '۱٬۰۰۰ پاسخ|خیر|۵٬۰۰۰ پاسخ|توافقی' },
              { label: 'همیار اپراتور', cells: 'بله|خیر|بله|بله' },
              { label: 'اتصال به پیام‌رسان‌ها', cells: 'بله|خیر|بله|بله' },
              { label: 'تقسیم خودکار گفتگو', cells: 'خیر|خیر|بله|بله' },
              { label: 'وب‌سرویس', cells: 'محدود|خیر|بله|بله' },
              { label: 'سرور اختصاصی', cells: 'خیر|خیر|خیر|بله' },
            ],
          },
        },
        { id: 'pricing-faq', type: 'faq-accordion' },
      ],
    },
    {
      id: 'contact',
      path: '/contact',
      title: 'تماس با نوگپ',
      blocks: [
        { id: 'contact-head', type: 'page-header', props: { badge: 'تماس', badgeIcon: 'chat', title: 'ما هم **اهل گفتگو** هستیم', text: 'برای خرید، پشتیبانی یا یک سؤال ساده؛ هر کدام راحت‌ترید.' } },
        { id: 'contact-form', type: 'contact-form' },
        { id: 'contact-logos', type: 'logo-marquee' },
      ],
    },
    {
      id: 'faq',
      path: '/faq',
      title: 'پرسش‌های پرتکرار',
      blocks: [
        { id: 'faq-faq', type: 'faq-accordion', props: { pageTitle: true } },
        { id: 'faq-form', type: 'contact-form', props: { title: 'جوابتان اینجا نبود؟', text: 'بنویسید؛ معمولاً کمتر از یک روز کاری جواب می‌دهیم.' } },
      ],
    },
    {
      id: 'terms',
      path: '/terms',
      title: 'قوانین و حریم خصوصی',
      blocks: [
        { id: 'terms-head', type: 'page-header', props: { badge: 'قوانین', badgeIcon: 'shield', title: 'قوانین و **حریم خصوصی**', text: 'کوتاه و روشن، دربارهٔ حساب، داده‌ها و پرداخت.' } },
        { id: 'terms-text', type: 'rich-text' },
      ],
    },
    { id: 'login', path: '/login', title: 'ورود به نوگپ', blocks: [{ id: 'login-form', type: 'auth-form' }] },
    {
      id: 'signup',
      path: '/signup',
      title: 'شروع رایگان نوگپ',
      blocks: [{ id: 'signup-form', type: 'auth-form', props: { title: 'چهارده روز **رایگان**', subtitle: 'دو خط بنویسید و تمام؛ کارت بانکی لازم نیست.', askName: true, sendLabel: 'ساختن حساب', verifyLabel: 'تأیید و شروع', switchText: 'حساب دارید؟', switchLabel: 'وارد شوید', switchHref: '/login', panelTitle: 'بیایید شروع کنیم!' } }],
    },
    {
      id: 'not-found',
      path: '/404',
      title: 'صفحه پیدا نشد',
      blocks: [
        { id: 'not-found-head', type: 'page-header', props: { badge: '۴۰۴', badgeIcon: 'search', title: 'این صفحه **جواب نمی‌دهد**', text: 'شاید آدرس عوض شده باشد. از صفحهٔ اول شروع کنید یا به ما پیام بدهید.', buttonLabel: 'برگشت به خانه', buttonHref: '/' } },
        { id: 'not-found-personas', type: 'persona-chat' },
      ],
    },
  ],
  data: { products: [], categories: [], posts: [], reviews: [], brands: [] },
}
