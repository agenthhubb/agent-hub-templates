import { defineBlock } from '@templates/core'
import TabletShowcase from './TabletShowcase.vue'

export interface TabletShowcaseProps {
  title: string
  text: string
  tabs: Array<{ label: string; icon: string; color: string; screen: string; image: string }>
}

export default defineBlock<TabletShowcaseProps>({
  type: 'tablet-showcase',
  label: 'نمایش پنل در تبلت',
  description: 'تبلتی که با پیمایش صفحه از حالت خوابیده صاف می‌شود و با سه زبانه، صفحه‌های محصول را نشان می‌دهد.',
  category: 'media',
  component: TabletShowcase,
  settings: { spacing: 'none' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    {
      key: 'tabs', label: 'زبانه‌ها', type: 'list', itemLabel: 'زبانه', maxItems: 3,
      fields: [
        { key: 'label', label: 'عنوان', type: 'text' },
        { key: 'icon', label: 'آیکون', type: 'icon' },
        { key: 'color', label: 'رنگ آیکون', type: 'color' },
        { key: 'screen', label: 'صفحهٔ آماده', type: 'select', options: [{ label: 'داشبورد', value: 'dashboard' }, { label: 'گفتگو', value: 'inbox' }, { label: 'هوش مصنوعی', value: 'assistant' }] },
        { key: 'image', label: 'تصویر به‌جای صفحهٔ آماده', type: 'image', help: 'نسبت ۱۶ به ۱۰' },
      ],
    },
  ],
  defaults: {
    title: '**یک میز کار برای همهٔ گفتگوها**',
    text: 'از پیام اول تا گزارش آخر ماه، تیم شما در یک صفحه کار می‌کند: گفتگوها، پروندهٔ مشتری و دستیار هوشمند کنار هم.',
    tabs: [
      { label: 'داشبورد', icon: 'dashboard', color: '#22c55e', screen: 'dashboard', image: '' },
      { label: 'گفتگو', icon: 'chat', color: '#3b82f6', screen: 'inbox', image: '' },
      { label: 'هوش مصنوعی', icon: 'bot', color: '#a855f7', screen: 'assistant', image: '' },
    ],
  },
})
