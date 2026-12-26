import { defineBlock } from '@templates/core'
import FeatureTour from './FeatureTour.vue'

export interface FeatureTourProps {
  badge: string
  badgeIcon: string
  title: string
  text: string
  buttonLabel: string
  buttonHref: string
  items: Array<{ label: string; title: string; text: string; scene: string; image: string }>
}

export default defineBlock<FeatureTourProps>({
  type: 'feature-tour',
  label: 'گردش در امکانات',
  description: 'فهرست چسبان با خط پیشرفت در یک سو و صحنه‌های متحرک در سوی دیگر؛ در موبایل نوار پیشرفت بالای صفحه می‌چسبد.',
  category: 'content',
  component: FeatureTour,
  settings: { spacing: 'none' },
  fields: [
    { key: 'badge', label: 'برچسب', type: 'text' },
    { key: 'badgeIcon', label: 'آیکون برچسب', type: 'icon' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'buttonHref', label: 'لینک دکمه', type: 'link' },
    {
      key: 'items', label: 'امکانات', type: 'list', itemLabel: 'امکان', maxItems: 7,
      fields: [
        { key: 'label', label: 'نام در فهرست', type: 'text' },
        { key: 'title', label: 'عنوان', type: 'text' },
        { key: 'text', label: 'توضیح', type: 'textarea' },
        {
          key: 'scene', label: 'صحنهٔ متحرک', type: 'select',
          options: [{ label: 'سطح دسترسی', value: 'access' }, { label: 'زبان‌ها', value: 'languages' }, { label: 'ورودی‌های دانش', value: 'inputs' }, { label: 'بازدیدکنندگان', value: 'visitors' }, { label: 'کانال‌ها', value: 'channels' }],
        },
        { key: 'image', label: 'تصویر به‌جای صحنه', type: 'image', help: 'نسبت ۱۶ به ۹' },
      ],
    },
  ],
  defaults: {
    badge: 'امکانات',
    badgeIcon: 'zap',
    title: 'هرچه برای **یک گفتگوی خوب** لازم است',
    text: 'از اولین سلام تا گزارش پایان ماه؛ ابزارهایی که کار تیم را سبک می‌کنند و مشتری را منتظر نمی‌گذارند.',
    buttonLabel: 'همهٔ امکانات',
    buttonHref: '/features',
    items: [
      { label: 'نقش و دسترسی', title: 'هر کس، همان‌قدر که لازم است', text: 'برای هر همکار نقش بسازید و مشخص کنید چه گفتگوها، گزارش‌ها و تنظیم‌هایی را ببیند.\nورود دو مرحله‌ای و تاریخچهٔ تغییرات هم روشن است.', scene: 'access', image: '' },
      { label: 'گفتگو به چند زبان', title: 'به زبان مشتری', text: 'پیام مشتری همان لحظه ترجمه می‌شود و پاسخ شما به زبان خودش به دستش می‌رسد.\nابزارک هم زبان بازدیدکننده را می‌شناسد.', scene: 'languages', image: '' },
      { label: 'آموزش ربات', title: 'با دانش خودتان', text: 'لینک سایت، فایل راهنما، گفتگوهای قبلی یا کاتالوگ فروشگاه را بدهید؛ ربات چند دقیقه بعد آمادهٔ پاسخ است.', scene: 'inputs', image: '' },
      { label: 'بازدیدکنندگان زنده', title: 'ببینید چه کسی پشت شیشه است', text: 'بدانید هر نفر از کجا آمده، کدام صفحه را می‌بیند و چقدر مانده است؛ بعد در زمان مناسب سر حرف را باز کنید.', scene: 'visitors', image: '' },
      { label: 'همهٔ کانال‌ها در یک صندوق', title: 'یک صندوق برای همه', text: 'پیام‌های سایت، پیام‌رسان‌ها، شبکه‌های اجتماعی و ایمیل به یک جا می‌ریزد.\nدیگر لازم نیست بین پنج برنامه جابه‌جا شوید.', scene: 'channels', image: '' },
    ],
  },
})
