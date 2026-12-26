import { defineBlock } from '@templates/core'
import LogoMarquee from './LogoMarquee.vue'

export interface LogoMarqueeProps {
  title: string
  text: string
  speed: number
  logos: Array<{ name: string; icon: string; color: string; image: string; href: string }>
}

const logo = (name: string, icon: string, color: string) => ({ name, icon, color, image: '', href: '' })

export default defineBlock<LogoMarqueeProps>({
  type: 'logo-marquee',
  label: 'نوار لوگوی مشتریان',
  description: 'لوگوی مشتریان در نواری که پیوسته حرکت می‌کند و زیر نشانگر موس می‌ایستد.',
  category: 'social',
  component: LogoMarquee,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'text' },
    { key: 'speed', label: 'سرعت (پیکسل در ثانیه)', type: 'number', min: 20, max: 240, step: 10 },
    {
      key: 'logos', label: 'لوگوها', type: 'list', itemLabel: 'لوگو',
      fields: [
        { key: 'name', label: 'نام', type: 'text' },
        { key: 'image', label: 'تصویر لوگو', type: 'image', help: 'خالی = نام با آیکون' },
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'color', label: 'رنگ', type: 'color' },
        { key: 'href', label: 'لینک', type: 'link' },
      ],
    },
  ],
  defaults: {
    title: 'تیم‌هایی که با نوگپ گفتگو می‌کنند',
    text: 'از فروشگاه‌های تک‌نفره تا سازمان‌هایی با صدها اپراتور',
    speed: 110,
    logos: [
      logo('دیجی‌باغ', 'sprout', '#2f8f4e'), logo('سفرینا', 'travel', '#1f7ac0'), logo('نان‌آوا', 'store', '#d0662a'), logo('مهرطب', 'health', '#cf3f56'),
      logo('کدخانه', 'code', '#4a4f5c'), logo('آموزا', 'education', '#7450c8'), logo('بارمان', 'bag', '#c2397f'), logo('پی‌لینک', 'card', '#0f8a86'),
      logo('فیت‌کلاب', 'gym', '#3d3d46'), logo('ابرینه', 'server', '#3f6fe0'),
    ],
  },
})
