import { defineBlock } from '@templates/core'
import AppDownload from './AppDownload.vue'

export interface AppDownloadProps {
  title: string
  emphasis: string
  text: string
  cta: { label: string; href: string }
  qrImage: string
  screenImage: string
}

export default defineBlock<AppDownloadProps>({
  type: 'app-download',
  label: 'دانلود اپلیکیشن',
  description: 'پنل قرمز پله‌دار با متن دعوت، گوشی و QR کد، تصویر اپ و دکمهٔ دانلود مستقیم.',
  category: 'cta',
  component: AppDownload,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'کلمات رنگی: **کلمه**' },
    { key: 'emphasis', label: 'رنگ کلمات رنگی', type: 'color' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'cta.label', label: 'متن دکمه', type: 'text' },
    { key: 'cta.href', label: 'لینک دانلود', type: 'link' },
    { key: 'qrImage', label: 'تصویر گوشی و QR کد', type: 'image', help: 'QR کد واقعی لینک دانلود اپ خود را جایگزین کنید' },
    { key: 'screenImage', label: 'تصویر صفحهٔ اپ', type: 'image' },
  ],
  defaults: {
    title: 'برای تجربه خریدی سریع‌تر و آسان‌تر، همین حالا **اپلیکیشن ما** را دانلود کنید',
    emphasis: '#2a0b0d',
    text: 'با نصب اپلیکیشن فروش موبایل و تجهیزات، از جدیدترین مدل‌ها، تخفیف‌های ویژه و ارسال سریع بهره‌مند شوید.',
    cta: { label: 'دانلود با لینک مستقیم', href: '/contact' },
    qrImage: '/media/app/phone-qr.svg',
    screenImage: '/media/app/app-screen.svg',
  },
})
