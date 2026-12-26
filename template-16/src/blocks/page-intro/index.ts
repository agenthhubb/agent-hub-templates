import { defineBlock } from '@templates/core'
import PageIntro from './PageIntro.vue'

export interface PageIntroProps { crumb: string; title: string; text: string }

export default defineBlock<PageIntroProps>({
  type: 'page-intro',
  label: 'سرصفحهٔ ساده',
  description: 'مسیر صفحه، عنوان و یک توضیح کوتاه.',
  category: 'layout',
  component: PageIntro,
  settings: { spacing: 'sm' },
  fields: [
    { key: 'crumb', label: 'نام در مسیر صفحه', type: 'text', help: 'خالی = مسیر نشان داده نمی‌شود' },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
  ],
  defaults: { crumb: 'قوانین', title: 'قوانین و حریم خصوصی', text: 'کوتاه و بدون زبان حقوقی. اگر چیزی روشن نبود، پیش از امضای قرارداد بپرسید.' },
})
