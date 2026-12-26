import { photo, photos } from './photos'
import type { Scene } from '@/components/media/StoryPlayer.vue'

const wide = (id: string) => photo(id, 1400, 800)
export const story: Scene[] = [
  { image: wide(photos.desk), title: 'جلسهٔ اول', text: 'مدارک و هدفتان را مرور می‌کنیم و صادقانه می‌گوییم کدام مسیر به شما می‌خورد.' },
  { image: wide(photos.writing), title: 'برنامهٔ پرونده', text: 'یک برگه با تاریخ هر قدم: آزمون، ترجمه، پذیرش و وقت سفارت.' },
  { image: wide(photos.signing), title: 'قرارداد روشن', text: 'هزینه‌ها و قسط‌ها از اول نوشته می‌شود؛ چیزی وسط راه اضافه نمی‌شود.' },
  { image: wide(photos.runway), title: 'روز پرواز', text: 'فهرست مدارک کیف دستی، شمارهٔ دفتر مقصد و یک آدرس برای شب اول.' },
]
export const sceneFields = [
  { key: 'image', label: 'تصویر', type: 'image' as const },
  { key: 'title', label: 'عنوان', type: 'text' as const },
  { key: 'text', label: 'متن', type: 'textarea' as const },
]
