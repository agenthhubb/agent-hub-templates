import { defineBlock } from '@templates/core'
import ServicesSection from './ServicesSection.vue'

export type ServiceIcon = 'prescription' | 'stethoscope' | 'pill' | 'headset' | 'truck' | 'shield-check' | 'feature-advice' | 'cat-skin' | 'cat-device' | 'gift'

export interface ServiceItem {
  /** anchor of the card, e.g. home-delivery; empty = no anchor */
  id: string
  title: string
  text: string
  icon: ServiceIcon
  /** the card's link: a form on the same page (#prescription), a page or a FAQ group */
  href: string
}

export interface ServicesSectionProps {
  title: string
  text: string
  items: ServiceItem[]
  linkLabel: string
}

export default defineBlock<ServicesSectionProps>({
  type: 'services-section',
  label: 'خدمات داروخانه',
  description: 'عنوان و متن معرفی، سپس کارت‌های سفید خدمات با آیکون در دایرهٔ نعنایی و دکمهٔ هر خدمت.',
  category: 'content',
  component: ServicesSection,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات **پررنگ** سبز نمایش داده می‌شوند' },
    { key: 'text', label: 'متن معرفی', type: 'textarea' },
    { key: 'linkLabel', label: 'متن دکمهٔ کارت‌ها', type: 'text' },
    {
      key: 'items',
      label: 'خدمات',
      type: 'list',
      itemLabel: 'خدمت',
      maxItems: 9,
      fields: [
        { key: 'id', label: 'نشانی کوتاه (لنگر)', type: 'text', help: 'لاتین، مثل home-delivery' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'متن', type: 'textarea' },
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'نسخه', value: 'prescription' },
            { label: 'گوشی پزشکی', value: 'stethoscope' },
            { label: 'کپسول', value: 'pill' },
            { label: 'پشتیبانی', value: 'headset' },
            { label: 'ارسال', value: 'truck' },
            { label: 'سپر', value: 'shield-check' },
            { label: 'مشاوره', value: 'feature-advice' },
            { label: 'پوست', value: 'cat-skin' },
            { label: 'دستگاه پزشکی', value: 'cat-device' },
            { label: 'هدیه', value: 'gift' },
          ],
        },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    title: 'خدمات **داروخانه نارون**',
    text: 'از پیچیدن نسخهٔ پزشک و مشاورهٔ دارویی تا ارسال سریع و پوشش بیمه، همهٔ کارهای داروخانه را بدون رفت‌وآمد انجام دهید. داروسازان ما هر روز هفته پاسخ‌گوی پرسش‌های شما هستند.',
    linkLabel: 'بیشتر بدانید',
    items: [
      { id: 'online-prescription', title: 'ارسال نسخه آنلاین', text: 'عکس نسخهٔ کاغذی یا کد نسخهٔ الکترونیک را بفرستید؛ داروساز آن را بررسی می‌کند و دارو را آماده می‌کنیم.', icon: 'prescription', href: '#prescription' },
      { id: 'pharmacist-advice', title: 'مشاورهٔ داروساز', text: 'پیش از مصرف دارو یا مکمل، دربارهٔ دوز، تداخل دارویی و عوارض با داروساز داروخانه گفتگو کنید.', icon: 'feature-advice', href: '#consult' },
      { id: 'home-delivery', title: 'ارسال سریع دارو', text: 'سفارش‌های شهر شیراز در کمتر از سه ساعت و سایر شهرها با پست پیشتاز و بسته‌بندی ایمن ارسال می‌شود.', icon: 'truck', href: '/faq#faq-shipping' },
      { id: 'insurance', title: 'پوشش بیمه‌های درمانی', text: 'نسخه‌های تأمین اجتماعی، سلامت و بیمه‌های تکمیلی طرف قرارداد با تخفیف بیمه پیچیده می‌شوند.', icon: 'shield-check', href: '/about#insurance' },
      { id: 'skin-advice', title: 'مشاورهٔ پوست و مو', text: 'برای انتخاب روتین مراقبتی، ضدآفتاب یا محصول ضدریزش مو، نوع پوست و نیازتان را با کارشناس ما در میان بگذارید.', icon: 'cat-skin', href: '/blog?tag=مراقبت‌های پوستی' },
      { id: 'devices', title: 'تجهیزات پزشکی خانگی', text: 'فشارسنج، تب‌سنج و دستگاه‌های خانگی اصل با گارانتی و آموزش استفاده؛ پیش از خرید راهنمایی‌تان می‌کنیم.', icon: 'cat-device', href: '/shop/medical-devices' },
    ],
  },
})
