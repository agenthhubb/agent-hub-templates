import { defineBlock } from '@templates/core'
import DividerLine from './DividerLine.vue'

export interface DividerProps {
  width: 'container' | 'narrow'
}

export default defineBlock<DividerProps>({
  type: 'divider',
  label: 'خط جداکننده',
  category: 'layout',
  component: DividerLine,
  settings: { surface: 'tint', spacing: 'sm' },
  fields: [
    { key: 'width', label: 'عرض', type: 'select', options: [{ label: 'هم‌عرض محتوا', value: 'container' }, { label: 'باریک', value: 'narrow' }] },
  ],
  defaults: { width: 'container' },
})
