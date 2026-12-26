import { defineBlock } from '@templates/core'
import CountryDirectory from './CountryDirectory.vue'

export interface CountryDirectoryProps { title: string; text: string; placeholder: string }

export default defineBlock<CountryDirectoryProps>({
  type: 'country-directory',
  label: 'فهرست کشورها',
  description: 'جست‌وجو و فیلتر قاره، زبان و ویژگی روی همهٔ کشورها. کشورها در src/content/countries.ts هستند.',
  category: 'content',
  component: CountryDirectory,
  settings: { spacing: 'md' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text' },
    { key: 'text', label: 'توضیح', type: 'textarea' },
    { key: 'placeholder', label: 'متن کادر جست‌وجو', type: 'text' },
  ],
  defaults: { title: 'کدام کشور؟', text: 'بیست مقصد با هزینهٔ زندگی، زبان و زمان معمول پرونده. فیلترها را ترکیب کنید تا فهرست کوتاه شود.', placeholder: 'نام کشور' },
})
