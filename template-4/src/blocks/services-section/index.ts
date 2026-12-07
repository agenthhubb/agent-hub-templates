import { defineBlock } from '@templates/core'
import ServicesSection from './ServicesSection.vue'

export type ServiceIcon = 'globe-net' | 'voip' | 'vpn' | 'server' | 'support-24' | 'network'

export interface ServiceItem {
  /** anchor of the card on the services page, e.g. network-design */
  id: string
  title: string
  text: string
  icon: ServiceIcon
  /** card colour; empty = the theme's primary */
  background: string
  /** colour of the icon circle; empty = a darker shade of the card */
  badge: string
  href: string
}

export interface ServicesSectionProps {
  title: string
  text: string
  items: ServiceItem[]
  linkLabel: string
  /** one link for every card's button (e.g. the consultation form); empty = each service's own link */
  linkHref: string
  /** `carousel`: text beside a sliding row (home); `grid`: every card in a grid (services page) */
  layout: 'carousel' | 'grid'
}

export default defineBlock<ServicesSectionProps>({
  type: 'services-section',
  label: 'خدمات تخصصی',
  description: 'عنوان و متن معرفی کنار کارت‌های رنگی خدمات؛ آیکون هر کارت در دایره‌ای روی بریدگی لبهٔ بالا، با دکمهٔ «مشاهده».',
  category: 'content',
  component: ServicesSection,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'textarea', help: 'خط دوم (پس از Enter) کم‌رنگ‌تر نمایش داده می‌شود' },
    { key: 'text', label: 'متن معرفی', type: 'textarea' },
    {
      key: 'layout',
      label: 'چیدمان',
      type: 'select',
      options: [
        { label: 'متن و ردیف لغزنده', value: 'carousel' },
        { label: 'شبکهٔ کارت‌ها', value: 'grid' },
      ],
    },
    { key: 'linkLabel', label: 'متن دکمهٔ کارت‌ها', type: 'text' },
    { key: 'linkHref', label: 'لینک یکسان دکمه‌ها', type: 'link', help: 'خالی = لینک هر خدمت' },
    {
      key: 'items',
      label: 'خدمات',
      type: 'list',
      itemLabel: 'خدمت',
      maxItems: 8,
      fields: [
        { key: 'id', label: 'نشانی کوتاه (لنگر)', type: 'text', help: 'لاتین، مثل network-design' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'متن', type: 'textarea' },
        {
          key: 'icon',
          label: 'آیکون',
          type: 'select',
          options: [
            { label: 'کرهٔ شبکه', value: 'globe-net' },
            { label: 'تلفن VoIP', value: 'voip' },
            { label: 'سپر VPN', value: 'vpn' },
            { label: 'سرور', value: 'server' },
            { label: 'پشتیبانی', value: 'support-24' },
            { label: 'شبکه', value: 'network' },
          ],
        },
        { key: 'background', label: 'رنگ کارت', type: 'color', help: 'خالی = رنگ اصلی قالب' },
        { key: 'badge', label: 'رنگ دایرهٔ آیکون', type: 'color', help: 'خالی = تیره‌تر از رنگ کارت' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    title: 'خدمات تخصصی\nشـبـکـه و ارتـبـاطـات',
    text: 'از مشاوره و طراحی شبکه‌های داخلی گرفته تا پیاده‌سازی زیرساخت‌های ارتباطی، راه‌اندازی سیستم‌های تلفنی VoIP و ایجاد ارتباطات امن بر بستر VPN، مجموعهٔ ما با ارائهٔ راهکارهای تخصصی و متناسب با نیاز هر کسب‌وکار، در مسیر توسعه، بهینه‌سازی و ارتقای زیرساخت فناوری اطلاعات همراه شما خواهد بود.',
    layout: 'carousel',
    linkLabel: 'مشاهده',
    linkHref: '',
    items: [
      { id: 'network-design', title: 'طراحی شبکه', text: 'طراحی و پیاده‌سازی زیرساخت شبکه متناسب با نیاز سازمان‌ها و کسب‌وکارها', icon: 'globe-net', background: '#6ea2ad', badge: '#194953', href: '/services#network-design' },
      { id: 'voip', title: 'راه اندازی تلفن های VoIP', text: 'نصب، پیکربندی و راه‌اندازی سیستم‌های تلفنی تحت شبکه برای ارتباطات حرفه‌ای', icon: 'voip', background: '#ff8d5b', badge: '#d44005', href: '/services#voip' },
      { id: 'vpn', title: 'ارتباط امن VPN', text: 'اتصال امن شعبه‌ها و دورکاری کارکنان با رمزنگاری و مدیریت سطح دسترسی', icon: 'vpn', background: '#7d94c4', badge: '#1e3772', href: '/services#vpn' },
      { id: 'servers', title: 'سرور و ذخیره‌سازی', text: 'نصب سرور، مجازی‌سازی و پشتیبان‌گیری خودکار برای داده‌های حیاتی', icon: 'server', background: '#7fae8f', badge: '#1f4d33', href: '/services#servers' },
    ],
  },
})
