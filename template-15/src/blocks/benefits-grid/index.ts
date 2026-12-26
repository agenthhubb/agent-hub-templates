import { defineBlock } from '@templates/core'
import BenefitsGrid from './BenefitsGrid.vue'

export interface BenefitsGridProps {
  badge: string
  badgeIcon: string
  title: string
  items: Array<{ icon: string; title: string; text: string }>
}

export default defineBlock<BenefitsGridProps>({
  type: 'benefits-grid',
  label: 'جدول مزایا',
  description: 'شش خانه با خط‌های مویی؛ آیکون هر خانه هنگام دیده‌شدن و رفتن موس روی آن، از نو کشیده می‌شود.',
  category: 'content',
  component: BenefitsGrid,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'badgeIcon', label: 'آیکون برچسب', type: 'icon' },
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'متن بین ** رنگی می‌شود' },
    {
      key: 'items', label: 'مزایا', type: 'list', itemLabel: 'مزیت',
      fields: [
        { key: 'icon', label: 'آیکون', type: 'select', options: ['copilot', 'mind', 'cost', 'sales', 'server', 'update'].map((value) => ({ value, label: value })) },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
      ],
    },
  ],
  defaults: {
    badge: 'چرا نوگپ؟',
    badgeIcon: 'brain',
    title: 'شش دلیل برای اینکه **تیم‌های حرفه‌ای با نوگپ می‌مانند**',
    items: [
      { icon: 'copilot', title: 'همیاری که کنار اپراتور می‌نشیند', text: 'پیش‌نویس پاسخ، خلاصهٔ گفتگو و حال‌وهوای مشتری، درست کنار پنجرهٔ چت و پیش از آنکه بپرسید.' },
      { icon: 'mind', title: 'رباتی که واقعاً می‌فهمد', text: 'از سایت و فایل‌های شما یاد می‌گیرد، رشتهٔ حرف را گم نمی‌کند و وقتی نداند، صادقانه به انسان می‌سپارد.' },
      { icon: 'cost', title: 'هزینهٔ کمتر، بدون تیم بزرگ‌تر', text: 'پرسش‌های تکراری خودکار جواب می‌گیرند تا همکاران شما وقتشان را برای کارهای مهم بگذارند.' },
      { icon: 'sales', title: 'گفتگویی که به خرید می‌رسد', text: 'کالای مناسب را همان لحظه پیشنهاد می‌دهد و سبدهای نیمه‌کاره را با یک پیام به‌موقع زنده می‌کند.' },
      { icon: 'server', title: 'داده‌ها در ایران می‌مانند', text: 'سرورها داخل کشورند؛ ابزارک سریع باز می‌شود و با قطعی اینترنت بین‌الملل از کار نمی‌افتد.' },
      { icon: 'update', title: 'هر ماه بهتر از ماه قبل', text: 'امکانات تازه از دل خواسته‌های مشتریان بیرون می‌آید و بدون نصب دوباره به دست شما می‌رسد.' },
    ],
  },
})
