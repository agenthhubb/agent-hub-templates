import { defineBlock } from '@templates/core'
import RichTextBlock from './RichTextBlock.vue'

export interface RichTextBlockProps {
  title: string
  paragraphs: string[]
  align: 'start' | 'center'
}

export default defineBlock<RichTextBlockProps>({
  type: 'rich-text',
  label: 'متن',
  description: 'عنوان و چند پاراگراف — برای درباره ما، قوانین و…',
  category: 'content',
  component: RichTextBlock,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'paragraphs', label: 'پاراگراف‌ها', type: 'list', itemLabel: 'پاراگراف', fields: [{ key: '', label: 'متن', type: 'textarea' }] },
    { key: 'align', label: 'چینش', type: 'select', options: [{ label: 'راست', value: 'start' }, { label: 'وسط', value: 'center' }] },
  ],
  defaults: {
    title: '**درباره** آی شاپ',
    paragraphs: ['لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.'],
    align: 'start',
  },
})
