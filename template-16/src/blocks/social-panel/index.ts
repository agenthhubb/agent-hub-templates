import { defineBlock } from '@templates/core'
import { photo, photos } from '@/content/photos'
import SocialPanel from './SocialPanel.vue'

export interface SocialPanelProps { title: string; text: string; buttonLabel: string; href: string; network: string; handle: string; bio: string; stats: Array<{ value: string; label: string }>; posts: Array<{ image: string }> }

export default defineBlock<SocialPanelProps>({
  type: 'social-panel',
  label: 'شبکهٔ اجتماعی',
  description: 'پنل تیره با تصویر صفحهٔ شما روی یک گوشی.',
  category: 'social',
  component: SocialPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'buttonLabel', label: 'متن دکمه', type: 'text' },
    { key: 'href', label: 'لینک صفحه', type: 'link' },
    { key: 'network', label: 'شبکه', type: 'select', options: [{ label: 'اینستاگرام', value: 'instagram' }, { label: 'تلگرام', value: 'telegram' }, { label: 'لینکدین', value: 'linkedin' }] },
    { key: 'handle', label: 'نشانی صفحه', type: 'text' },
    { key: 'bio', label: 'معرفی روی گوشی', type: 'text' },
    { key: 'stats', label: 'عددهای صفحه', type: 'list', itemLabel: 'عدد', maxItems: 3, fields: [{ key: 'value', label: 'عدد', type: 'text' }, { key: 'label', label: 'برچسب', type: 'text' }] },
    { key: 'posts', label: 'عکس‌ها', type: 'list', itemLabel: 'عکس', maxItems: 9, fields: [{ key: 'image', label: 'عکس', type: 'image' }] },
  ],
  defaults: {
    title: 'هر روز **یک نکتهٔ کوتاه** از پرونده‌های واقعی',
    text: 'مهلت دانشگاه‌ها، تغییر قانون‌ها و جواب پرسش‌های پرتکرار را در اینستاگرام می‌گذاریم. پرسش‌هایتان را هم همان‌جا جواب می‌دهیم.',
    buttonLabel: 'دنبال کردن در اینستاگرام',
    href: '#',
    network: 'instagram',
    handle: 'gozar.example',
    bio: 'گذر | مشاورهٔ مهاجرت',
    stats: [{ value: '۸۴۲', label: 'پست' }, { value: '۳۱٫۵ هزار', label: 'دنبال‌کننده' }, { value: '۶۰', label: 'دنبال‌شده' }],
    posts: [photos.runway, '1505761671935-60b3a7427bad', photos.library, '1539037116277-4db20889f2d4', photos.writing, '1541343672885-9be56236302a'].map((id) => ({ image: photo(id, 200, 200) })),
  },
})
