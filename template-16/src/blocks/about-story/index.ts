import { defineBlock } from '@templates/core'
import { photo, photos } from '@/content/photos'
import AboutStory from './AboutStory.vue'

export interface AboutStoryProps { crumb: string; slides: Array<{ image: string; caption: string }>; title: string; text: string; images: Array<{ image: string }> }

export default defineBlock<AboutStoryProps>({
  type: 'about-story',
  label: 'داستان ما',
  description: 'اسلایدر بزرگ عکس دفترها، سپس متن معرفی کنار چهار عکس.',
  category: 'hero',
  component: AboutStory,
  settings: { spacing: 'md' },
  fields: [
    { key: 'crumb', label: 'نام در مسیر صفحه', type: 'text' },
    { key: 'slides', label: 'عکس‌های بزرگ', type: 'list', itemLabel: 'عکس', maxItems: 8, fields: [{ key: 'image', label: 'عکس', type: 'image' }, { key: 'caption', label: 'زیرنویس', type: 'text' }] },
    { key: 'title', label: 'عنوان', type: 'richtext' },
    { key: 'text', label: 'متن', type: 'textarea', help: 'یک سطر خالی میان بندها' },
    { key: 'images', label: 'چهار عکس کنار متن', type: 'list', itemLabel: 'عکس', maxItems: 4, fields: [{ key: 'image', label: 'عکس', type: 'image' }] },
  ],
  defaults: {
    crumb: 'دربارهٔ ما',
    slides: [{ image: photo(photos.officeHall, 1500, 760), caption: 'دفتر تهران' }, { image: photo(photos.officeLounge, 1500, 760), caption: 'دفتر اصفهان' }, { image: photo(photos.officeGlass, 1500, 760), caption: 'دفتر هامبورگ' }],
    title: 'از یک میز در تهران شروع شد',
    text: `سال ۱۳۹۴ دو نفر بودیم که پروندهٔ مهاجرت خودمان را بسته بودیم و دوستانمان می‌پرسیدند چطور. جواب دادن به همان سؤال‌ها کم‌کم شد شغل ما.

امروز در سه دفتر، پرونده‌های تحصیلی، کاری و سرمایه‌گذاری را پیش می‌بریم. هنوز هم هر پرونده یک مشاور ثابت دارد و هنوز هم اگر مسیری به شما نخورد، همان جلسهٔ اول می‌گوییم.`,
    images: [photos.signing, photos.library, photos.desk, photos.wing].map((id) => ({ image: photo(id, 460, 400) })),
  },
})
