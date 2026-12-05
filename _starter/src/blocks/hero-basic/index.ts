import { defineBlock } from '@templates/core'
import HeroBasic from './HeroBasic.vue'

export interface HeroBasicProps {
  title: string
  text: string
  cta: { label: string; href: string }
}

export default defineBlock<HeroBasicProps>({
  type: 'hero-basic',
  label: 'هیرو ساده',
  category: 'hero',
  component: HeroBasic,
  fields: [
    { key: 'title', label: 'عنوان', type: 'richtext', help: 'برای پررنگ کردن: **کلمه**' },
    { key: 'text', label: 'متن', type: 'textarea' },
    { key: 'cta.label', label: 'متن دکمه', type: 'text' },
    { key: 'cta.href', label: 'لینک دکمه', type: 'link' },
  ],
  defaults: {
    title: 'قالب **جدید** شما',
    text: 'این بلوک نمونه است. بلوک‌های قالب را در پوشهٔ src/blocks بسازید.',
    cta: { label: 'شروع کنید', href: '#about' },
  },
})
