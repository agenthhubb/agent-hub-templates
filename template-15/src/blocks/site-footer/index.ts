import { defineBlock } from '@templates/core'
import SiteFooter from './SiteFooter.vue'

export interface SiteFooterProps {
  brand: string
  logo: string
  slogan: string
  sloganEmphasis: string
  contacts: Array<{ icon: string; label: string; value: string; href: string }>
  appsTitle: string
  apps: Array<{ icon: string; label: string; href: string }>
  sealsTitle: string
  seals: Array<{ label: string; image: string; href: string }>
  links: Array<{ group: string; label: string; href: string }>
  news: Array<{ label: string; href: string }>
  newsLabel: string
  newsHref: string
  about: string
  socials: Array<{ name: string; href: string }>
  copyright: string
}

const linkFields = [
  { key: 'label', label: 'عنوان', type: 'text' as const },
  { key: 'href', label: 'لینک', type: 'link' as const },
]
const l = (group: string, label: string, href: string) => ({ group, label, href })

export default defineBlock<SiteFooterProps>({
  type: 'site-footer',
  label: 'پاورقی',
  description: 'کارت تماس با دکمهٔ کپی روی زمینهٔ تیره، برنامه‌ها، نمادها، شش ستون لینک و متن معرفی جمع‌شونده.',
  category: 'footer',
  slots: ['footer'],
  component: SiteFooter,
  settings: { spacing: 'none' },
  fields: [
    { key: 'brand', label: 'نام برند', type: 'text' },
    { key: 'logo', label: 'لوگو', type: 'image' },
    { key: 'slogan', label: 'خط اول شعار', type: 'text' },
    { key: 'sloganEmphasis', label: 'خط دوم شعار (رنگی)', type: 'text' },
    { key: 'contacts', label: 'راه‌های تماس', type: 'list', itemLabel: 'راه تماس', maxItems: 3, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'label', label: 'عنوان', type: 'text' }, { key: 'value', label: 'مقدار', type: 'text' }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'appsTitle', label: 'عنوان برنامه‌ها', type: 'text' },
    { key: 'apps', label: 'برنامه‌ها', type: 'list', itemLabel: 'برنامه', fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, ...linkFields] },
    { key: 'sealsTitle', label: 'عنوان نمادها', type: 'text' },
    { key: 'seals', label: 'نمادها', type: 'list', itemLabel: 'نماد', maxItems: 5, fields: [{ key: 'image', label: 'تصویر', type: 'image' }, ...linkFields] },
    { key: 'links', label: 'لینک‌ها', type: 'list', itemLabel: 'لینک', fields: [{ key: 'group', label: 'ستون', type: 'text', help: 'موارد هم‌نام زیر یک ستون می‌آیند' }, ...linkFields] },
    { key: 'news', label: 'تازه‌ها', type: 'list', itemLabel: 'خبر', maxItems: 4, fields: linkFields },
    { key: 'newsLabel', label: 'لینک همهٔ تازه‌ها', type: 'text' },
    { key: 'newsHref', label: 'آدرس همهٔ تازه‌ها', type: 'link' },
    { key: 'about', label: 'متن معرفی', type: 'textarea' },
    { key: 'socials', label: 'شبکه‌های اجتماعی', type: 'list', itemLabel: 'شبکه', fields: [{ key: 'name', label: 'شبکه', type: 'select', options: ['instagram', 'linkedin', 'x', 'telegram', 'aparat'].map((value) => ({ value, label: value })) }, { key: 'href', label: 'لینک', type: 'link' }] },
    { key: 'copyright', label: 'حق نشر', type: 'text' },
  ],
  defaults: {
    brand: 'نوگپ',
    logo: '',
    slogan: 'گفتگو را ساده کنید،',
    sloganEmphasis: 'مشتری خودش می‌ماند.',
    contacts: [
      { icon: 'mail', label: 'ایمیل', value: 'hello@nogap.example', href: 'mailto:hello@nogap.example' },
      { icon: 'phone', label: 'تلفن', value: '021 0000 0000', href: 'tel:02100000000' },
    ],
    appsTitle: 'نوگپ روی همهٔ دستگاه‌ها',
    apps: [
      { icon: 'mobile', label: 'اندروید', href: '#android' },
      { icon: 'apple', label: 'آیفون و آیپد', href: '#ios' },
      { icon: 'monitor', label: 'رایانه', href: '#desktop' },
      { icon: 'globe', label: 'نسخهٔ وب', href: '/login' },
    ],
    sealsTitle: 'نمادها و مجوزها',
    seals: ['نماد اعتماد', 'مجوز کسب‌وکار', 'عضویت صنفی', 'گواهی امنیت', 'شرکت خلاق'].map((label) => ({ label, image: '', href: '' })),
    links: [
      l('محصول', 'ربات پاسخ‌گو', '/features'), l('محصول', 'همیار اپراتور', '/features'), l('محصول', 'پیشنهاد کالا', '/features'), l('محصول', 'پایگاه دانش', '/features'), l('محصول', 'گزارش‌ها', '/features'),
      l('راهکارها', 'فروشگاه آنلاین', '/features'), l('راهکارها', 'آموزش', '/features'), l('راهکارها', 'سلامت', '/features'), l('راهکارها', 'سفر', '/features'), l('راهکارها', 'سازمان‌ها', '/features'),
      l('منابع', 'مرکز راهنما', '/faq'), l('منابع', 'مستندات فنی', '/faq'), l('منابع', 'پرسش‌های پرتکرار', '/faq'), l('منابع', 'همهٔ بلوک‌ها', '/blocks'),
      l('اتصال‌ها', 'پیام‌رسان‌ها', '/features'), l('اتصال‌ها', 'فروشگاه‌سازها', '/features'), l('اتصال‌ها', 'وب‌سرویس', '/faq'),
      l('شرکت', 'دربارهٔ ما', '/contact'), l('شرکت', 'مشتریان', '/#customers'), l('شرکت', 'قوانین', '/terms'), l('شرکت', 'حریم خصوصی', '/terms'),
      l('دسترسی سریع', 'قیمت‌ها', '/pricing'), l('دسترسی سریع', 'ورود', '/login'), l('دسترسی سریع', 'ثبت‌نام', '/signup'), l('دسترسی سریع', 'تماس با ما', '/contact'),
    ],
    news: [
      { label: 'خلاصهٔ خودکار گفتگو آمد', href: '/features' },
      { label: 'پنج جملهٔ اول که مشتری را نگه می‌دارد', href: '/faq' },
      { label: 'راهنمای نوشتن پاسخ آماده', href: '/faq' },
    ],
    newsLabel: 'بیشتر بخوانید',
    newsHref: '/faq',
    about: 'نوگپ ابزار گفتگوی آنلاین برای کسب‌وکارهای فارسی‌زبان است. با چند خط کد روی سایت می‌نشیند، پیام‌های همهٔ کانال‌ها را یک‌جا جمع می‌کند و با ربات پاسخ‌گو به پرسش‌های تکراری جواب می‌دهد.\n\nتیم پشتیبانی در همان صفحه پروندهٔ مشتری، سفارش‌ها و گفتگوهای قبلی را می‌بیند و همیار اپراتور برای هر پیام پیش‌نویسی با لحن برند پیشنهاد می‌کند. مدیر هم سرعت پاسخ، رضایت مشتری و فروش حاصل از گفتگو را روزبه‌روز دنبال می‌کند.\n\nنوگپ یک برند نمایشی است؛ نام، متن‌ها و عددهای این قالب را با اطلاعات کسب‌وکار خودتان عوض کنید.',
    socials: [
      { name: 'instagram', href: '#instagram' },
      { name: 'linkedin', href: '#linkedin' },
      { name: 'x', href: '#x' },
      { name: 'telegram', href: '#telegram' },
    ],
    copyright: '© ۱۴۰۵ نوگپ. همهٔ حقوق محفوظ است.',
  },
})
