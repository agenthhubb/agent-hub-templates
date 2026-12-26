import { defineBlock } from '@templates/core'
import SiteHeader from './SiteHeader.vue'

export interface MenuItem { group: string; icon: string; title: string; text: string; href: string }
export interface ProductItem extends MenuItem { question: string; answer: string }
export interface Industry { icon: string; title: string; heading: string; text: string; image: string; href: string }
export interface Story { company: string; icon: string; title: string; text: string; color: string; image: string; href: string }
export interface Guide { title: string; icon: string; color: string; href: string }

export interface SiteHeaderProps {
  brand: string
  logo: string
  productLabel: string
  productItems: ProductItem[]
  productAllLabel: string
  productAllHref: string
  solutionsLabel: string
  solutionsTitle: string
  solutionsNote: string
  industries: Industry[]
  customersLabel: string
  customerLinks: Array<Omit<MenuItem, 'group'>>
  quote: string
  quoteAuthor: string
  stories: Story[]
  resourcesLabel: string
  resourceItems: MenuItem[]
  guides: Guide[]
  links: Array<{ label: string; href: string }>
  languages: Array<{ label: string; href: string }>
  loginLabel: string
  loginHref: string
  ctaLabel: string
  ctaHref: string
  phone: string
}

const itemFields = [
  { key: 'icon', label: 'آیکون', type: 'icon' as const },
  { key: 'title', label: 'عنوان', type: 'text' as const },
  { key: 'text', label: 'توضیح', type: 'text' as const },
  { key: 'href', label: 'لینک', type: 'link' as const },
]
const group = { key: 'group', label: 'ستون', type: 'text' as const, help: 'موارد هم‌نام زیر یک ستون می‌آیند' }
const linkFields = [
  { key: 'label', label: 'عنوان', type: 'text' as const },
  { key: 'href', label: 'لینک', type: 'link' as const },
]

const sales = 'فروش و جذب'
const support = 'پشتیبانی و تیم'
const learn = 'یادگیری'
const news = 'خبر و گزارش'
const company = 'دربارهٔ نوگپ'

export default defineBlock<SiteHeaderProps>({
  type: 'site-header',
  label: 'سربرگ با مگامنو',
  description: 'نوار چسبان بالا با چهار مگامنو، منوی زبان، دکمهٔ شروع و منوی کشویی موبایل.',
  category: 'header',
  slots: ['header'],
  component: SiteHeader,
  settings: { spacing: 'none' },
  fields: [
    { key: 'brand', label: 'نام برند', type: 'text' },
    { key: 'logo', label: 'لوگو', type: 'image' },
    { key: 'productLabel', label: 'منوی محصول', type: 'text', help: 'خالی = پنهان' },
    { key: 'productItems', label: 'موارد محصول', type: 'list', itemLabel: 'مورد', fields: [group, ...itemFields, { key: 'question', label: 'پیش‌نمایش: پیام مشتری', type: 'text' }, { key: 'answer', label: 'پیش‌نمایش: پاسخ', type: 'textarea' }] },
    { key: 'productAllLabel', label: 'لینک پایین منوی محصول', type: 'text' },
    { key: 'productAllHref', label: 'آدرس لینک پایین', type: 'link' },
    { key: 'solutionsLabel', label: 'منوی راهکارها', type: 'text', help: 'خالی = پنهان' },
    { key: 'solutionsTitle', label: 'عنوان راهکارها', type: 'text' },
    { key: 'solutionsNote', label: 'توضیح راهکارها', type: 'text' },
    {
      key: 'industries', label: 'صنایع', type: 'list', itemLabel: 'صنعت',
      fields: [
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'title', label: 'نام کوتاه', type: 'text' },
        { key: 'heading', label: 'عنوان کارت', type: 'text' },
        { key: 'text', label: 'توضیح کارت', type: 'textarea' },
        { key: 'image', label: 'تصویر کارت', type: 'image' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'customersLabel', label: 'منوی مشتریان', type: 'text', help: 'خالی = پنهان' },
    { key: 'customerLinks', label: 'لینک‌های مشتریان', type: 'list', itemLabel: 'لینک', fields: itemFields },
    { key: 'quote', label: 'نقل‌قول', type: 'textarea' },
    { key: 'quoteAuthor', label: 'گویندهٔ نقل‌قول', type: 'text' },
    {
      key: 'stories', label: 'داستان مشتریان', type: 'list', itemLabel: 'داستان', maxItems: 3,
      fields: [
        { key: 'company', label: 'نام مشتری', type: 'text' },
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
        { key: 'color', label: 'رنگ', type: 'color' },
        { key: 'image', label: 'تصویر', type: 'image' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'resourcesLabel', label: 'منوی منابع', type: 'text', help: 'خالی = پنهان' },
    { key: 'resourceItems', label: 'موارد منابع', type: 'list', itemLabel: 'مورد', fields: [group, ...itemFields] },
    {
      key: 'guides', label: 'راهنماهای پیشنهادی', type: 'list', itemLabel: 'راهنما', maxItems: 3,
      fields: [
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'color', label: 'رنگ', type: 'color' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
    { key: 'links', label: 'لینک‌های ساده', type: 'list', itemLabel: 'لینک', fields: linkFields },
    { key: 'languages', label: 'زبان‌ها', type: 'list', itemLabel: 'زبان', fields: linkFields, help: 'اولین زبان، زبان همین سایت است' },
    { key: 'loginLabel', label: 'متن ورود', type: 'text' },
    { key: 'loginHref', label: 'لینک ورود', type: 'link' },
    { key: 'ctaLabel', label: 'متن دکمه', type: 'text' },
    { key: 'ctaHref', label: 'لینک دکمه', type: 'link' },
    { key: 'phone', label: 'تلفن (منوی موبایل)', type: 'text' },
  ],
  defaults: {
    brand: 'نوگپ',
    logo: '',
    productLabel: 'محصول',
    productItems: [
      { group: sales, icon: 'bag', title: 'پیشنهاد کالا', text: 'معرفی محصول مناسب وسط گفتگو', href: '/features', question: 'یه کفش سبک برای پیاده‌روی دارید؟', answer: 'بله! مدل «نسیم» ۲۱۰ گرم است و سایز ۴۲ آن موجود است.' },
      { group: sales, icon: 'click', title: 'پیام به‌موقع', text: 'شروع گفتگو بر پایهٔ رفتار بازدیدکننده', href: '/features', question: 'سه دقیقه است که در صفحهٔ پرداخت هستید…', answer: 'کمک لازم دارید؟ می‌توانم روش‌های پرداخت را توضیح بدهم.' },
      { group: sales, icon: 'chat-more', title: 'گفتگوی فروش', text: 'همراهی خریدار تا پرداخت', href: '/features', question: 'ارسال به تبریز چند روز طول می‌کشد؟', answer: 'دو روز کاری؛ اگر امروز سفارش دهید پنج‌شنبه می‌رسد.' },
      { group: sales, icon: 'form', title: 'فرم گفتگو', text: 'گرفتن نام و شماره بدون فرم خشک', href: '/features', question: 'برای مشاوره چه کار کنم؟', answer: 'فقط شماره‌تان را بنویسید؛ کارشناس ما امروز تماس می‌گیرد.' },
      { group: sales, icon: 'id', title: 'پروندهٔ مشتری', text: 'سفارش‌ها و گفتگوهای قبلی یک‌جا', href: '/features', question: 'سفارش قبلی‌ام را دوباره می‌خواهم', answer: 'همان قهوهٔ ۲۵۰ گرمی؟ به سبدتان اضافه شد.' },
      { group: support, icon: 'bot', title: 'ربات پاسخ‌گو', text: 'پاسخ شبانه‌روزی از دانش خودتان', href: '/features', question: 'ساعت کاری شعبهٔ ونک؟', answer: 'هر روز ۹ تا ۲۱. جمعه‌ها از ساعت ۱۴ باز هستیم.' },
      { group: support, icon: 'sparkles', title: 'همیار اپراتور', text: 'پیش‌نویس، خلاصه و ترجمه', href: '/features', question: 'این گفتگوی ۴۰ پیامی را خلاصه کن', answer: 'مشتری فاکتور رسمی می‌خواهد و کد اقتصادی را فرستاده است.' },
      { group: support, icon: 'book', title: 'پایگاه دانش', text: 'جواب پرسش‌های پرتکرار', href: '/faq', question: 'چطور رمزم را عوض کنم؟', answer: 'از «حساب من» گزینهٔ «امنیت» را باز کنید. راهنمای تصویری را فرستادم.' },
      { group: support, icon: 'flow', title: 'تقسیم گفتگو', text: 'رساندن پیام به آدم درست', href: '/features', question: 'سؤال مالی دارم', answer: 'شما را به واحد مالی وصل کردم؛ «نگار» همین حالا پاسخ می‌دهد.' },
      { group: support, icon: 'chart', title: 'گزارش و رضایت', text: 'سرعت، کیفیت و حال مشتریان', href: '/features', question: 'وضعیت امروز تیم چطور است؟', answer: 'میانگین پاسخ ۲۲ ثانیه و رضایت ۴.۷ از ۵ است.' },
    ],
    productAllLabel: 'دیدن همهٔ امکانات',
    productAllHref: '/features',
    solutionsLabel: 'راهکارها',
    solutionsTitle: 'صنایع',
    solutionsNote: 'نوگپ در کسب‌وکار شما چه کاری می‌کند؟',
    industries: [
      { icon: 'store', title: 'فروشگاه آنلاین', heading: 'فروشگاه‌های اینترنتی', text: 'راهنمای انتخاب کالا، پیگیری مرسوله و بازگرداندن سبدهای رهاشده.', image: '', href: '/features' },
      { icon: 'code', title: 'نرم‌افزار', heading: 'شرکت‌های نرم‌افزاری', text: 'پشتیبانی داخل محصول، گزارش خطا و آموزش کاربران تازه.', image: '', href: '/features' },
      { icon: 'education', title: 'آموزش', heading: 'آموزشگاه‌ها و دوره‌ها', text: 'مشاورهٔ ثبت‌نام و پاسخ به دانشجوها، حتی نیمه‌شب.', image: '', href: '/features' },
      { icon: 'health', title: 'سلامت', heading: 'درمانگاه و کلینیک', text: 'نوبت‌دهی، یادآوری و پاسخ به پرسش‌های پیش از مراجعه.', image: '', href: '/features' },
      { icon: 'travel', title: 'سفر', heading: 'گردشگری و اقامت', text: 'رزرو، تغییر تاریخ و راهنمای مسافر به چند زبان.', image: '', href: '/features' },
      { icon: 'bank', title: 'مالی و بیمه', heading: 'خدمات مالی', text: 'احراز هویت، وضعیت درخواست و پاسخ دقیق و محرمانه.', image: '', href: '/features' },
      { icon: 'building', title: 'سازمان‌ها', heading: 'سازمان‌ها و ادارات', text: 'پاسخ‌گویی به مراجعان با واحدهای جدا و گزارش مدیریتی.', image: '', href: '/features' },
      { icon: 'tower', title: 'ارتباطات', heading: 'اینترنت و مخابرات', text: 'اعلام قطعی، ثبت خرابی و ارتقای سرویس از داخل گفتگو.', image: '', href: '/features' },
      { icon: 'gym', title: 'ورزش', heading: 'باشگاه‌های ورزشی', text: 'تمدید اشتراک، برنامهٔ کلاس‌ها و مشاورهٔ مربی.', image: '', href: '/features' },
      { icon: 'arrow-left', title: 'همهٔ صنایع', heading: 'صنعت شما اینجا نیست؟', text: 'با ما حرف بزنید؛ نوگپ را برای کار شما تنظیم می‌کنیم.', image: '', href: '/contact' },
    ],
    customersLabel: 'مشتریان',
    customerLinks: [
      { icon: 'book', title: 'داستان‌ها', text: 'تجربهٔ تیم‌های فروش و پشتیبانی', href: '/#reviews' },
      { icon: 'users', title: 'همراهان نوگپ', text: 'کسب‌وکارهایی که هر روز با ما کار می‌کنند', href: '/#customers' },
    ],
    quote: 'بعد از یک ماه، نصف پرسش‌ها بدون دخالت ما جواب می‌گرفت.',
    quoteAuthor: 'مهسا رستگار، مدیر پشتیبانی سفرینا',
    stories: [
      { company: 'آموزا', icon: 'education', title: 'ثبت‌نام بیشتر با تیم دو نفره', text: 'زمان پاسخ از ده دقیقه به کمتر از یک دقیقه رسید.', color: '#7450c8', image: '', href: '/#reviews' },
      { company: 'نان‌آوا', icon: 'store', title: 'سفارش صبحانه از داخل گفتگو', text: 'یک‌چهارم سفارش‌ها حالا از پنجرهٔ چت ثبت می‌شود.', color: '#d0662a', image: '', href: '/#reviews' },
      { company: 'مهرطب', icon: 'health', title: 'نوبت‌دهی شبانه‌روزی بیماران', text: 'ربات شب‌ها نوبت می‌دهد و صبح‌ها تیم فقط تأیید می‌کند.', color: '#0f8a86', image: '', href: '/#reviews' },
    ],
    resourcesLabel: 'منابع',
    resourceItems: [
      { group: learn, icon: 'help', title: 'مرکز راهنما', text: 'راه‌اندازی و رفع اشکال', href: '/faq' },
      { group: learn, icon: 'rocket', title: 'طرح کسب‌وکار نوپا', text: 'شش ماه تخفیف برای تیم‌های تازه', href: '/pricing' },
      { group: learn, icon: 'mobile', title: 'برنامهٔ موبایل', text: 'نوگپ روی گوشی و رایانه', href: '/#apps' },
      { group: learn, icon: 'code', title: 'مستندات فنی', text: 'وب‌سرویس و اتصال به سایت', href: '/faq' },
      { group: news, icon: 'news', title: 'یادداشت‌ها', text: 'نکته‌هایی برای گفتگوی بهتر', href: '/faq' },
      { group: news, icon: 'history', title: 'تازه‌های محصول', text: 'هر ماه چه چیزی عوض شده', href: '/features' },
      { group: news, icon: 'chart', title: 'گزارش سال', text: 'مشتری ایرانی چه انتظاری دارد؟', href: '/#stats' },
      { group: company, icon: 'building', title: 'ما که هستیم', text: 'تیم و داستان نوگپ', href: '/contact' },
      { group: company, icon: 'form', title: 'قوانین و حریم خصوصی', text: 'با داده‌های شما چه می‌کنیم', href: '/terms' },
      { group: company, icon: 'shield', title: 'امنیت', text: 'رمزنگاری و کنترل دسترسی', href: '/terms' },
    ],
    guides: [
      { title: 'همیار اپراتور چطور پیش‌نویس می‌سازد؟', icon: 'sparkles', color: '#7a2071', href: '/features' },
      { title: 'اتصال نوگپ به فروشگاه در ده دقیقه', icon: 'bag', color: '#5b2bb0', href: '/features' },
      { title: 'ابزارک گفتگو سایت را کند نمی‌کند', icon: 'zap', color: '#4c8f1d', href: '/faq' },
    ],
    links: [
      { label: 'قیمت‌ها', href: '/pricing' },
      { label: 'تماس با ما', href: '/contact' },
    ],
    languages: [
      { label: 'فارسی', href: '/' },
      { label: 'English', href: '#en' },
      { label: 'العربية', href: '#ar' },
      { label: 'Türkçe', href: '#tr' },
    ],
    loginLabel: 'ورود',
    loginHref: '/login',
    ctaLabel: 'شروع رایگان',
    ctaHref: '/signup',
    phone: '021 0000 0000',
  },
})
