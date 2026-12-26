import { defineBlock } from '@templates/core'
import HeroRobot from './HeroRobot.vue'

export interface HeroRobotProps {
  title: string
  emphasis: string
  text: string
  stats: Array<{ icon: string; value: string; label: string }>
  buttonLabel: string
  buttonHref: string
  showRobot: boolean
  image: string
}

export default defineBlock<HeroRobotProps>({
  type: 'hero-robot',
  label: 'هیرو با ربات سه‌بعدی',
  description: 'عنوان بزرگ دو خطی، چهار کارت آمار، دکمهٔ رنگین‌کمانی و ربات سه‌بعدی که به نشانگر موس نگاه می‌کند.',
  category: 'hero',
  component: HeroRobot,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'خط اول عنوان', type: 'text' },
    { key: 'emphasis', label: 'خط دوم عنوان (رنگی)', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    {
      key: 'stats', label: 'کارت‌های آمار', type: 'list', itemLabel: 'آمار', maxItems: 4,
      fields: [
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'value', label: 'مقدار', type: 'text' },
        { key: 'label', label: 'توضیح', type: 'text' },
      ],
    },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'buttonHref', label: 'لینک دکمه', type: 'link' },
    { key: 'showRobot', label: 'نمایش ربات سه‌بعدی', type: 'boolean' },
    { key: 'image', label: 'تصویر به‌جای ربات', type: 'image', help: 'وقتی ربات خاموش است نمایش داده می‌شود' },
  ],
  defaults: {
    title: 'گفتگوی آنلاین',
    emphasis: 'سریع، گرم و هوشمند',
    text: 'نوگپ همهٔ پیام‌های مشتریان را در یک صندوق جمع می‌کند و با دستیار هوشمند، در چند ثانیه و با لحن برند شما پاسخ می‌دهد.',
    stats: [
      { icon: 'bot', value: 'همیار نوگپ', label: 'پیشنهاد پاسخ برای اپراتور' },
      { icon: 'users', value: '+۱۲,۰۰۰', label: 'کسب‌وکار همراه' },
      { icon: 'trend-up', value: '۲۸٪', label: 'رشد خرید از گفتگو' },
      { icon: 'clock', value: '۸ ثانیه', label: 'میانگین زمان اولین پاسخ' },
    ],
    buttonLabel: 'چهارده روز استفادهٔ رایگان',
    buttonHref: '/signup',
    showRobot: true,
    image: '',
  },
})
