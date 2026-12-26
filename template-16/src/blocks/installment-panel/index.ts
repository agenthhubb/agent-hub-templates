import { defineBlock } from '@templates/core'
import InstallmentPanel from './InstallmentPanel.vue'

export interface InstallmentPanelProps { title: string; text: string; perks: Array<{ icon: string; label: string }> }

export default defineBlock<InstallmentPanelProps>({
  type: 'installment-panel',
  label: 'پرداخت قسطی',
  description: 'پنل تیره با عبارت خط‌کشی‌شده و سه مزیت.',
  category: 'cta',
  component: InstallmentPanel,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'زیر عبارت **ستاره‌دار** خط دست‌کش می‌آید' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'perks', label: 'مزیت‌ها', type: 'list', itemLabel: 'مزیت', maxItems: 4, fields: [{ key: 'icon', label: 'آیکون', type: 'icon' }, { key: 'label', label: 'متن', type: 'text' }] },
  ],
  defaults: {
    title: 'هزینهٔ پرونده را **در چهار قسط** بدهید',
    text: 'قسط اول هنگام قرارداد و بقیه همراه با پیشرفت پرونده پرداخت می‌شود. تا قدم بعدی انجام نشود، قسط بعدی هم در کار نیست.',
    perks: [{ icon: 'wallet', label: 'بدون سود' }, { icon: 'zap', label: 'تأیید در همان روز' }, { icon: 'user-check', label: 'بدون ضامن' }],
  },
})
