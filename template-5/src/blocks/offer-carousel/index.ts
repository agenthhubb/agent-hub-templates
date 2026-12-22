import { defineBlock, type CollectionQuery } from '@templates/core'
import OfferCarousel from './OfferCarousel.vue'

export interface OfferCarouselProps {
  title: string
  subtitle: string
  caption: string
  viewMore: { label: string; href: string }
  image: string
  collection: CollectionQuery
}

export default defineBlock<OfferCarouselProps>({
  type: 'offer-carousel',
  label: 'پیشنهاد شگفت‌انگیز',
  description: 'پنل خاکستری با عنوان کشیدهٔ «پیشنهاد / شگفت انگیز»، دکمهٔ «مشاهده همه» و تصویر نسخه؛ کنار آن ردیف لغزندهٔ محصولات تخفیف‌دار با فلش‌های دو طرف.',
  category: 'commerce',
  component: OfferCarousel,
  settings: { spacing: 'md', anchor: 'offers' },
  fields: [
    { key: 'title', label: 'عنوان', type: 'text', help: 'برای کشیدگی حروف از «ـ» استفاده کنید' },
    { key: 'subtitle', label: 'خط دوم عنوان', type: 'text' },
    { key: 'caption', label: 'توضیح زیر خط', type: 'text' },
    { key: 'viewMore.label', label: 'متن دکمه', type: 'text' },
    { key: 'viewMore.href', label: 'لینک دکمه', type: 'link' },
    { key: 'image', label: 'تصویر', type: 'image' },
    { key: 'collection', label: 'محصولات', type: 'collection' },
  ],
  defaults: {
    title: 'پیشنـهـاد',
    subtitle: 'شگـفـت انـگـیـز',
    caption: 'محصـولات تخفیف دار',
    viewMore: { label: 'مشاهده همه', href: '/shop?off=1&sort=discount' },
    image: '/media/promo/prescription.svg',
    collection: { source: 'ids', value: 'p2,p3,p5,p1,p12,p6,p26,p31,p14,p9', limit: 10 },
  },
})
